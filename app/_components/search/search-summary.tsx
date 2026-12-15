import Link from "next/link";
import { LABEL_CLASS } from "@/app/_lib/constants";
import { formatSearchRange, nightsBetween, pluralize, searchRangeFrom } from "@/app/_lib/helpers";

function SearchSummary({ search, count }: SearchSummaryProps) {
  const range = searchRangeFrom(search);
  const hasDates = Boolean(range.from && range.to);
  const details = [
    hasDates ? formatSearchRange(range) : null,
    hasDates && range.from && range.to ? pluralize(nightsBetween(range.from, range.to), "night") : null,
    search.guests ? `for ${pluralize(search.guests, "guest")}` : null,
  ].filter(Boolean);

  return (
    <div className="space-y-2">
      <p className={LABEL_CLASS}>{hasDates ? "Free for your dates" : "Showing"}</p>
      <p className="text-3xl font-extralight text-foreground">{pluralize(count, "cabin")}</p>
      {details.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span className="pt-0.5">{details.join(" · ")}</span>
          <Link
            href="/cabins"
            scroll={false}
            className="pt-0.5 text-foreground underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            Clear search
          </Link>
        </p>
      )}
    </div>
  );
}

export default SearchSummary;
