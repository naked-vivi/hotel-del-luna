import { cn } from "cn";
import { MinusIcon, PlusIcon } from "@/app/_components/icons/icons";
import { SEARCH_MAX_GUESTS, STEPPER_BUTTON_CLASS } from "@/app/_lib/constants";
import { pluralize } from "@/app/_lib/helpers";

function GuestStepper({ variant, value, onChange }: GuestStepperProps) {
  const isCompact = variant === "header";

  return (
    <div role="group" aria-label="Guests" className={cn("flex items-center", isCompact ? "h-10 gap-1 px-1.5" : "gap-3")}>
      <button
        type="button"
        aria-label="Fewer guests"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={STEPPER_BUTTON_CLASS}
      >
        <MinusIcon className="size-3.5" />
      </button>
      <output
        id={`search-guests-${variant}`}
        aria-live="polite"
        className={cn(
          "pt-0.5 text-center whitespace-nowrap tabular-nums",
          isCompact ? "min-w-18 text-[10px] font-semibold tracking-[0.2em] uppercase" : "min-w-20 text-[15px]"
        )}
      >
        {pluralize(value, "guest")}
      </output>
      <button
        type="button"
        aria-label="More guests"
        disabled={value >= SEARCH_MAX_GUESTS}
        onClick={() => onChange(value + 1)}
        className={STEPPER_BUTTON_CLASS}
      >
        <PlusIcon className="size-3.5" />
      </button>
    </div>
  );
}

export default GuestStepper;
