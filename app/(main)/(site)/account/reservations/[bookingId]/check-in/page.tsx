import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import CabinNumber from "@/app/_components/cabin-number";
import CheckInForm from "@/app/_components/account/check-in-form";
import HouseRules from "@/app/_components/cabin/house-rules";
import EmptyState from "@/app/_components/empty-state";
import PageHeader from "@/app/_components/page-header";
import { Button } from "@/app/_components/ui/button";
import { getGuestProfile, getReservation, getSettings } from "@/app/_lib/data-service";
import { EYEBROW_CLASS } from "@/app/_lib/constants";
import { checkInWindow, formatStayDates } from "@/app/_lib/helpers";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Online check-in",
};

export default async function Page({ params }: BookingPageProps) {
  const { bookingId } = await params;
  const user = await requireSessionUser(`/account/reservations/${bookingId}/check-in`);
  const [reservation, guest, settings] = await Promise.all([
    getReservation(user.accessToken, user.id, Number(bookingId)),
    getGuestProfile(user.accessToken, user.id),
    getSettings(),
  ]);
  if (!reservation) notFound();

  const window = checkInWindow(reservation);

  return (
    <>
      <PageHeader
        eyebrow="Online check-in"
        title={
          <>
            Arriving at <CabinNumber name={reservation.cabins.name} />
          </>
        }
        description={`${formatStayDates(reservation.startDate, reservation.endDate)}. Tell us when you will arrive, and your key will be waiting at the front desk.`}
      />

      {window.isOpen ? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <CheckInForm reservation={reservation} guest={guest} settings={settings} />
          <aside aria-label="House rules" className="h-fit border border-border bg-card p-6 sm:p-8">
            <p className={EYEBROW_CLASS}>House rules</p>
            <div className="mt-4">
              <HouseRules settings={settings} />
            </div>
          </aside>
        </div>
      ) : (
        <EmptyState
          title={window.isWaiting ? "Online check-in isn't open yet" : "Online check-in has closed for this stay"}
          action={
            <Button asChild variant="outline">
              <Link href={`/account/reservations/${reservation.id}`}>Back to your stay</Link>
            </Button>
          }
        >
          {window.isWaiting
            ? `It opens on ${format(window.opensOn, "EEEE d MMMM")}, a week before you arrive.`
            : "The front desk will see to everything when you arrive, at any hour."}
        </EmptyState>
      )}
    </>
  );
}
