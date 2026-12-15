"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import AuthFooterLink from "@/app/_components/auth/auth-footer-link";
import AuthHeader from "@/app/_components/auth/auth-header";
import ResetLinkSent from "@/app/_components/auth/reset-link-sent";
import Field from "@/app/_components/field";
import SubmitButton from "@/app/_components/submit-button";
import { Input } from "@/app/_components/ui/input";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { requestPasswordResetAction } from "@/app/_lib/actions";
import { RESET_SEND_ERROR_TITLE } from "@/app/_lib/constants";

function ForgotPasswordForm({ onRestart }: ForgotPasswordFormProps) {
  const [state, formAction, isPending] = useActionState(requestPasswordResetAction, {});
  const handleSubmit = useFormSubmit(formAction);

  useEffect(() => {
    if (state.error) toast.error(RESET_SEND_ERROR_TITLE, { description: state.error });
  }, [state]);

  if (state.notice) return <ResetLinkSent email={state.notice} onRestart={onRestart} />;

  return (
    <>
      <AuthHeader
        eyebrow="Guest area"
        title="Forgot your password?"
        description="Enter the email you sign in with and we'll send you a link to choose a new one."
      />
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <Field label="Email address" htmlFor="email" required>
          <Input id="email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email} required />
        </Field>
        <SubmitButton isPending={isPending} pendingLabel="Sending" className="w-full">
          Send reset link
        </SubmitButton>
      </form>
      <AuthFooterLink question="Remembered it?" href="/login" label="Back to sign in" />
    </>
  );
}

export default ForgotPasswordForm;
