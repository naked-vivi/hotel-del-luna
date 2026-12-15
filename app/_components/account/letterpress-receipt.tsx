import { format, parseISO } from "date-fns";
import HotelSeal from "@/app/_components/account/hotel-seal";
import ReceiptDate from "@/app/_components/account/receipt-date";
import HalfMoon from "@/app/_components/half-moon";
import Logo from "@/app/_components/logo";
import { RECEIPT_CELL_CLASS, RECEIPT_LABEL_CLASS } from "@/app/_lib/constants";
import { formatClock, formatCurrency, pluralize, receiptEntriesFrom } from "@/app/_lib/helpers";

function LetterpressReceipt({ reservation, settings, guestName, nationality }: LetterpressReceiptProps) {
  const { id, cabins, startDate, endDate, numNights, numGuests, totalPrice, isPaid } = reservation;
  const guest = nationality ? `${guestName}, ${nationality}` : guestName;

  return (
    <article
      data-print-area
      aria-label="Printable receipt"
      className="relative hidden h-[297mm] w-[210mm] overflow-hidden bg-accent-50 font-sans text-primary-900 [print-color-adjust:exact] print:block"
    >
      <div aria-hidden="true" className="absolute inset-6 border border-accent-600" />
      <div aria-hidden="true" className="absolute inset-7.5 border border-accent-200" />

      <div className="relative flex flex-col items-center px-21 pt-18">
        <Logo size="lg" tone="paper" />
        <p className="mt-8 pl-[0.5em] text-[13px] font-semibold uppercase tracking-[0.5em] text-accent-700">Receipt</p>
        <p className="mt-2.5 text-[13px] text-primary-600">
          Reservation N° {id} · Issued {format(new Date(), "d MMMM yyyy")}
        </p>

        <div className="mt-10 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-6">
          <ReceiptDate
            label="Arrival"
            date={format(parseISO(startDate.slice(0, 10)), "EEE d MMM")}
            note={`From ${formatClock(settings.checkInTime)}`}
            align="end"
          />
          <div className="flex flex-col items-center gap-2 border-x border-accent-200 px-7">
            <p className={RECEIPT_LABEL_CLASS}>Cabin</p>
            <p className="whitespace-nowrap">
              <span className="mr-1.5 align-top text-[15px] font-semibold tracking-[0.08em]">N°</span>
              <span className="text-[68px] leading-none font-extralight">{cabins.name}</span>
            </p>
          </div>
          <ReceiptDate
            label="Departure"
            date={format(parseISO(endDate.slice(0, 10)), "EEE d MMM")}
            note={`By ${formatClock(settings.checkOutTime)}`}
            align="start"
          />
        </div>

        <p className="mt-5 text-sm text-primary-600">
          {pluralize(numNights, "night")} · {pluralize(numGuests, "guest")} · {guest}
        </p>

        <table className="mt-9 w-full border-collapse">
          <thead>
            <tr>
              <th scope="col" className={`w-32 border-b border-primary-900 pb-2.5 text-left ${RECEIPT_LABEL_CLASS}`}>Date</th>
              <th scope="col" className={`border-b border-primary-900 pb-2.5 text-left ${RECEIPT_LABEL_CLASS}`}>Description</th>
              <th scope="col" className={`border-b border-primary-900 pb-2.5 text-right ${RECEIPT_LABEL_CLASS}`}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {receiptEntriesFrom(reservation).map((entry) => (
              <tr key={`${entry.date}-${entry.description}`}>
                <td className={`${RECEIPT_CELL_CLASS} text-[14px] text-primary-600`}>{entry.date}</td>
                <td className={RECEIPT_CELL_CLASS}>{entry.description}</td>
                <td className={`${RECEIPT_CELL_CLASS} text-right tabular-nums`}>{formatCurrency(entry.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-7 flex flex-col items-center gap-2.5">
          <p className={RECEIPT_LABEL_CLASS}>Total</p>
          <p className="text-[58px] leading-none font-extralight tabular-nums">{formatCurrency(totalPrice)}</p>
        </div>

        <div className="mt-9 grid w-full grid-cols-[auto_1fr] items-center gap-9">
          <HotelSeal className="size-31" />
          <div className="flex flex-col gap-3">
            <div className="h-8.5 border-b border-primary-900" />
            <div className="flex justify-between gap-4">
              <p className={RECEIPT_LABEL_CLASS}>Night manager</p>
              <p className="text-[13px] text-primary-600">
                {isPaid ? "Paid in full. Thank you." : "Settle at the front desk on arrival"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="absolute inset-x-21 bottom-15 flex items-center justify-center gap-2.5 text-[13px] text-primary-600">
        <HalfMoon className="size-3 text-accent-600" />
        <span className="pt-0.5">Thank you for staying the night.</span>
      </p>
    </article>
  );
}

export default LetterpressReceipt;
