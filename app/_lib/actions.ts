"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { AuthError } from "next-auth";
import { isGoogleEnabled, signIn, signOut } from "@/app/_lib/auth";
import {
  DataError,
  cancelReservation,
  changePassword,
  createReservation,
  deleteOwnAccount,
  getCabinAvailability,
  getReservations,
  getSavedCabinIds,
  hasPasswordSignIn,
  registerGuest,
  requestPasswordReset,
  resetPassword,
  saveGuestProfile,
  sendFrontDeskMessage,
  setCabinSaved,
  setPassword,
  submitOnlineCheckIn,
  submitReview,
  updateReservation,
} from "@/app/_lib/data-service";
import {
  bookingIdSchema,
  changePasswordSchema,
  checkInSchema,
  contactSchema,
  emailSchema,
  profileSchema,
  reservationSchema,
  reservationUpdateSchema,
  resetPasswordSchema,
  reviewSchema,
  savedCabinSchema,
  signInSchema,
  signUpSchema,
} from "@/app/_lib/schemas";
import { getSessionUser } from "@/app/_lib/session";
import {
  ACCOUNT_ERROR_MESSAGES,
  AUTH_ERROR_MESSAGES,
  CHECK_IN_ERROR_MESSAGES,
  CONTACT_ERROR_MESSAGES,
  GENERIC_ERROR_MESSAGE,
  RESERVATION_ERROR_MESSAGES,
  SAVED_ERROR_MESSAGES,
} from "@/app/_lib/constants";
import {
  authErrorMessage,
  countryByCode,
  fieldErrorsFrom,
  flagStoreUrl,
  messageForCode,
  passwordResetErrorMessage,
  reservationErrorMessage,
  reviewErrorMessage,
  safeCallbackUrl,
} from "@/app/_lib/helpers";

function failure(error: unknown): { ok: false; error: string } {
  if (error instanceof DataError) return { ok: false, error: reservationErrorMessage(error.code, error.message) };
  return { ok: false, error: GENERIC_ERROR_MESSAGE };
}

function revalidateStays(cabinId?: number) {
  revalidatePath("/account", "layout");
  if (cabinId) revalidatePath(`/cabins/${cabinId}`);
}

export async function signInAction(_state: FormState, formData: FormData): Promise<FormState> {
  const values = { email: String(formData.get("email") ?? "") };
  const parsed = signInSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { values, error: AUTH_ERROR_MESSAGES.invalid_credentials };

  try {
    await signIn("credentials", { ...parsed.data, redirect: false });
  } catch (error) {
    if (error instanceof AuthError) {
      const code = "code" in error ? String(error.code) : undefined;
      const message = code === "email_not_confirmed" ? AUTH_ERROR_MESSAGES.email_not_confirmed : AUTH_ERROR_MESSAGES.invalid_credentials;
      return { values, error: message };
    }
    throw error;
  }

  return { redirectTo: safeCallbackUrl(formData.get("callbackUrl")) };
}

export async function signUpAction(_state: FormState, formData: FormData): Promise<FormState> {
  const values = { fullName: String(formData.get("fullName") ?? ""), email: String(formData.get("email") ?? "") };
  const parsed = signUpSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { values, fieldErrors: fieldErrorsFrom(parsed.error.issues) };

  const origin = (await headers()).get("origin") ?? "";
  const { fullName, email, password } = parsed.data;

  try {
    const result = await registerGuest({ fullName, email, password, redirectTo: `${origin}/login?confirmed=1` });
    if (result.alreadyRegistered) return { values, error: AUTH_ERROR_MESSAGES.user_already_exists };
    if (!result.hasSession) return { values, notice: email };
  } catch (error) {
    if (error instanceof DataError && error.code === "user_already_exists") {
      return { values, error: AUTH_ERROR_MESSAGES.user_already_exists };
    }
    if (error instanceof DataError && error.message) return { values, error: error.message };
    return { values, error: GENERIC_ERROR_MESSAGE };
  }

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (error) {
    if (error instanceof AuthError) {
      return { values, error: authErrorMessage("code" in error ? String(error.code) : undefined) };
    }
    throw error;
  }

  return { redirectTo: safeCallbackUrl(formData.get("callbackUrl")) };
}

export async function signInWithGoogleAction(_state: FormState, formData: FormData): Promise<FormState> {
  if (!isGoogleEnabled) return { error: AUTH_ERROR_MESSAGES.google_unavailable };
  await signIn("google", { redirectTo: safeCallbackUrl(formData.get("callbackUrl")) });
  return {};
}

