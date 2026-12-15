import { CheckIcon } from "@/app/_components/icons/icons";

function TimelineMarker({ state }: TimelineMarkerProps) {
  if (state === "done") {
    return (
      <span className="relative z-10 flex size-6 items-center justify-center bg-gold text-background">
        <CheckIcon className="size-3.5" />
      </span>
    );
  }

  if (state === "current") {
    return (
      <span className="relative z-10 flex size-6 items-center justify-center border border-gold bg-card">
        <span className="size-2 bg-gold" />
      </span>
    );
  }

  return <span className="relative z-10 block size-6 border border-border bg-card" />;
}

export default TimelineMarker;
