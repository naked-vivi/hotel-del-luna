import Image from "next/image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import CabinKey from "@/app/_components/cabin-key";
import CabinNumber from "@/app/_components/cabin-number";
import ReservationFact from "@/app/_components/account/reservation-fact";
import { DownloadIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { EYEBROW_CLASS, LABEL_CLASS } from "@/app/_lib/constants";
import { formatCurrency, formatStayDates, nextStepsFor } from "@/app/_lib/helpers";

function ConfirmedStay({ reservation, settings }: ConfirmedStayProps) {
  const { id, cabins, startDate, endDate, numNights, numGuests, hasBreakfast, totalPrice } = reservation;

  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <header className="flex flex-col items-center gap-6 text-center animate-in fade-in duration-700">
        <CabinKey className="w-full max-w-60" />
        <p className={EYEBROW_CLASS}>Reservation {id}</p>
        <h1 className="text-4xl leading-[1.05] font-extralight text-foreground sm:text-6xl">Your cabin is held</h1>
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
          Cabin {cabins.name} is yours from {format(parseISO(startDate.slice(0, 10)), "EEEE d MMMM")}. There is nothing to
          pay now. You settle at the front desk when you arrive.
        </p>
      </header>

      <article className="@container border border-border bg-card">
        <div className="grid @2xl:grid-cols-[16rem_1fr]">
          <div className="relative aspect-video @2xl:aspect-auto @2xl:min-h-52">
            <Image fill preload src={cabins.image} alt={`Cabin ${cabins.name}`} sizes="(min-width: 768px) 256px, 100vw" className="object-cover" />
          </div>
          <div className="space-y-6 p-6 sm:p-8">
            <div className="space-y-2">
              <p className={LABEL_CLASS}>Cabin</p>
              <h2 className="text-4xl leading-none text-foreground">
                <CabinNumber name={cabins.name} />
              </h2>
              <p className="text-sm text-muted-foreground">{formatStayDates(startDate, endDate)}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 @xl:grid-cols-4">
              <ReservationFact label="Nights">{numNights}</ReservationFact>
              <ReservationFact label="Guests">{numGuests}</ReservationFact>
              <ReservationFact label="Breakfast">{hasBreakfast ? "Included" : "Not added"}</ReservationFact>
              <ReservationFact label="Total">{formatCurrency(totalPrice)}</ReservationFact>
            </dl>
          </div>
        </div>
      </article>

      <section aria-label="What happens next" className="space-y-6">
        <p className={EYEBROW_CLASS}>What happens next</p>
        <ol className="grid gap-px border border-border bg-border sm:grid-cols-3">
          {nextStepsFor(reservation, settings).map(({ title, description, icon: Icon }) => (
            <li key={title} className="space-y-3 bg-card p-6 [--icon-accent:var(--gold)]">
              <Icon className="size-6 text-foreground" />
              <p className="pt-1 text-[15px] text-foreground">{title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button asChild size="lg">
          <Link href={`/account/reservations/${id}`}>View your stay</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={`/account/reservations/${id}/calendar`} download>
            <DownloadIcon />
            Add to calendar
          </a>
        </Button>
      </div>
    </div>
  );
}

export default ConfirmedStay;
