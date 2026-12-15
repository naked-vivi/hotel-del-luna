"use client";

import { useState } from "react";
import ForgotPasswordForm from "@/app/_components/auth/forgot-password-form";

function ForgotPasswordPanel() {
  const [attempt, setAttempt] = useState(0);
  return <ForgotPasswordForm key={attempt} onRestart={() => setAttempt((count) => count + 1)} />;
}

export default ForgotPasswordPanel;
