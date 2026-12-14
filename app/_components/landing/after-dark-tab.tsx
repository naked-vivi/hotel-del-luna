import { cn } from "cn";
import { AFTER_DARK_INTERVAL_MS } from "@/app/_lib/constants";

function AfterDarkTab({ moment, isActive, onSelect, onFinish }: AfterDarkTabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={onSelect}
      className="group flex flex-col gap-4 text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <span
        className={cn(
          "pl-[0.2em] text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors sm:text-[11px]",
          isActive ? "text-foreground" : "text-foreground/60 group-hover:text-foreground"
        )}
      >
        {moment.title}
      </span>
      <span className="relative block h-0.5 w-full bg-foreground/20">
        {isActive && (
          <span
            onAnimationEnd={onFinish}
            className="absolute inset-y-0 left-0 bg-gold motion-reduce:w-full! motion-reduce:animate-none!"
            style={{ animation: `carousel-progress ${AFTER_DARK_INTERVAL_MS}ms linear forwards` }}
          />
        )}
      </span>
    </button>
  );
}

export default AfterDarkTab;
