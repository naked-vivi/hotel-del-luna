"use client";

import Link from "next/link";
import AuthFooterLink from "@/app/_components/auth/auth-footer-link";
import AuthHeader from "@/app/_components/auth/auth-header";
import ResetPasswordFields from "@/app/_components/auth/reset-password-fields";
import LoadingDots from "@/app/_components/loading-dots";
import { Button } from "@/app/_components/ui/button";
import { useLocationHash } from "@/app/_hooks/shared/use-location-hash";
import { recoveryLinkFrom } from "@/app/_lib/helpers";
import { PASSWORD_RESET_ERRORS } from "@/app/_lib/constants";

function ResetPasswordForm() {
  const hash = useLocationHash();

  if (hash === null) {
    return (
      <div className="flex justify-center py-20 text-gold">
        <LoadingDots label="Opening your link" />
      </div>
    );
  }

  const link = recoveryLinkFrom(hash);

  if (!link || "error" in link) {
    return (
      <>
        <AuthHeader eyebrow="Guest area" title="This link has expired" description={PASSWORD_RESET_ERRORS.expired} />
        <Button asChild size="lg" className="w-full">
          <Link href="/forgot-password">Send a new link</Link>
        </Button>
        <AuthFooterLink question="Remembered it?" href="/login" label="Back to sign in" />
      </>
    );
  }

  return (
    <>
      <AuthHeader
        eyebrow="Guest area"
        title="Choose a new password"
        description={`${link.email ? `For ${link.email}. ` : ""}You'll be signed in as soon as it's saved.`}
      />
      <ResetPasswordFields link={link} />
      <AuthFooterLink question="Remembered it?" href="/login" label="Back to sign in" />
    </>
  );
}

export default ResetPasswordForm;
