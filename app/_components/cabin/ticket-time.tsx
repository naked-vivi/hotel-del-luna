import { cn } from "cn";
import { LABEL_CLASS } from "@/app/_lib/constants";

function TicketTime({ label, time, note, align = "start" }: TicketTimeProps) {
  return (
    <div className={cn("space-y-2", align === "end" && "text-right")}>
      <p className={LABEL_CLASS}>{label}</p>
      <p className="text-5xl leading-none font-extralight text-foreground tabular-nums @3xl:text-6xl">{time}</p>
      <p className="text-sm text-muted-foreground">{note}</p>
    </div>
  );
}

export default TicketTime;
