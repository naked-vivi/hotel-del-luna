import Image from "next/image";
import { notFound } from "next/navigation";
import CabinNumber from "@/app/_components/cabin-number";
import LetterpressReceipt from "@/app/_components/account/letterpress-receipt";
import ReservationActions from "@/app/_components/account/reservation-actions";
import ReservationFact from "@/app/_components/account/reservation-fact";
import StayReceipt from "@/app/_components/account/stay-receipt";
import StayTimeline from "@/app/_components/account/stay-timeline";
import PageHeader from "@/app/_components/page-header";
import StayTag from "@/app/_components/stay-tag";
import { getGuestProfile, getReservation, getSettings } from "@/app/_lib/data-service";
import { EYEBROW_CLASS } from "@/app/_lib/constants";
import { formatClock, formatStayDates, stayTimelineFrom } from "@/app/_lib/helpers";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Your stay",
};

export default async function Page({ params }: BookingPageProps) {
  const { bookingId } = await params;
  const user = await requireSessionUser(`/account/reservations/${bookingId}`);
  const [reservation, settings, guest] = await Promise.all([
    getReservation(user.accessToken, user.id, Number(bookingId)),
    getSettings(),
    getGuestProfile(user.accessToken, user.id).catch(() => null),
  ]);
  if (!reservation) notFound();

  const { cabins, numNights, numGuests, hasBreakfast, arrivalTime, observations } = reservation;

  return (
    <>
      <PageHeader
        eyebrow={`Reservation ${reservation.id}`}
        title={
          <>
            Your stay in <CabinNumber name={cabins.name} />
          </>
        }
        description={formatStayDates(reservation.startDate, reservation.endDate)}
        actions={
          <>
            <StayTag booking={reservation} />
            <ReservationActions booking={reservation} isDetailPage />
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-6">
          <section aria-label="The stay" className="@container border border-border bg-card">
            <div className="relative aspect-21/9">
              <Image fill preload src={cabins.image} alt={`Cabin ${cabins.name}`} sizes="(min-width: 1280px) 720px, 100vw" className="object-cover" />
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 p-6 sm:p-8 @2xl:grid-cols-4">
              <ReservationFact label="Nights">{numNights}</ReservationFact>
              <ReservationFact label="Guests">{numGuests}</ReservationFact>
              <ReservationFact label="Breakfast">{hasBreakfast ? "Included" : "Not added"}</ReservationFact>
              <ReservationFact label="Arriving">{arrivalTime ? formatClock(arrivalTime) : "Not yet told"}</ReservationFact>
            </dl>
          </section>

          <section aria-label="Step by step" className="space-y-6 border border-border bg-card p-6 sm:p-8">
            <p className={EYEBROW_CLASS}>Step by step</p>
            <StayTimeline steps={stayTimelineFrom(reservation)} />
          </section>

          {observations && (
            <section aria-label="Your note" className="space-y-3 border border-border bg-card p-6 sm:p-8">
              <p className={EYEBROW_CLASS}>Your note to the front desk</p>
              <p className="text-[15px] leading-relaxed whitespace-pre-line text-foreground">{observations}</p>
            </section>
          )}
        </div>

        <StayReceipt reservation={reservation} guestName={user.name} />
      </div>

      <LetterpressReceipt
        reservation={reservation}
        settings={settings}
        guestName={guest?.fullName ?? user.name}
        nationality={guest?.nationality ?? null}
      />
    </>
  );
}
