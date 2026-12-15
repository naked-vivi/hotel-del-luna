"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import AuthDivider from "@/app/_components/auth/auth-divider";
import AuthHeader from "@/app/_components/auth/auth-header";
import EmailSent from "@/app/_components/auth/email-sent";
import GoogleButton from "@/app/_components/auth/google-button";
import Field from "@/app/_components/field";
import FieldError from "@/app/_components/field-error";
import PasswordInput from "@/app/_components/password-input";
import SubmitButton from "@/app/_components/submit-button";
import { Input } from "@/app/_components/ui/input";
import { useAuthRedirect } from "@/app/_hooks/auth/use-auth-redirect";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { signUpAction } from "@/app/_lib/actions";

function SignupForm({ callbackUrl, onRestart }: SignupFormProps) {
  const [state, formAction, isPending] = useActionState(signUpAction, {});
  const handleSubmit = useFormSubmit(formAction);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  useAuthRedirect(state.redirectTo);

  useEffect(() => {
    if (state.error) toast.error("We couldn't create your account", { description: state.error });
  }, [state]);

  if (state.notice) {
    return (
      <EmailSent email={state.notice} callbackUrl={callbackUrl} onRestart={onRestart} />
    );
  }

  return (
    <>
      <AuthHeader
        eyebrow="Guest area"
        title="Stay with us"
        description="Create an account to reserve a cabin. We will remember your details for the next time you come."
      />

      <div className="space-y-6">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <input type="hidden" name="callbackUrl" value={callbackUrl} />

          <Field label="Full name" htmlFor="fullName" required>
            <Input
              id="fullName"
              name="fullName"
              autoComplete="name"
              defaultValue={state.values?.fullName}
              aria-invalid={Boolean(state.fieldErrors?.fullName)}
              required
            />
            <FieldError errors={state.fieldErrors?.fullName} />
          </Field>

          <Field label="Email address" htmlFor="email" required>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={state.values?.email}
              aria-invalid={Boolean(state.fieldErrors?.email)}
              required
            />
            <FieldError errors={state.fieldErrors?.email} />
          </Field>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Password" htmlFor="password" required>
              <PasswordInput
                id="password"
                name="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                aria-invalid={Boolean(state.fieldErrors?.password)}
                required
              />
              <FieldError errors={state.fieldErrors?.password} />
            </Field>

            <Field label="Confirm password" htmlFor="confirmPassword" required>
              <PasswordInput
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                aria-invalid={Boolean(state.fieldErrors?.confirmPassword)}
                required
              />
              <FieldError errors={state.fieldErrors?.confirmPassword} />
            </Field>
          </div>

          <SubmitButton isPending={isPending || Boolean(state.redirectTo)} pendingLabel="Creating your account" className="w-full">
            Create account
          </SubmitButton>
        </form>
        <AuthDivider />
        <GoogleButton callbackUrl={callbackUrl} />
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Already a guest?{" "}
        <Link
          href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
          className="text-foreground underline-offset-4 transition-colors hover:text-gold hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}

export default SignupForm;
