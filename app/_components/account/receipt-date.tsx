import { cn } from "cn";
import { RECEIPT_LABEL_CLASS } from "@/app/_lib/constants";

function ReceiptDate({ label, date, note, align }: ReceiptDateProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", align === "end" ? "text-right" : "text-left")}>
      <p className={RECEIPT_LABEL_CLASS}>{label}</p>
      <p className="text-[22px] font-extralight">{date}</p>
      <p className="text-[13px] text-primary-600">{note}</p>
    </div>
  );
}

export default ReceiptDate;
