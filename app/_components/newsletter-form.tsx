"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { LABEL_CLASS } from "@/app/_lib/constants";

function NewsletterForm() {
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSent(true);
  }

  return (
    <div className="space-y-5">
      <p className={LABEL_CLASS}>Letters from the front desk</p>
      <p className="text-sm leading-relaxed text-muted-foreground">A short note when the moon is full. Nothing more.</p>
      {isSent ? (
        <p role="status" className="text-sm text-gold">
          Thank you. We will write when the moon is full.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <Input id="newsletter-email" name="email" type="email" required placeholder="you@example.com" className="border-r-0" />
          <Button type="submit">Subscribe</Button>
        </form>
      )}
    </div>
  );
}

export default NewsletterForm;
