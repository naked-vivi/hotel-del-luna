import { LABEL_CLASS } from "@/app/_lib/constants";

function ReservationFact({ label, children }: ReservationFactProps) {
  return (
    <div className="space-y-1.5">
      <dt className={LABEL_CLASS}>{label}</dt>
      <dd className="text-lg font-light text-foreground tabular-nums">{children}</dd>
    </div>
  );
}

export default ReservationFact;
