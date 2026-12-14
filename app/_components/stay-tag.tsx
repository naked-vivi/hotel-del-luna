import { isPast } from "date-fns";
import { cn } from "cn";
import { TAG_CLASS } from "@/app/_lib/constants";

function StayTag({ startDate }: StayTagProps) {
  const past = isPast(new Date(startDate));

  return (
    <span
      className={cn(
        TAG_CLASS,
        past ? "bg-status-neutral-bg text-status-neutral" : "bg-status-success-bg text-status-success"
      )}
    >
      {past ? "Past" : "Upcoming"}
    </span>
  );
}

export default StayTag;
