import { LABEL_CLASS } from "@/app/_lib/constants";
import { formatCurrency, pluralize } from "@/app/_lib/helpers";

function PriceSummary({ breakdown, numGuests, hasBreakfast }: PriceSummaryProps) {
  const { nights, nightlyPrice, cabinPrice, extrasPrice, totalPrice } = breakdown;

  return (
    <dl className="space-y-3 text-sm">
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-muted-foreground">
          {formatCurrency(nightlyPrice)} &times; {pluralize(nights, "night")}
        </dt>
        <dd className="text-foreground tabular-nums">{formatCurrency(cabinPrice)}</dd>
      </div>
      {hasBreakfast && (
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted-foreground">Breakfast for {pluralize(numGuests, "guest")}</dt>
          <dd className="text-foreground tabular-nums">{formatCurrency(extrasPrice)}</dd>
        </div>
      )}
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
        <dt className={LABEL_CLASS}>Total</dt>
        <dd className="text-3xl font-extralight text-foreground tabular-nums">{formatCurrency(totalPrice)}</dd>
      </div>
    </dl>
  );
}

export default PriceSummary;
