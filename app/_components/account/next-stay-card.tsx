import Image from "next/image";
import Link from "next/link";
import CabinNumber from "@/app/_components/cabin-number";
import StayTag from "@/app/_components/stay-tag";
import { Button } from "@/app/_components/ui/button";
import { EYEBROW_CLASS, LABEL_CLASS } from "@/app/_lib/constants";
import {
  canChangeReservation,
  checkInWindow,
  daysUntilLabel,
  formatCurrency,
  formatStayDates,
  pluralize,
} from "@/app/_lib/helpers";

function NextStayCard({ reservation }: NextStayCardProps) {
  const { id, cabins, startDate, endDate, numNights, numGuests, totalPrice, hasBreakfast } = reservation;
  const showCheckIn = checkInWindow(reservation).isOpen && !reservation.checkedInOnlineAt;

  return (
    <article className="dark relative isolate flex min-h-96 flex-col justify-end overflow-hidden bg-background text-foreground">
      <Image fill src={cabins.image} alt={`Cabin ${cabins.name}`} sizes="(min-width: 1024px) 60vw, 100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-primary-975 via-primary-975/70 to-primary-975/10" />

      <div className="space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <p className={EYEBROW_CLASS}>Your next stay</p>
          <span className="bg-primary-975/80">
            <StayTag booking={reservation} />
          </span>
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-extralight sm:text-5xl">
            <CabinNumber name={cabins.name} />
          </h2>
          <p className="text-[15px] text-foreground/80">{formatStayDates(startDate, endDate)}</p>
        </div>

        <dl className="grid grid-cols-3 gap-4 border-t border-foreground/15 pt-5">
          <div className="space-y-1.5">
            <dt className={LABEL_CLASS}>Arrives</dt>
            <dd className="text-lg font-light text-gold">{daysUntilLabel(startDate)}</dd>
          </div>
          <div className="space-y-1.5">
            <dt className={LABEL_CLASS}>Stay</dt>
            <dd className="text-lg font-light">
              {pluralize(numNights, "night")}, {pluralize(numGuests, "guest")}
            </dd>
          </div>
          <div className="space-y-1.5">
            <dt className={LABEL_CLASS}>Total</dt>
            <dd className="text-lg font-light tabular-nums">
              {formatCurrency(totalPrice)}
              {hasBreakfast && <span className="block text-xs text-muted-foreground">Breakfast included</span>}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          {showCheckIn && (
            <Button asChild>
              <Link href={`/account/reservations/${id}/check-in`}>Check in online</Link>
            </Button>
          )}
          <Button asChild variant={showCheckIn ? "outline" : "default"}>
            <Link href={`/account/reservations/${id}`}>View your stay</Link>
          </Button>
          {canChangeReservation(reservation) && (
            <Button asChild variant="outline">
              <Link href={`/account/reservations/edit/${id}`}>Change this stay</Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default NextStayCard;
