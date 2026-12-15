"use client";

import { useActionState, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import LoadingDots from "@/app/_components/loading-dots";
import { Button } from "@/app/_components/ui/button";
import { signInWithGoogleAction } from "@/app/_lib/actions";

function GoogleButton({ callbackUrl }: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(signInWithGoogleAction, {});

  useEffect(() => {
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={formAction}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <Button type="submit" variant="outline" size="lg" className="w-full" disabled={isPending} aria-busy={isPending}>
        {isPending ? (
          <LoadingDots label="Opening Google" />
        ) : (
          <>
            <FcGoogle aria-hidden="true" className="size-5" />
            <span className="-mr-[0.2em] pt-0.5">Continue with Google</span>
          </>
        )}
      </Button>
    </form>
  );
}

export default GoogleButton;
