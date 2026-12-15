"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import AuthFooterLink from "@/app/_components/auth/auth-footer-link";
import AuthHeader from "@/app/_components/auth/auth-header";
import LoadingDots from "@/app/_components/loading-dots";
import { Button } from "@/app/_components/ui/button";
import { requestPasswordResetAction } from "@/app/_lib/actions";
import { RESET_SEND_ERROR_TITLE } from "@/app/_lib/constants";

function ResetLinkSent({ email, onRestart }: ResetLinkSentProps) {
  const [isPending, startTransition] = useTransition();

  function handleResend() {
    startTransition(async () => {
      const formData = new FormData();
      formData.set("email", email);
      const result = await requestPasswordResetAction({}, formData);
      if (result.error) toast.error(RESET_SEND_ERROR_TITLE, { description: result.error });
      else toast.success("Reset link sent again", { description: `Use the newest email sent to ${email}.` });
    });
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <AuthHeader
        eyebrow="Guest area"
        title="Check your email"
        description={`If ${email} has an account here, a link to choose a new password is on its way. It can be used once. Check your spam folder if it hasn't arrived in a few minutes.`}
      />
      <div className="flex flex-col gap-3">
        <Button type="button" variant="outline" size="lg" className="w-full" disabled={isPending} aria-busy={isPending} onClick={handleResend}>
          {isPending ? <LoadingDots label="Sending" /> : "Send the link again"}
        </Button>
        <Button type="button" variant="ghost" size="lg" className="w-full" disabled={isPending} onClick={onRestart}>
          Use a different email
        </Button>
      </div>
      <AuthFooterLink question="Remembered it?" href="/login" label="Back to sign in" />
    </div>
  );
}

export default ResetLinkSent;