export async function signOutAction(): Promise<ActionResult> {
  await signOut({ redirect: false });
  revalidatePath("/", "layout");
  return { ok: true, data: undefined };
}

export async function getReservationsAction(): Promise<Reservation[]> {
  const user = await getSessionUser();
  if (!user) return [];
  return getReservations(user.accessToken, user.id);
}

export async function getAvailabilityAction(cabinId: number, excludeBookingId?: number): Promise<BookedRange[]> {
  const parsedCabinId = bookingIdSchema.safeParse(cabinId);
  if (!parsedCabinId.success) return [];
  return getCabinAvailability(parsedCabinId.data, excludeBookingId);
}

export async function createReservationAction(input: ReservationInput): Promise<ActionResult<{ bookingId: number }>> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: RESERVATION_ERROR_MESSAGES["42501"] };

  const parsed = reservationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC_ERROR_MESSAGE };

  try {
    const bookingId = await createReservation(user.accessToken, parsed.data);
    revalidateStays(parsed.data.cabinId);
    return { ok: true, data: { bookingId } };
  } catch (error) {
    return failure(error);
  }
}

export async function updateReservationAction(input: ReservationUpdate): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: RESERVATION_ERROR_MESSAGES["42501"] };

  const parsed = reservationUpdateSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC_ERROR_MESSAGE };

  try {
    await updateReservation(user.accessToken, parsed.data);
    revalidateStays(parsed.data.cabinId);
    return { ok: true, data: undefined };
  } catch (error) {
    return failure(error);
  }
}

export async function cancelReservationAction(bookingId: number, cabinId: number): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: RESERVATION_ERROR_MESSAGES["42501"] };

  const parsed = bookingIdSchema.safeParse(bookingId);
  if (!parsed.success) return { ok: false, error: GENERIC_ERROR_MESSAGE };

  try {
    await cancelReservation(user.accessToken, parsed.data);
    revalidateStays(cabinId);
    return { ok: true, data: undefined };
  } catch (error) {
    return failure(error);
  }
}

export async function updateProfileAction(_state: FormState, formData: FormData): Promise<FormState> {
  const user = await getSessionUser();
  if (!user) return { error: RESERVATION_ERROR_MESSAGES["42501"] };

  const parsed = profileSchema.safeParse({
    countryCode: formData.get("countryCode"),
    nationalID: formData.get("nationalID") ?? "",
  });
  if (!parsed.success) return { fieldErrors: fieldErrorsFrom(parsed.error.issues) };

  const country = countryByCode(parsed.data.countryCode);
  if (!country) return { fieldErrors: { countryCode: ["Choose where you are from."] } };

  try {
    await saveGuestProfile(user.accessToken, user, {
      nationality: country.name,
      countryFlag: flagStoreUrl(country.code),
      nationalID: parsed.data.nationalID || null,
    });
  } catch {
    return { error: "Your profile could not be saved. Please try again." };
  }

  revalidatePath("/account", "layout");
  return { notice: "Your details are ready for a quick check-in." };
}

export async function submitReviewAction(input: ReviewInput): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: RESERVATION_ERROR_MESSAGES["42501"] };

  const parsed = reviewSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC_ERROR_MESSAGE };

  try {
    await submitReview(user.accessToken, parsed.data);
  } catch (error) {
    if (error instanceof DataError) return { ok: false, error: reviewErrorMessage(error.code, error.message) };
    return { ok: false, error: GENERIC_ERROR_MESSAGE };
  }

  revalidatePath("/account", "layout");
  return { ok: true, data: undefined };
}

export async function requestPasswordResetAction(_state: FormState, formData: FormData): Promise<FormState> {
  const values = { email: String(formData.get("email") ?? "") };
  const parsed = emailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { values, error: parsed.error.issues[0]?.message ?? GENERIC_ERROR_MESSAGE };

  const origin = (await headers()).get("origin") ?? "";

  try {
    await requestPasswordReset(parsed.data.email, `${origin}/reset-password`);
  } catch (error) {
    if (error instanceof DataError && error.code !== "over_email_send_rate_limit" && error.message) {
      return { values, error: error.message };
    }
    return { values, error: passwordResetErrorMessage(error instanceof DataError ? error.code : undefined) };
  }

  return { values, notice: parsed.data.email };
}

