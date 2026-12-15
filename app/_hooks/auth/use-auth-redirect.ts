"use client";

import { useEffect, useEffectEvent } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export function useAuthRedirect(redirectTo?: string) {
  const router = useRouter();
  const { update } = useSession();

  const finish = useEffectEvent(async (target: string) => {
    await update();
    router.replace(target);
    router.refresh();
  });

  useEffect(() => {
    if (redirectTo) finish(redirectTo);
  }, [redirectTo]);
}
