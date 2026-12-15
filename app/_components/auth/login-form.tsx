"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import Field from "@/app/_components/field";
import PasswordInput from "@/app/_components/password-input";
import SubmitButton from "@/app/_components/submit-button";
import { Input } from "@/app/_components/ui/input";
import { useAuthRedirect } from "@/app/_hooks/auth/use-auth-redirect";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { signInAction } from "@/app/_lib/actions";

function LoginForm({ callbackUrl }: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(signInAction, {});
  const handleSubmit = useFormSubmit(formAction);
  useAuthRedirect(state.redirectTo);

  useEffect(() => {
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <Field label="Email address" htmlFor="email" required>
        <Input id="email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email} required />
      </Field>

      <Field
        label="Password"
        htmlFor="password"
        required
        aside={
          <Link
            href="/forgot-password"
            className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            Forgot password?
          </Link>
        }
      >
        <PasswordInput id="password" name="password" autoComplete="current-password" required />
      </Field>

      <SubmitButton isPending={isPending || Boolean(state.redirectTo)} pendingLabel="Signing in" className="w-full">
        Sign in
      </SubmitButton>
    </form>
  );
}

export default LoginForm;
