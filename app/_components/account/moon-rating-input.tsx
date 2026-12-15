"use client";

import { useState } from "react";
import { cn } from "cn";
import { RATING_LABELS, RATING_SCALE } from "@/app/_lib/constants";

function MoonRatingInput({ value, onChange }: MoonRatingInputProps) {
  const [preview, setPreview] = useState(0);
  const shown = preview || value;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div role="radiogroup" aria-label="Your rating" className="flex items-center gap-1" onMouseLeave={() => setPreview(0)}>
        {RATING_SCALE.map((rating) => (
          <button
            key={rating}
            type="button"
            role="radio"
            aria-checked={value === rating}
            aria-label={`${rating} of 5, ${RATING_LABELS[rating]}`}
            onMouseEnter={() => setPreview(rating)}
            onClick={() => onChange(rating)}
            className="p-1 text-gold transition-transform focus-visible:outline-1 focus-visible:outline-ring"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-8">
              <circle cx="8" cy="8" r="6.5" fill={rating <= shown ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1" />
            </svg>
          </button>
        ))}
      </div>
      <span className={cn("pt-0.5 text-sm", shown ? "text-foreground" : "text-muted-foreground")}>
        {shown ? RATING_LABELS[shown] : "Choose your moons"}
      </span>
    </div>
  );
}

export default MoonRatingInput;
