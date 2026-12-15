import type { Session, User } from "@supabase/supabase-js";
import {
  addDays,
  differenceInCalendarDays,
  format,
  isAfter,
  isBefore,
  isValid,
  parseISO,
  startOfDay,
} from "date-fns";
import { COUNTRIES, COUNTRY_REGIONS } from "@/app/_data/countries";
import {
  AreaIcon,
  BedIcon,
  CalendarIcon,
  ClockIcon,
  CupIcon,
  DoorOutIcon,
  KeyIcon,
  MailIcon,
  MoonIcon,
  UsersIcon,
} from "@/app/_components/icons/icons";
import { CalendarTickIcon } from "@/app/_components/icons/nav-icons";
import { AMENITY_OPTIONS } from "@/app/_lib/options";
import {
  APP_NAME,
  ARRIVAL_LATEST_HOUR,
  AUTH_ERROR_MESSAGES,
  DEFAULT_CALLBACK_URL,
  FLAG_IMAGE_URL,
  FLAG_STORE_URL,
  GENERIC_ERROR_MESSAGE,
  MISSING_COLUMN_CODE,
  MISSING_SCHEMA_CODES,
  ONLINE_CHECK_IN_DAYS,
  PASSWORD_RESET_ERRORS,
  RESERVATION_ERROR_MESSAGES,
  REVIEW_ERROR_MESSAGES,
  REVIEW_STATUS_LABELS,
  SEARCH_DATE_FORMAT,
} from "@/app/_lib/constants";
import { cabinSearchSchema } from "@/app/_lib/schemas";

export function isMissingSchema(code: string | undefined) {
  return Boolean(code && (MISSING_SCHEMA_CODES.includes(code) || code === MISSING_COLUMN_CODE));
}

export function messageForCode(messages: Record<string, string>, code: string | undefined, message: string) {
  if (code && messages[code]) return messages[code];
  if (isMissingSchema(code)) return messages.PGRST202 ?? messages.PGRST205 ?? GENERIC_ERROR_MESSAGE;
  if (code === "22023" && message) return message;
  return GENERIC_ERROR_MESSAGE;
}

export function passwordResetErrorMessage(code: string | undefined) {
  return (code && PASSWORD_RESET_ERRORS[code]) || GENERIC_ERROR_MESSAGE;
}

export function recoveryLinkFrom(hash: string): RecoveryLink {
  if (!hash) return null;
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");
  if (accessToken && refreshToken && params.get("type") === "recovery") {
    return { accessToken, refreshToken, email: emailFromToken(accessToken) };
  }
  return { error: PASSWORD_RESET_ERRORS.expired };
}

function emailFromToken(token: string) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const email: unknown = JSON.parse(atob(payload)).email;
    return typeof email === "string" ? email : null;
  } catch {
    return null;
  }
}

export function parseCabinSearch(params: { from?: SearchParamValue; to?: SearchParamValue; guests?: SearchParamValue }) {
  const parsed = cabinSearchSchema.parse({
    from: firstParam(params.from),
    to: firstParam(params.to),
    guests: firstParam(params.guests),
  });
  const today = toISODate(new Date());
  const hasDates = Boolean(parsed.from && parsed.to && parsed.from >= today && parsed.to > parsed.from);
  return {
    from: hasDates ? parsed.from : null,
    to: hasDates ? parsed.to : null,
    guests: parsed.guests,
  } satisfies CabinSearch;
}

export function searchQueryFrom(search: CabinSearch | undefined) {
  if (!search) return "";
  const params = new URLSearchParams();
  if (search.from && search.to) {
    params.set("from", search.from);
    params.set("to", search.to);
  }
  if (search.guests) params.set("guests", String(search.guests));
  return params.toString();
}

export function searchRangeFrom(search: CabinSearch | undefined): StayRange {
  if (!search?.from || !search.to) return {};
  const from = parseISO(search.from);
  const to = parseISO(search.to);
  return isValid(from) && isValid(to) ? { from, to } : {};
}

