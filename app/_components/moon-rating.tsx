import { cn } from "cn";
import { RATING_SCALE } from "@/app/_lib/constants";

function MoonRating({ rating, className }: MoonRatingProps) {
  const filled = Math.round(rating);

  return (
    <span role="img" aria-label={`${rating} out of 5 moons`} className={cn("flex items-center gap-1 text-gold", className)}>
      {RATING_SCALE.map((value) => (
        <svg key={value} viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
          <circle cx="8" cy="8" r="6.25" fill={value <= filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.25" />
        </svg>
      ))}
    </span>
  );
}

export default MoonRating;
