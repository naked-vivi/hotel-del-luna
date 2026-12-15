import "server-only";
import { cache } from "react";
import { addDays } from "date-fns";
import { SUPABASE_ANON_KEY, SUPABASE_URL, createAuthClient, createUserClient, supabase } from "@/app/_lib/supabase";
import {
  CABIN_COLUMNS,
  CHECK_IN_COLUMNS,
  GUEST_COLUMNS,
  OWN_REVIEW_COLUMNS,
  RESERVATION_COLUMNS,
  SAVED_CABIN_COLUMNS,
  SETTINGS_COLUMNS,
} from "@/app/_lib/constants";
import { isRangeFree, toISODate } from "@/app/_lib/helpers";

export class DataError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.code = code;
  }
}

type ReservationRow = Omit<Reservation, "review" | "arrivalTime" | "checkedInOnlineAt"> & { guests?: unknown };

function toReservation(row: ReservationRow, reviews: OwnReview[], checkIns: CheckInRow[]): Reservation {
  const { guests, ...reservation } = row;
  void guests;
  const checkIn = checkIns.find((item) => item.id === row.id);
  return {
    ...reservation,
    arrivalTime: checkIn?.arrivalTime ?? null,
    checkedInOnlineAt: checkIn?.checkedInOnlineAt ?? null,
    review: reviews.find((review) => review.bookingId === row.id) ?? null,
  };
}

async function getCheckIns(accessToken: string, bookingIds: number[]): Promise<CheckInRow[]> {
  if (!bookingIds.length) return [];
  const { data, error } = await createUserClient(accessToken)
    .from("bookings")
    .select(CHECK_IN_COLUMNS)
    .in("id", bookingIds)
    .overrideTypes<CheckInRow[], { merge: false }>();
  if (error || !data) return [];
  return data;
}

async function withExtras(accessToken: string, rows: ReservationRow[]) {
  const ids = rows.map((row) => row.id);
  const [reviews, checkIns] = await Promise.all([getOwnReviews(accessToken, ids), getCheckIns(accessToken, ids)]);
  return rows.map((row) => toReservation(row, reviews, checkIns));
}

async function getOwnReviews(accessToken: string, bookingIds: number[]): Promise<OwnReview[]> {
  if (!bookingIds.length) return [];
  const { data, error } = await createUserClient(accessToken)
    .from("reviews")
    .select(OWN_REVIEW_COLUMNS)
    .in("booking_id", bookingIds);
  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    bookingId: row.booking_id,
    rating: row.rating,
    body: row.body,
    status: row.status,
  }));
}

export const getCabins = cache(async function getCabins(): Promise<Cabin[]> {
  const { data, error } = await supabase.from("cabins").select(CABIN_COLUMNS).order("name");
  if (error) throw new DataError("Cabins could not be loaded", error.code);
  return data;
});