export function formatSearchRange(range: StayRange) {
  if (!range.from) return "";
  if (!range.to) return format(range.from, SEARCH_DATE_FORMAT);
  return `${format(range.from, SEARCH_DATE_FORMAT)} – ${format(range.to, SEARCH_DATE_FORMAT)}`;
}

export function isRangeFree(booked: BookedRange[], from: string, to: string) {
  return !booked.some((range) => range.start_date.slice(0, 10) < to && range.end_date.slice(0, 10) > from);
}

export function cabinsForGuests<T extends { maxCapacity: number }>(cabins: T[], guests: number | null) {
  return guests ? cabins.filter((cabin) => cabin.maxCapacity >= guests) : cabins;
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function firstName(name: string) {
  return name.trim().split(" ")[0] || name;
}

export function truncateWords(text: string, limit: number) {
  const words = text.split(" ");
  return words.length > limit ? `${words.slice(0, limit).join(" ")}…` : text;
}

export function pluralize(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export function toSupabaseTokens(session: Session): SupabaseTokens {
  return {
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    expiresAt: session.expires_at ?? Math.floor(Date.now() / 1000) + session.expires_in,
  };
}

export function sessionUserFrom(user: User) {
  const metadata = user.user_metadata ?? {};
  const email = user.email ?? "";
  const name = metadata.full_name ?? metadata.fullName ?? metadata.name ?? email.split("@")[0];
  const image = metadata.avatar_url ?? metadata.picture ?? null;
  return { id: user.id, email, name: String(name), image: image ? String(image) : null };
}

export function safeCallbackUrl(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return DEFAULT_CALLBACK_URL;
  return value;
}

export function authErrorMessage(code: string | undefined) {
  return (code && AUTH_ERROR_MESSAGES[code]) || AUTH_ERROR_MESSAGES.sign_in_failed;
}

export function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function reviewErrorMessage(code: string | undefined, message: string) {
  if (code && REVIEW_ERROR_MESSAGES[code]) return REVIEW_ERROR_MESSAGES[code];
  if (code && MISSING_SCHEMA_CODES.includes(code)) return REVIEW_ERROR_MESSAGES.PGRST202;
  return message || GENERIC_ERROR_MESSAGE;
}

export function checkInWindow(reservation: Pick<Reservation, "status" | "startDate">) {
  const arrival = parseISO(reservation.startDate.slice(0, 10));
  const opensOn = addDays(arrival, -ONLINE_CHECK_IN_DAYS);
  const today = startOfDay(new Date());
  const isWaiting = reservation.status === "unconfirmed" && isBefore(today, opensOn);
  const isOpen = reservation.status === "unconfirmed" && !isBefore(today, opensOn) && !isAfter(today, arrival);
  return { opensOn, isOpen, isWaiting };
}

export function arrivalTimeOptions(settings: Pick<Settings, "checkInTime">): SearchOption[] {
  const firstHour = Math.min(Number.parseInt(settings.checkInTime, 10) || 15, ARRIVAL_LATEST_HOUR);
  return Array.from({ length: ARRIVAL_LATEST_HOUR - firstHour + 1 }, (_, index) => {
    const value = `${String(firstHour + index).padStart(2, "0")}:00`;
    return { value, label: value };
  });
}

export function formatClock(time: string) {
  return time.slice(0, 5);
}

export function stayTimelineFrom(reservation: Reservation): TimelineStep[] {
  const phase = stayPhase(reservation);
  const window = checkInWindow(reservation);
  const arrival = parseISO(reservation.startDate.slice(0, 10));
  const departure = parseISO(reservation.endDate.slice(0, 10));
  const hasArrived = reservation.status !== "unconfirmed" || phase === "past";
  const checkInHref = `/account/reservations/${reservation.id}/check-in`;

  const onlineCheckIn: TimelineStep = reservation.checkedInOnlineAt
    ? {
        title: "Checked in online",
        detail: reservation.arrivalTime
          ? `Arriving around ${formatClock(reservation.arrivalTime)}`
          : `Done ${format(parseISO(reservation.checkedInOnlineAt), "d MMM")}`,
        state: "done",
        action: window.isOpen ? { name: "Change", href: checkInHref } : undefined,
      }
    : {
        title: "Online check-in",
        detail: window.isWaiting
          ? `Opens ${format(window.opensOn, "EEE d MMM")}`
          : hasArrived
            ? "Done at the front desk"
            : "Open now, it takes a minute",
        state: hasArrived ? "done" : window.isOpen ? "current" : "upcoming",
        action: window.isOpen ? { name: "Check in online", href: checkInHref } : undefined,
      };

  return [
    { title: "Reserved", detail: format(parseISO(reservation.created_at), "EEE d MMM yyyy"), state: "done" },
    onlineCheckIn,
    {
      title: "Arrival",
      detail: format(arrival, "EEE d MMM"),
      state: hasArrived ? "done" : onlineCheckIn.state === "done" ? "current" : "upcoming",
    },
    {
      title: "Departure",
      detail: format(departure, "EEE d MMM"),
      state: phase === "past" ? "done" : phase === "staying" ? "current" : "upcoming",
    },
    {
      title: reservation.review ? "Reviewed" : "Your review",
      detail: reservation.review ? REVIEW_STATUS_LABELS[reservation.review.status] : "Tell us about the nights",
      state: reservation.review ? "done" : phase === "past" ? "current" : "upcoming",
    },
  ];
}

export function contactDetailsFrom(settings: Settings): ContactDetail[] {
  return [
    { label: "Front desk", value: "Awake all night, every night", icon: MoonIcon },
    { label: "Replies", value: "By email, usually within a day", icon: MailIcon },
    { label: "Check-in", value: `From ${formatClock(settings.checkInTime)}`, icon: KeyIcon },
    { label: "Check-out", value: `By ${formatClock(settings.checkOutTime)}`, icon: ClockIcon },
  ];
}

export function stayOptionsFrom(reservations: Reservation[]): SearchOption[] {
  return upcomingReservations(reservations).map((reservation) => ({
    value: String(reservation.id),
    label: `Cabin ${reservation.cabins.name}, ${formatStayDates(reservation.startDate, reservation.endDate)}`,
  }));
}

export function receiptEntriesFrom(reservation: Reservation): ReceiptEntry[] {
  const arrival = parseISO(reservation.startDate.slice(0, 10));
  const nights = Math.max(reservation.numNights, 1);
  const nightly = reservation.cabinPrice / nights;
  const breakfast = reservation.extrasPrice / nights;
  const stays = Array.from({ length: nights }, (_, index) => ({
    date: format(addDays(arrival, index), "EEE d MMM"),
    description: `Cabin ${reservation.cabins.name} · night ${index + 1}`,
    amount: nightly,
  }));
  const mornings = reservation.extrasPrice > 0
    ? Array.from({ length: nights }, (_, index) => ({
        date: format(addDays(arrival, index + 1), "EEE d MMM"),
        description: `Breakfast for ${pluralize(reservation.numGuests, "guest")}`,
        amount: breakfast,
      }))
    : [];
  return [...stays, ...mornings];
}

export function nextStepsFor(reservation: Reservation, settings: Settings): NextStepItem[] {
  const window = checkInWindow(reservation);
  return [
    {
      title: "Check in online",
      description: window.isOpen
        ? "It is open now. Tell us when you will arrive, it takes a minute."
        : `From ${format(window.opensOn, "EEE d MMM")}, tell us when you will arrive. It takes a minute.`,
      icon: CalendarTickIcon,
    },
    {
      title: `Arrive from ${formatClock(settings.checkInTime)}`,
      description: "The lamps are lit and the front desk is awake all night.",
      icon: KeyIcon,
    },
    {
      title: `Leave by ${formatClock(settings.checkOutTime)}`,
      description: "Leave the key in the door. We will see to the rest.",
      icon: DoorOutIcon,
    },
  ];
}

function escapeCalendarText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
}

export function calendarFileFor(reservation: Reservation, settings: Settings, url: string) {
  const start = reservation.startDate.slice(0, 10).replaceAll("-", "");
  const end = reservation.endDate.slice(0, 10).replaceAll("-", "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const description = [
    `${pluralize(reservation.numNights, "night")}, ${pluralize(reservation.numGuests, "guest")}.`,
    `Check-in from ${formatClock(settings.checkInTime)}, check-out by ${formatClock(settings.checkOutTime)}.`,
    `Reservation ${reservation.id}.`,
  ].join(" ");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${APP_NAME}//Guest site//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:booking-${reservation.id}@hoteldelluna`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${escapeCalendarText(`${APP_NAME}, cabin ${reservation.cabins.name}`)}`,
    `DESCRIPTION:${escapeCalendarText(description)}`,
    `LOCATION:${escapeCalendarText(APP_NAME)}`,
    `URL:${url}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function canReview(reservation: Pick<Reservation, "status" | "startDate" | "endDate" | "review">) {
  return stayPhase(reservation) === "past" && !reservation.review;
}

export function averageRating(reviews: Pick<PublishedReview, "rating">[]) {
  if (!reviews.length) return 0;
  return Math.round((reviews.reduce((total, review) => total + review.rating, 0) / reviews.length) * 10) / 10;
}

export function reservationErrorMessage(code: string | undefined, message: string) {
  if (code === "22023" && message) return message;
  return (code && RESERVATION_ERROR_MESSAGES[code]) || GENERIC_ERROR_MESSAGE;
}

export function toISODate(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export function nightsBetween(from: Date, to: Date) {
  return differenceInCalendarDays(to, from);
}

export function calculatePrice(
  cabin: Pick<Cabin, "regularPrice" | "discount">,
  range: StayRange,
  numGuests: number,
  hasBreakfast: boolean,
  breakfastPrice: number
): PriceBreakdown {
  const nights = range.from && range.to ? Math.max(nightsBetween(range.from, range.to), 0) : 0;
  const nightlyPrice = cabin.regularPrice - (cabin.discount ?? 0);
  const cabinPrice = nights * nightlyPrice;
  const extrasPrice = hasBreakfast ? nights * breakfastPrice * numGuests : 0;
  return { nights, nightlyPrice, cabinPrice, extrasPrice, totalPrice: cabinPrice + extrasPrice };
}

export function bookedDayMatchers(ranges: BookedRange[]) {
  return ranges.map((range) => ({ from: parseISO(range.start_date), to: addDays(parseISO(range.end_date), -1) }));
}

export function stayRangeFrom(reservation: Pick<Reservation, "startDate" | "endDate">): StayRange {
  return { from: parseISO(reservation.startDate.slice(0, 10)), to: parseISO(reservation.endDate.slice(0, 10)) };
}

export function formatStayDates(startDate: string, endDate: string) {
  const start = parseISO(startDate.slice(0, 10));
  const end = parseISO(endDate.slice(0, 10));
  return `${format(start, "EEE d MMM")} → ${format(end, "EEE d MMM yyyy")}`;
}

export function stayRangeError(range: StayRange, settings: Settings) {
  if (!range.from || !range.to) return "Choose your arrival and departure dates.";
  const nights = nightsBetween(range.from, range.to);
  if (nights < settings.minBookingLength || nights > settings.maxBookingLength) {
    return `Stays are between ${pluralize(settings.minBookingLength, "night")} and ${pluralize(settings.maxBookingLength, "night")}.`;
  }
  return null;
}

export function maxGuestsFor(cabin: Pick<Cabin, "maxCapacity">, settings: Settings) {
  return Math.min(cabin.maxCapacity, settings.maxGuestsPerBooking);
}

export function stayPhase(reservation: Pick<Reservation, "status" | "startDate" | "endDate">) {
  if (reservation.status === "checked-in") return "staying";
  if (reservation.status === "checked-out") return "past";
  const today = startOfDay(new Date());
  return isBefore(parseISO(reservation.endDate.slice(0, 10)), today) ? "past" : "upcoming";
}

export function canChangeReservation(reservation: Pick<Reservation, "status" | "startDate">) {
  return (
    reservation.status === "unconfirmed" && isAfter(parseISO(reservation.startDate.slice(0, 10)), startOfDay(new Date()))
  );
}

export function daysUntilLabel(startDate: string) {
  const days = differenceInCalendarDays(parseISO(startDate.slice(0, 10)), startOfDay(new Date()));
  if (days <= 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

export function upcomingReservations(reservations: Reservation[]) {
  return reservations
    .filter((reservation) => stayPhase(reservation) !== "past")
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function countryByCode(code: string) {
  return COUNTRIES.find((country) => country.code === code) ?? null;
}

export function countryCodeFrom(guest: Pick<Guest, "countryFlag" | "nationality"> | null) {
  if (!guest) return undefined;
  const fromFlag = guest.countryFlag?.match(/\/([a-z]{2})\.(?:svg|png)$/i)?.[1]?.toLowerCase();
  if (fromFlag && countryByCode(fromFlag)) return fromFlag;
  const nationality = guest.nationality?.trim().toLowerCase();
  return COUNTRIES.find((country) => country.name.toLowerCase() === nationality)?.code;
}

export function flagImageUrl(code: string) {
  return `${FLAG_IMAGE_URL}/${code}.png`;
}

export function flagStoreUrl(code: string) {
  return `${FLAG_STORE_URL}/${code}.svg`;
}

export function countriesByRegion() {
  return COUNTRY_REGIONS.map((region) => ({
    region,
    countries: COUNTRIES.filter((country) => country.region === region),
  }));
}

export function fieldErrorsFrom(issues: { path: PropertyKey[]; message: string }[]) {
  return issues.reduce<Record<string, string[]>>((errors, issue) => {
    const key = String(issue.path[0] ?? "form");
    errors[key] = [...(errors[key] ?? []), issue.message];
    return errors;
  }, {});
}

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function formatCurrency(value: number) {
  return CURRENCY_FORMAT.format(value);
}

export function amenitiesFor(keys: string[] | null | undefined) {
  return AMENITY_OPTIONS.filter((option) => keys?.includes(option.value));
}

export function cabinMetaDescription(cabin: Pick<Cabin, "name" | "description" | "maxCapacity" | "regularPrice" | "discount">) {
  const lead = `Cabin ${cabin.name} sleeps up to ${pluralize(cabin.maxCapacity, "guest")}, from ${formatCurrency(cabin.regularPrice - cabin.discount)} a night.`;
  return cabin.description ? `${lead} ${truncateWords(cabin.description, 24)}` : lead;
}

export function cabinImages(cabin: Pick<Cabin, "image" | "images">) {
  const images = [cabin.image, ...(cabin.images ?? [])].filter(Boolean);
  return [...new Set(images)];
}

export function stayRulesFrom(settings: Settings): HouseRuleItem[] {
  return [
    {
      label: "Length of stay",
      value: `${settings.minBookingLength} to ${pluralize(settings.maxBookingLength, "night")}`,
      icon: CalendarIcon,
    },
    { label: "Breakfast", value: `${formatCurrency(settings.breakfastPrice)} per guest, each morning`, icon: CupIcon },
    { label: "Front desk", value: "Awake all night", icon: MoonIcon },
  ];
}

export function houseRulesFrom(settings: Settings): HouseRuleItem[] {
  return [
    { label: "Check-in", value: `From ${settings.checkInTime}`, icon: KeyIcon },
    { label: "Check-out", value: `By ${settings.checkOutTime}`, icon: DoorOutIcon },
    ...stayRulesFrom(settings),
  ];
}

export function cabinFactsFrom(cabin: Cabin, settings: Settings): CabinFactItem[] {
  return [
    { label: "Sleeps", value: String(maxGuestsFor(cabin, settings)), unit: "guests", icon: UsersIcon },
    {
      label: "Beds",
      value: cabin.bedType ?? "Ask us",
      unit: cabin.bedType && !/bed/i.test(cabin.bedType) ? "bed" : undefined,
      icon: BedIcon,
    },
    { label: "Size", value: cabin.size ? String(cabin.size) : "Ask us", unit: cabin.size ? "m²" : undefined, icon: AreaIcon },
  ];
}

export function guestNotesFrom(reviews: PublishedReview[]): GuestNote[] {
  return reviews.map((review) => ({
    quote: review.body,
    name: review.guest_name,
    city: review.nationality ?? `Cabin ${review.cabin_name}`,
    rating: review.rating,
  }));
}
