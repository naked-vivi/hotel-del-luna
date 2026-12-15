import { cn } from "cn";
import { STATUS_TAG_CLASSES, STATUS_TAG_LABELS, TAG_CLASS } from "@/app/_lib/constants";
import { stayPhase } from "@/app/_lib/helpers";

function StayTag({ booking }: StayTagProps) {
  const phase = stayPhase(booking);
  return <span className={cn(TAG_CLASS, STATUS_TAG_CLASSES[phase])}>{STATUS_TAG_LABELS[phase]}</span>;
}

export default StayTag;
