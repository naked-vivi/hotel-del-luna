import Image from "next/image";
import { format, parseISO } from "date-fns";
import MoonRating from "@/app/_components/moon-rating";
import { LABEL_CLASS } from "@/app/_lib/constants";
import { countryCodeFrom, flagImageUrl } from "@/app/_lib/helpers";

function ReviewCard({ review }: ReviewCardProps) {
  const code = countryCodeFrom({ countryFlag: review.country_flag, nationality: review.nationality });

  return (
    <li className="flex flex-col gap-5 border border-border bg-card p-6">
      <MoonRating rating={review.rating} />
      <blockquote className="flex-1 text-[15px] leading-relaxed text-foreground">&ldquo;{review.body}&rdquo;</blockquote>
      <div className="flex items-center gap-3 border-t border-border pt-4">
        {code && <Image src={flagImageUrl(code)} alt="" width={20} height={14} className="h-3.5 w-5 object-cover" />}
        <div className="space-y-1">
          <p className="text-sm text-foreground">{review.guest_name}</p>
          <p className={LABEL_CLASS}>{format(parseISO(review.created_at), "MMMM yyyy")}</p>
        </div>
      </div>
    </li>
  );
}

export default ReviewCard;
