"use client";

import { useQueryClient } from "@tanstack/react-query";
import { signOut } from "next-auth/react";
import { toast } from "sonner";
import ConfirmDialog from "@/app/_components/confirm-dialog";
import { Button } from "@/app/_components/ui/button";
import { deleteAccountAction } from "@/app/_lib/actions";

function DeleteAccount() {
  const queryClient = useQueryClient();

  async function handleDelete() {
    const result = await deleteAccountAction();
    if (!result.ok) {
      toast.error("Your account is still open", { description: result.error });
      return;
    }
    await signOut({ redirect: false });
    queryClient.clear();
    window.location.replace("/login?closed=1");
  }

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-[44ch] text-sm leading-relaxed text-muted-foreground">
        Your sign-in, saved cabins and details go for good. Past stays stay in the hotel ledger, without your account.
      </p>
      <ConfirmDialog
        title="Close your account?"
        description="This can't be undone. You can always make a new account the next time you stay."
        confirmLabel="Close account"
        cancelLabel="Keep my account"
        pendingLabel="Closing your account"
        tone="destructive"
        onConfirm={handleDelete}
        trigger={
          <Button variant="destructive" className="self-start sm:self-auto">
            Close my account
          </Button>
        }
      />
    </div>
  );
}

export default DeleteAccount;
