"use client";

import { useQueryClient } from "@tanstack/react-query";
import { signOut } from "next-auth/react";
import { cn } from "cn";
import ConfirmDialog from "@/app/_components/confirm-dialog";
import { DoorOutIcon } from "@/app/_components/icons/icons";
import { NAV_TEXT_CLASS } from "@/app/_lib/constants";

function SignOutButton({ collapsed = false }: SignOutButtonProps) {
  const queryClient = useQueryClient();

  async function handleSignOut() {
    await signOut({ redirect: false });
    queryClient.clear();
    window.location.replace("/");
  }

  return (
    <ConfirmDialog
      title="Sign out?"
      description="You can sign back in at any time. Your reservations stay just as they are."
      confirmLabel="Sign out"
      cancelLabel="Stay signed in"
      pendingLabel="Signing out"
      onConfirm={handleSignOut}
      trigger={
        <button
          type="button"
          title={collapsed ? "Sign out" : undefined}
          className={cn(
            NAV_TEXT_CLASS,
            "flex h-11 items-center text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring",
            collapsed ? "w-11 justify-center" : "w-full gap-3.5 px-3"
          )}
        >
          <DoorOutIcon className="size-5 shrink-0" />
          <span className={collapsed ? "sr-only" : "pt-0.5"}>Sign out</span>
        </button>
      }
    />
  );
}

export default SignOutButton;
