import { cn } from "cn";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function StatCard({ stat, className }: StatCardProps) {
  return (
    <div className={cn("flex flex-col justify-between gap-12 border border-border bg-card p-6 sm:p-8", className)}>
      <p className={EYEBROW_CLASS}>{stat.label}</p>
      <div className="space-y-4 text-right">
        <p className="text-6xl leading-none font-extralight text-foreground tabular-nums sm:text-7xl">{stat.value}</p>
        <div aria-hidden="true" className="h-px bg-border" />
        <p className="text-sm text-muted-foreground">{stat.note}</p>
      </div>
    </div>
  );
}

export default StatCard;
