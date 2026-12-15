"use client";

import { useState, type FormEvent } from "react";
import CabinNumber from "@/app/_components/cabin-number";
import MoonRatingInput from "@/app/_components/account/moon-rating-input";
import Field from "@/app/_components/field";
import SubmitButton from "@/app/_components/submit-button";
import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/app/_components/ui/dialog";
import { useSubmitReview } from "@/app/_hooks/reservations/use-submit-review";
import { REVIEW_BODY_MAX, TEXTAREA_CLASS } from "@/app/_lib/constants";
import { formatStayDates } from "@/app/_lib/helpers";

function ReviewDialog({ booking, open, onOpenChange }: ReviewDialogProps) {
  const [rating, setRating] = useState(booking.review?.rating ?? 0);
  const [body, setBody] = useState(booking.review?.body ?? "");
  const submitReview = useSubmitReview();
  const isReady = rating > 0 && body.trim().length >= 10;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isReady) return;
    submitReview.mutate({ bookingId: booking.id, rating, body }, { onSuccess: () => onOpenChange(false) });
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !submitReview.isPending && onOpenChange(next)}>
      <DialogContent>
        <div className="space-y-3">
          <DialogTitle>
            How was <CabinNumber name={booking.cabins.name} />?
          </DialogTitle>
          <DialogDescription>
            {formatStayDates(booking.startDate, booking.endDate)}. The front desk reads every note before it goes on the
            website.
          </DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <MoonRatingInput value={rating} onChange={setRating} />

          <Field label="Your note" htmlFor={`review-${booking.id}`} required>
            <textarea
              id={`review-${booking.id}`}
              value={body}
              onChange={(event) => setBody(event.target.value)}
              maxLength={REVIEW_BODY_MAX}
              placeholder="The fire, the lake at night, the tea by the window..."
              className={TEXTAREA_CLASS}
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">
              {body.length} / {REVIEW_BODY_MAX}
            </p>
          </Field>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild>
              <Button type="button" variant="outline" size="lg" disabled={submitReview.isPending}>
                Not now
              </Button>
            </DialogClose>
            <SubmitButton isPending={submitReview.isPending} disabled={!isReady} pendingLabel="Sending your review">
              Send review
            </SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ReviewDialog;
