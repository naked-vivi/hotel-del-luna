"use client";

import { useEffect } from "react";
import { toast } from "sonner";

function AuthUrlToast({ message, tone }: AuthUrlToastProps) {
  useEffect(() => {
    if (!message) return;
    if (tone === "success") toast.success(message, { id: message });
    else toast.error(message, { id: message });
  }, [message, tone]);

  return null;
}

export default AuthUrlToast;
