import Link from "next/link";
import { cn } from "cn";
import TimelineMarker from "@/app/_components/account/timeline-marker";
import { ArrowRightIcon } from "@/app/_components/icons/icons";
import { LABEL_CLASS } from "@/app/_lib/constants";

function StayTimeline({ steps }: StayTimelineProps) {
  return (
    <ol>
      {steps.map((step, index) => (
        <li key={step.title} className="relative grid grid-cols-[1.5rem_1fr] gap-5 pb-8 last:pb-0">
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={cn("absolute top-6 bottom-0 left-2.75 w-px", step.state === "done" ? "bg-gold/50" : "bg-border")}
            />
          )}
          <TimelineMarker state={step.state} />
          <div className="space-y-1 pt-0.5">
            <p className={cn("text-[15px]", step.state === "upcoming" ? "text-muted-foreground" : "text-foreground")}>
              {step.title}
              <span className="sr-only">, {step.state === "done" ? "done" : step.state === "current" ? "next" : "later"}</span>
            </p>
            <p className="text-sm text-muted-foreground">{step.detail}</p>
            {step.action && (
              <Link
                href={step.action.href}
                className={cn(LABEL_CLASS, "inline-flex items-center gap-2 pt-2 text-gold transition-colors hover:text-foreground")}
              >
                <span className="pt-0.5">{step.action.name}</span>
                <ArrowRightIcon className="size-3.5" />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default StayTimeline;
