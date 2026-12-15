import { cn } from "cn";
import { pluralize } from "@/app/_lib/helpers";

function NightsDivider({ nights, className }: NightsDividerProps) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-3 px-4 text-gold", className)}>
      <span className="h-px flex-1 bg-border" />
      <span className="pt-0.5 text-[11px] font-semibold tracking-[0.24em] whitespace-nowrap uppercase">
        {nights ? pluralize(nights, "night") : "Your nights"}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export default NightsDivider;
