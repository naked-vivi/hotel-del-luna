import { formatCurrency } from "@/app/_lib/helpers";

function ReceiptLine({ label, detail, amount }: ReceiptLineProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <div className="space-y-0.5">
        <p className="text-foreground">{label}</p>
        {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
      </div>
      <p className="text-foreground tabular-nums">{formatCurrency(amount)}</p>
    </div>
  );
}

export default ReceiptLine;
