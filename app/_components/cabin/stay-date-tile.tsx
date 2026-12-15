import { format } from "date-fns";
import { cn } from "cn";
import RequiredMark from "@/app/_components/required-mark";
import { LABEL_CLASS } from "@/app/_lib/constants";

function StayDateTile({ label, date, hint, isActive }: StayDateTileProps) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "space-y-1.5 border px-4 py-4 transition-colors @3xl:px-6 @3xl:py-5",
        isActive ? "border-gold bg-gold/10" : "border-border bg-card"
      )}
    >
      <p className={cn(LABEL_CLASS, isActive && "text-gold")}>
        {label}
        <RequiredMark />
      </p>
      <p className={cn("text-2xl font-extralight whitespace-nowrap @3xl:text-3xl", date ? "text-foreground" : "text-muted-foreground")}>
        {date ? format(date, "EEE d MMM") : "Add a date"}
      </p>
      <p className="text-xs text-muted-foreground">{date ? `${format(date, "yyyy")} · ${hint}` : hint}</p>
    </div>
  );
}

export default StayDateTile;
