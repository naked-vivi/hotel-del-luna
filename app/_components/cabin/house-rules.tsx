import { LABEL_CLASS } from "@/app/_lib/constants";
import { houseRulesFrom } from "@/app/_lib/helpers";

function HouseRules({ settings }: HouseRulesProps) {
  return (
    <dl>
      {houseRulesFrom(settings).map(({ label, value }) => (
        <div key={label} className="flex items-baseline justify-between gap-6 border-b border-border py-4 last:border-b-0">
          <dt className={LABEL_CLASS}>{label}</dt>
          <dd className="text-right text-[15px] text-foreground tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default HouseRules;
