import { LABEL_CLASS } from "@/app/_lib/constants";

function CabinFact({ label, children }: CabinFactProps) {
  return (
    <div className="space-y-2 p-6">
      <dt className={LABEL_CLASS}>{label}</dt>
      <dd className="text-[15px] text-foreground">{children}</dd>
    </div>
  );
}

export default CabinFact;