export async function resetPasswordAction(_state: FormState, formData: FormData): Promise<FormState> {
  const parsed = resetPasswordSchema.safeParse({
    accessToken: formData.get("accessToken"),
    refreshToken: formData.get("refreshToken"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrorsFrom(parsed.error.issues) };

  const { accessToken, refreshToken, password } = parsed.data;
  let email: string;

  try {
    email = await resetPassword({ accessToken, refreshToken }, password);
  } catch (error) {
    return { error: passwordResetErrorMessage(error instanceof DataError ? error.code : undefined) };
  }

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (error) {
    if (error instanceof AuthError) return { redirectTo: "/login" };
    throw error;
  }

  return { redirectTo: "/account" };
}

export async function changePasswordAction(_state: FormState, formData: FormData): Promise<FormState> {
  const user = await getSessionUser();
  if (!user) return { error: AUTH_ERROR_MESSAGES.sign_in_failed };

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword") ?? "",
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrorsFrom(parsed.error.issues) };

  const { currentPassword, password } = parsed.data;
  const hasPassword = await hasPasswordSignIn(user.accessToken);
  if (hasPassword && !currentPassword) return { fieldErrors: { currentPassword: ["Enter the password you use now."] } };

  try {
    if (hasPassword) await changePassword(user.email, currentPassword, password);
    else await setPassword(user.accessToken, password);
  } catch (error) {
    const code = error instanceof DataError ? error.code : undefined;
    if (code === "wrong_password") return { fieldErrors: { currentPassword: ["That isn't the password you use now."] } };
    return { error: passwordResetErrorMessage(code) };
  }

  return { notice: hasPassword ? "Use your new password next time you sign in." : "You can now sign in with your email too." };
}

export async function deleteAccountAction(): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: AUTH_ERROR_MESSAGES.sign_in_failed };

  try {
    await deleteOwnAccount(user.accessToken);
  } catch (error) {
    const code = error instanceof DataError ? error.code : undefined;
    return { ok: false, error: messageForCode(ACCOUNT_ERROR_MESSAGES, code, "") };
  }

  await signOut({ redirect: false });
  revalidatePath("/", "layout");
  return { ok: true, data: undefined };
}

export async function getSavedCabinIdsAction(): Promise<number[]> {
  const user = await getSessionUser();
  if (!user) return [];
  return getSavedCabinIds(user.accessToken);
}

export async function toggleSavedCabinAction(input: ToggleSavedInput): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: SAVED_ERROR_MESSAGES["42501"] };

  const parsed = savedCabinSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: GENERIC_ERROR_MESSAGE };

  try {
    await setCabinSaved(user.accessToken, parsed.data.cabinId, parsed.data.save);
  } catch (error) {
    const code = error instanceof DataError ? error.code : undefined;
    return { ok: false, error: messageForCode(SAVED_ERROR_MESSAGES, code, "") };
  }

  revalidatePath("/account/saved");
  return { ok: true, data: undefined };
}

export async function sendMessageAction(_state: FormState, formData: FormData): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    topic: String(formData.get("topic") ?? ""),
    body: String(formData.get("body") ?? ""),
    bookingId: String(formData.get("bookingId") ?? ""),
  };
  if (formData.get("company")) return { values, notice: values.email };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) return { values, fieldErrors: fieldErrorsFrom(parsed.error.issues) };

  const user = await getSessionUser();

  try {
    await sendFrontDeskMessage(user?.accessToken ?? null, {
      ...parsed.data,
      bookingId: user ? parsed.data.bookingId : null,
    });
  } catch (error) {
    if (error instanceof DataError) return { values, error: messageForCode(CONTACT_ERROR_MESSAGES, error.code, error.message) };
    return { values, error: GENERIC_ERROR_MESSAGE };
  }

  return { values, notice: parsed.data.email };
}

export async function onlineCheckInAction(input: CheckInInput): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: CHECK_IN_ERROR_MESSAGES["42501"] };

  const parsed = checkInSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC_ERROR_MESSAGE };

  const country = countryByCode(parsed.data.countryCode);
  if (!country) return { ok: false, error: "Choose where you are from." };

  try {
    await submitOnlineCheckIn(user.accessToken, {
      bookingId: parsed.data.bookingId,
      arrivalTime: parsed.data.arrivalTime,
      nationality: country.name,
      countryFlag: flagStoreUrl(country.code),
      nationalID: parsed.data.nationalID,
    });
  } catch (error) {
    if (error instanceof DataError) return { ok: false, error: messageForCode(CHECK_IN_ERROR_MESSAGES, error.code, error.message) };
    return { ok: false, error: GENERIC_ERROR_MESSAGE };
  }

  revalidatePath("/account", "layout");
  return { ok: true, data: undefined };
}