export const getCabin = cache(async function getCabin(id: number): Promise<Cabin | null> {
  const { data, error } = await supabase.from("cabins").select(CABIN_COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new DataError("Cabin could not be loaded", error.code);
  return data;
});

export const getSettings = cache(async function getSettings(): Promise<Settings> {
  const { data, error } = await supabase.from("settings").select(SETTINGS_COLUMNS).order("id").limit(1).single();
  if (error) throw new DataError("Settings could not be loaded", error.code);
  return data;
});

export async function getCabinAvailability(cabinId: number, excludeBookingId?: number): Promise<BookedRange[]> {
  const today = new Date();
  const { data, error } = await supabase.rpc("get_cabin_availability", {
    p_cabin_id: cabinId,
    p_from: toISODate(today),
    p_to: toISODate(addDays(today, 730)),
    p_exclude_booking_id: excludeBookingId ?? null,
  });
  if (error) throw new DataError("Availability could not be loaded", error.code);
  return data ?? [];
}

export async function getFreeCabinIds(cabins: Pick<Cabin, "id">[], from: string, to: string): Promise<number[]> {
  const results = await Promise.all(
    cabins.map(async (cabin) => {
      const { data, error } = await supabase.rpc("get_cabin_availability", {
        p_cabin_id: cabin.id,
        p_from: from,
        p_to: to,
        p_exclude_booking_id: null,
      });
      if (error) throw new DataError("Availability could not be loaded", error.code);
      return isRangeFree(data ?? [], from, to) ? cabin.id : null;
    })
  );
  return results.filter((id): id is number => id !== null);
}

export async function getGuestProfile(accessToken: string, userId: string): Promise<Guest | null> {
  const { data, error } = await createUserClient(accessToken)
    .from("guests")
    .select(GUEST_COLUMNS)
    .eq("userId", userId)
    .maybeSingle();
  if (error) throw new DataError("Your profile could not be loaded", error.code);
  return data;
}

export async function getReservations(accessToken: string, userId: string): Promise<Reservation[]> {
  const { data, error } = await createUserClient(accessToken)
    .from("bookings")
    .select(RESERVATION_COLUMNS)
    .eq("guests.userId", userId)
    .order("startDate", { ascending: false })
    .overrideTypes<ReservationRow[], { merge: false }>();
  if (error) throw new DataError("Your reservations could not be loaded", error.code);
  return withExtras(accessToken, data);
}

export async function getReservation(accessToken: string, userId: string, id: number): Promise<Reservation | null> {
  const { data, error } = await createUserClient(accessToken)
    .from("bookings")
    .select(RESERVATION_COLUMNS)
    .eq("id", id)
    .eq("guests.userId", userId)
    .overrideTypes<ReservationRow[], { merge: false }>();
  if (error) throw new DataError("That reservation could not be loaded", error.code);
  if (!data[0]) return null;
  const [reservation] = await withExtras(accessToken, [data[0]]);
  return reservation;
}

export async function createReservation(accessToken: string, input: ReservationInput): Promise<number> {
  const { data, error } = await createUserClient(accessToken).rpc("create_reservation", {
    p_cabin_id: input.cabinId,
    p_start_date: input.startDate,
    p_end_date: input.endDate,
    p_num_guests: input.numGuests,
    p_has_breakfast: input.hasBreakfast,
    p_observations: input.observations || null,
  });
  if (error) throw new DataError(error.message, error.code);
  return Number(data);
}

export async function updateReservation(accessToken: string, input: ReservationUpdate): Promise<void> {
  const { error } = await createUserClient(accessToken).rpc("update_reservation", {
    p_booking_id: input.bookingId,
    p_start_date: input.startDate,
    p_end_date: input.endDate,
    p_num_guests: input.numGuests,
    p_has_breakfast: input.hasBreakfast,
    p_observations: input.observations || null,
  });
  if (error) throw new DataError(error.message, error.code);
}

export async function cancelReservation(accessToken: string, bookingId: number): Promise<void> {
  const { error } = await createUserClient(accessToken).rpc("cancel_reservation", { p_booking_id: bookingId });
  if (error) throw new DataError(error.message, error.code);
}

export async function getPublishedReviews(cabinId?: number, limit = 12): Promise<PublishedReview[]> {
  const { data, error } = await supabase.rpc("get_published_reviews", {
    p_cabin_id: cabinId ?? null,
    p_limit: limit,
  });
  if (error || !data) return [];
  return data;
}

export async function submitReview(accessToken: string, input: ReviewInput): Promise<void> {
  const { error } = await createUserClient(accessToken).rpc("submit_review", {
    p_booking_id: input.bookingId,
    p_rating: input.rating,
    p_body: input.body,
  });
  if (error) throw new DataError(error.message, error.code);
}

export async function saveGuestProfile(
  accessToken: string,
  user: { id: string; name: string; email: string },
  profile: { nationality: string; countryFlag: string; nationalID: string | null }
): Promise<void> {
  const client = createUserClient(accessToken);
  const existing = await getGuestProfile(accessToken, user.id);

  const { error } = existing
    ? await client.from("guests").update(profile).eq("id", existing.id)
    : await client.from("guests").insert({ ...profile, fullName: user.name, email: user.email, userId: user.id });

  if (error) throw new DataError("Your profile could not be saved", error.code);
}

export async function registerGuest(input: { fullName: string; email: string; password: string; redirectTo: string }) {
  const { data, error } = await createAuthClient().auth.signUp({
    email: input.email,
    password: input.password,
    options: { data: { full_name: input.fullName, fullName: input.fullName }, emailRedirectTo: input.redirectTo },
  });

  if (error) throw new DataError(error.message, error.code);

  const alreadyRegistered = data.user && data.user.identities?.length === 0;
  return { hasSession: Boolean(data.session), alreadyRegistered: Boolean(alreadyRegistered) };
}

export async function requestPasswordReset(email: string, redirectTo: string): Promise<void> {
  const { error } = await createAuthClient().auth.resetPasswordForEmail(email, { redirectTo });
  if (error) throw new DataError(error.message, error.status === 429 ? "over_email_send_rate_limit" : error.code);
}

export async function resetPassword(
  link: { accessToken: string; refreshToken: string },
  password: string
): Promise<string> {
  const client = createAuthClient();
  const { data, error } = await client.auth.setSession({
    access_token: link.accessToken,
    refresh_token: link.refreshToken,
  });
  if (error || !data.user?.email) throw new DataError("The link has expired", "expired");

  const update = await client.auth.updateUser({ password });
  if (update.error) throw new DataError(update.error.message, update.error.code);
  return data.user.email;
}

export async function hasPasswordSignIn(accessToken: string): Promise<boolean> {
  const { data, error } = await supabase.auth.getUser(accessToken);
  if (error || !data.user) return true;
  const providers: unknown = data.user.app_metadata?.providers ?? [data.user.app_metadata?.provider];
  return Array.isArray(providers) && providers.includes("email");
}

export async function changePassword(email: string, currentPassword: string, password: string): Promise<void> {
  const client = createAuthClient();
  const signIn = await client.auth.signInWithPassword({ email, password: currentPassword });
  if (signIn.error || !signIn.data.session) throw new DataError("Wrong password", "wrong_password");

  const { error } = await client.auth.updateUser({ password });
  if (error) throw new DataError(error.message, error.code);
}

export async function setPassword(accessToken: string, password: string): Promise<void> {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: "PUT",
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (response.ok) return;
  const body = (await response.json().catch(() => ({}))) as { error_code?: string; msg?: string };
  throw new DataError(body.msg ?? "Password could not be changed", body.error_code);
}

export async function deleteOwnAccount(accessToken: string): Promise<void> {
  const { error } = await createUserClient(accessToken).rpc("delete_my_account");
  if (error) throw new DataError(error.message, error.code);
}

export async function getSavedCabinIds(accessToken: string): Promise<number[]> {
  const { data, error } = await createUserClient(accessToken)
    .from("saved_cabins")
    .select(SAVED_CABIN_COLUMNS)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((row) => Number(row.cabin_id));
}

export async function setCabinSaved(accessToken: string, cabinId: number, save: boolean): Promise<void> {
  const client = createUserClient(accessToken);
  const { error } = save
    ? await client.from("saved_cabins").upsert({ cabin_id: cabinId }, { onConflict: "user_id,cabin_id", ignoreDuplicates: true })
    : await client.from("saved_cabins").delete().eq("cabin_id", cabinId);
  if (error) throw new DataError(error.message, error.code);
}

export async function sendFrontDeskMessage(
  accessToken: string | null,
  input: { name: string; email: string; topic: string; body: string; bookingId: number | null }
): Promise<void> {
  const client = accessToken ? createUserClient(accessToken) : supabase;
  const { error } = await client.rpc("send_front_desk_message", {
    p_name: input.name,
    p_email: input.email,
    p_topic: input.topic,
    p_body: input.body,
    p_booking_id: input.bookingId,
  });
  if (error) throw new DataError(error.message, error.code);
}

export async function submitOnlineCheckIn(
  accessToken: string,
  input: { bookingId: number; arrivalTime: string; nationality: string; countryFlag: string; nationalID: string }
): Promise<void> {
  const { error } = await createUserClient(accessToken).rpc("submit_online_check_in", {
    p_booking_id: input.bookingId,
    p_arrival_time: input.arrivalTime,
    p_nationality: input.nationality,
    p_country_flag: input.countryFlag,
    p_national_id: input.nationalID,
  });
  if (error) throw new DataError(error.message, error.code);
}
