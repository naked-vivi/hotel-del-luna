"use client";

import { useState } from "react";
import SignupForm from "@/app/_components/auth/signup-form";

function SignupPanel({ callbackUrl }: AuthFormProps) {
  const [attempt, setAttempt] = useState(0);
  return <SignupForm key={attempt} callbackUrl={callbackUrl} onRestart={() => setAttempt((count) => count + 1)} />;
}

export default SignupPanel;
