import { format, parseISO } from "date-fns";
import PrintButton from "@/app/_components/account/print-button";
import ReceiptLine from "@/app/_components/account/receipt-line";
import Logo from "@/app/_components/logo";
import { LABEL_CLASS } from "@/app/_lib/constants";
import { formatCurrency, formatStayDates, pluralize } from "@/app/_lib/helpers";

function StayReceipt({ reservation, guestName }: StayReceiptProps) {
  const { id, cabins, created_at, startDate, endDate, numNights, numGuests, cabinPrice, extrasPrice, totalPrice, isPaid } =
    reservation;
  const facts = [
    { label: "Reservation", value: `No. ${id}` },
    { label: "Booked", value: format(parseISO(created_at), "d MMM yyyy") },
    { label: "Guest", value: guestName },
    { label: "Stay", value: formatStayDates(startDate, endDate) },
  ];

  return (
    <aside aria-label="Receipt" className="h-fit space-y-6 border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <Logo size="sm" />
        <p className={LABEL_CLASS}>Receipt</p>
      </div>

      <dl className="space-y-3 border-t border-border pt-5 text-sm">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="space-y-4 border-t border-border pt-5">
        <ReceiptLine
          label={`Cabin ${cabins.name}`}
          detail={`${formatCurrency(cabinPrice / Math.max(numNights, 1))} × ${pluralize(numNights, "night")}`}
          amount={cabinPrice}
        />
        {extrasPrice > 0 && (
          <ReceiptLine
            label="Breakfast"
            detail={`${pluralize(numGuests, "guest")} × ${pluralize(numNights, "morning")}`}
            amount={extrasPrice}
          />
        )}
      </div>

      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-5">
        <p className={LABEL_CLASS}>Total</p>
        <p className="text-3xl font-extralight text-foreground tabular-nums">{formatCurrency(totalPrice)}</p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {isPaid ? "Paid in full. Thank you." : "Nothing to pay yet. You settle at the front desk when you arrive."}
      </p>

      <PrintButton />
    </aside>
  );
}

export default StayReceipt;
