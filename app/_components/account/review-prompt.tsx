"use client";

import { useState } from "react";
import ReviewDialog from "@/app/_components/account/review-dialog";
import HalfMoon from "@/app/_components/half-moon";
import MoonRating from "@/app/_components/moon-rating";
import { Button } from "@/app/_components/ui/button";
import { LABEL_CLASS, REVIEW_STATUS_LABELS } from "@/app/_lib/constants";
import { canReview } from "@/app/_lib/helpers";

function ReviewPrompt({ booking }: ReviewPromptProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { review } = booking;

  if (review) {
    return (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={LABEL_CLASS}>Your review</span>
        <MoonRating rating={review.rating} />
        <span className="text-xs text-muted-foreground">{REVIEW_STATUS_LABELS[review.status]}</span>
        {review.status === "pending" && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="text-xs text-gold underline-offset-4 hover:underline focus-visible:outline-1 focus-visible:outline-ring"
          >
            Edit
          </button>
        )}
        <ReviewDialog booking={booking} open={isOpen} onOpenChange={setIsOpen} />
      </div>
    );
  }

  if (!canReview(booking)) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border border-gold/40 bg-gold/5 px-4 py-3">
      <p className="text-sm text-foreground">
        How was your stay? <span className="text-muted-foreground">A few words help the next guests.</span>
      </p>
      <Button type="button" variant="outline" size="sm" onClick={() => setIsOpen(true)}>
        <HalfMoon className="size-3.5 text-gold" />
        Rate this stay
      </Button>
      <ReviewDialog booking={booking} open={isOpen} onOpenChange={setIsOpen} />
    </div>
  );
}

export default ReviewPrompt;
