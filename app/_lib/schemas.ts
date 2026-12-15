import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose your dates.");
const newPassword = z.string().min(8, "Use at least 8 characters.").max(72, "Use 72 characters or fewer.");
const passwordsMatch = (values: { password: string; confirmPassword: string }) =>
  values.password === values.confirmPassword;
const PASSWORDS_MESSAGE = { message: "The passwords don't match.", path: ["confirmPassword"] };

export const signInSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export const signUpSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name.").max(80, "Keep your name under 80 characters."),
    email: z.email("Enter a valid email address."),
    password: newPassword,
    confirmPassword: z.string(),
  })
  .refine(passwordsMatch, PASSWORDS_MESSAGE);

export const emailSchema = z.object({ email: z.email("Enter a valid email address.") });

export const resetPasswordSchema = z
  .object({
    accessToken: z.string().min(1),
    refreshToken: z.string().min(1),
    password: newPassword,
    confirmPassword: z.string(),
  })
  .refine(passwordsMatch, PASSWORDS_MESSAGE);

export const changePasswordSchema = z
  .object({
    currentPassword: z.string(),
    password: newPassword,
    confirmPassword: z.string(),
  })
  .refine(passwordsMatch, PASSWORDS_MESSAGE)
  .refine((values) => !values.currentPassword || values.currentPassword !== values.password, {
    message: "Choose a new password, not the one you use now.",
    path: ["password"],
  });

const reservationFields = {
  cabinId: z.number().int().positive(),
  startDate: isoDate,
  endDate: isoDate,
  numGuests: z.number().int().min(1, "Choose how many guests are coming."),
  hasBreakfast: z.boolean(),
  observations: z.string().trim().max(1000, "Keep the note under 1,000 characters."),
};

const datesInOrder = (values: { startDate: string; endDate: string }) => values.endDate > values.startDate;
const DATES_MESSAGE = { message: "Choose a departure after your arrival.", path: ["endDate"] };

export const reservationSchema = z.object(reservationFields).refine(datesInOrder, DATES_MESSAGE);

export const reservationUpdateSchema = z
  .object({ ...reservationFields, bookingId: z.number().int().positive() })
  .refine(datesInOrder, DATES_MESSAGE);

export const bookingIdSchema = z.number().int().positive();

export const reviewSchema = z.object({
  bookingId: z.number().int().positive(),
  rating: z.number().int().min(1, "Choose how many moons to give.").max(5),
  body: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters.")
    .max(600, "Keep it under 600 characters."),
});

const countryCode = z.string().regex(/^[a-z]{2}$/, "Choose where you are from.");
const nationalID = z.string().trim().regex(/^[a-zA-Z0-9]{6,12}$/, "Use 6 to 12 letters or numbers.");

export const cabinSearchSchema = z.object({
  from: isoDate.nullable().catch(null),
  to: isoDate.nullable().catch(null),
  guests: z.coerce.number().int().min(1).max(99).nullable().catch(null),
});

export const checkInSchema = z.object({
  bookingId: z.number().int().positive(),
  arrivalTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose when you expect to arrive."),
  countryCode,
  nationalID,
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters."),
  email: z.email("Enter a valid email address."),
  topic: z.enum(["booking", "request", "getting-here", "other"], "Choose what it is about."),
  body: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters.")
    .max(2000, "Keep it under 2,000 characters."),
  bookingId: z.coerce.number().int().positive().nullable().catch(null),
});

export const savedCabinSchema = z.object({
  cabinId: z.number().int().positive(),
  save: z.boolean(),
});

export const profileSchema = z.object({
  countryCode,
  nationalID: z.union([z.literal(""), nationalID]),
});
