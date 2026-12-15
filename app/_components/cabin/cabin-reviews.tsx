import MoonRating from "@/app/_components/moon-rating";
import ReviewCard from "@/app/_components/cabin/review-card";
import { getPublishedReviews } from "@/app/_lib/data-service";
import { CABIN_REVIEWS_LIMIT, CABIN_REVIEWS_SHOWN, EYEBROW_CLASS } from "@/app/_lib/constants";
import { averageRating, pluralize } from "@/app/_lib/helpers";

async function CabinReviews({ cabinId }: CabinReviewsProps) {
  const reviews = await getPublishedReviews(cabinId, CABIN_REVIEWS_LIMIT);
  if (!reviews.length) return null;

  const average = averageRating(reviews);

  return (
    <section aria-labelledby="cabin-reviews" className="space-y-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className={EYEBROW_CLASS}>Guest book</p>
          <h2 id="cabin-reviews" className="text-4xl leading-tight font-extralight text-foreground sm:text-5xl">
            What guests said
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-5xl leading-none font-extralight text-foreground tabular-nums">{average.toFixed(1)}</span>
          <div className="space-y-1.5">
            <MoonRating rating={average} />
            <p className="text-xs text-muted-foreground">From {pluralize(reviews.length, "stay")}</p>
          </div>
        </div>
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.slice(0, CABIN_REVIEWS_SHOWN).map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
    </section>
  );
}

export default CabinReviews;
