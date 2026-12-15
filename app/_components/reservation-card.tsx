import Image from "next/image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import CabinNumber from "@/app/_components/cabin-number";
import ReservationActions from "@/app/_components/account/reservation-actions";
import ReservationFact from "@/app/_components/account/reservation-fact";
import ReviewPrompt from "@/app/_components/account/review-prompt";
import StayTag from "@/app/_components/stay-tag";
import { LABEL_CLASS } from "@/app/_lib/constants";
import { daysUntilLabel, formatClock, formatCurrency, formatStayDates, stayPhase } from "@/app/_lib/helpers";

function ReservationCard({ booking }: ReservationCardProps) {
  const { id, startDate, endDate, numNights, numGuests, totalPrice, hasBreakfast, isPaid, status, created_at, cabins } =
    booking;
  const isUpcoming = stayPhase(booking) === "upcoming";

  return (
    <li className="@container border border-border bg-card">
      <div className="grid @xl:grid-cols-[14rem_1fr]">
        <div className="relative aspect-video @xl:aspect-auto @xl:min-h-56">
          <Image fill src={cabins.image} alt={`Cabin ${cabins.name}`} sizes="(min-width: 640px) 224px, 100vw" className="object-cover" />
        </div>

        <div className="flex min-w-0 flex-col gap-6 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <StayTag booking={booking} />
                {isUpcoming && <span className="text-xs font-semibold text-gold">{daysUntilLabel(startDate)}</span>}
                {isUpcoming && status === "unconfirmed" && (
                  <span className="text-xs text-muted-foreground">
                    {booking.arrivalTime
                      ? `Checked in online · arriving ${formatClock(booking.arrivalTime)}`
                      : "Awaiting confirmation"}
                  </span>
                )}
              </div>
              <h3 className="text-3xl leading-none text-foreground">
                <Link
                  href={`/account/reservations/${id}`}
                  className="transition-colors hover:text-gold focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <CabinNumber name={cabins.name} />
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground">{formatStayDates(startDate, endDate)}</p>
            </div>
            <ReservationActions booking={booking} />
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 @4xl:grid-cols-4">
            <ReservationFact label="Nights">{numNights}</ReservationFact>
            <ReservationFact label="Guests">{numGuests}</ReservationFact>
            <ReservationFact label="Breakfast">{hasBreakfast ? "Included" : "Not added"}</ReservationFact>
            <ReservationFact label="Total">{formatCurrency(totalPrice)}</ReservationFact>
          </dl>

          <ReviewPrompt booking={booking} />

          <p className={LABEL_CLASS}>
            Booked {format(parseISO(created_at), "d MMM yyyy")} &middot; {isPaid ? "Paid" : "Pay on arrival"}
          </p>
        </div>
      </div>
    </li>
  );
}

export default ReservationCard;
