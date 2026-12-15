import { cn } from "cn";
import { LABEL_CLASS } from "@/app/_lib/constants";

function CabinFacts({ facts, className }: CabinFactsProps) {
  return (
    <dl className={cn("grid grid-cols-3 border-t border-border bg-background [--icon-accent:var(--gold)]", className)}>
      {facts.map(({ label, value, unit, icon: Icon }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-3 px-3 py-6 text-center not-first:border-l not-first:border-border @2xl:gap-3.5 @2xl:py-8"
        >
          <dt className={cn(LABEL_CLASS, "order-last")}>{label}</dt>
          <dd className="flex flex-col items-center gap-3 text-base font-light text-foreground tabular-nums @2xl:gap-3.5 @2xl:text-2xl">
            <Icon className="size-6 shrink-0 text-foreground/70 @2xl:size-7" />
            <span>
              {value}
              {unit && <span className="ml-1.5 text-xs font-normal text-muted-foreground @2xl:text-sm">{unit}</span>}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default CabinFacts;
