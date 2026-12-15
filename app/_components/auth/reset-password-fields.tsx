"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import Field from "@/app/_components/field";
import FieldError from "@/app/_components/field-error";
import PasswordInput from "@/app/_components/password-input";
import SubmitButton from "@/app/_components/submit-button";
import { useAuthRedirect } from "@/app/_hooks/auth/use-auth-redirect";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { resetPasswordAction } from "@/app/_lib/actions";

function ResetPasswordFields({ link }: ResetPasswordFieldsProps) {
  const [state, formAction, isPending] = useActionState(resetPasswordAction, {});
  const handleSubmit = useFormSubmit(formAction);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  useAuthRedirect(state.redirectTo);

  useEffect(() => {
    if (state.error) toast.error(state.error);
    if (state.redirectTo) toast.success("Password updated", { description: "Welcome back to the house." });
  }, [state]);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <input type="hidden" name="accessToken" value={link.accessToken} />
      <input type="hidden" name="refreshToken" value={link.refreshToken} />

      <Field label="New password" htmlFor="password" required>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(state.fieldErrors?.password)}
          required
        />
        <FieldError errors={state.fieldErrors?.password} />
        <p className="text-xs text-muted-foreground">At least 8 characters.</p>
      </Field>

      <Field label="Repeat password" htmlFor="confirmPassword" required>
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          aria-invalid={Boolean(state.fieldErrors?.confirmPassword)}
          required
        />
        <FieldError errors={state.fieldErrors?.confirmPassword} />
      </Field>

      <SubmitButton isPending={isPending || Boolean(state.redirectTo)} pendingLabel="Saving" className="w-full">
        Save new password
      </SubmitButton>
    </form>
  );
}

export default ResetPasswordFields;
