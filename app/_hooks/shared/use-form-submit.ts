"use client";

import { startTransition, type FormEvent } from "react";

export function useFormSubmit(formAction: (formData: FormData) => void) {
  return function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };
}
