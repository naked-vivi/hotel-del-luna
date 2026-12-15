import { LABEL_CLASS } from "@/app/_lib/constants";

function AccountStat({ label, value }: AccountStatProps) {
  return (
    <div className="flex flex-col justify-between gap-6 border border-border bg-card p-6">
      <p className={LABEL_CLASS}>{label}</p>
      <p className="text-right text-5xl leading-none font-extralight text-foreground tabular-nums">{value}</p>
    </div>
  );
}

export default AccountStat;
