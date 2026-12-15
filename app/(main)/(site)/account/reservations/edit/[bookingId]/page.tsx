import Link from "next/link";
import { notFound } from "next/navigation";
import CabinNumber from "@/app/_components/cabin-number";
import EditReservationForm from "@/app/_components/account/edit-reservation-form";
import EmptyState from "@/app/_components/empty-state";
import PageHeader from "@/app/_components/page-header";
import { Button } from "@/app/_components/ui/button";
import { getReservation, getSettings } from "@/app/_lib/data-service";
import { canChangeReservation, formatStayDates } from "@/app/_lib/helpers";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Change reservation",
};

export default async function Page({ params }: EditReservationPageProps) {
  const { bookingId } = await params;
  const user = await requireSessionUser(`/account/reservations/edit/${bookingId}`);
  const [reservation, settings] = await Promise.all([
    getReservation(user.accessToken, user.id, Number(bookingId)),
    getSettings(),
  ]);
  if (!reservation) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`Reservation ${reservation.id}`}
        title={
          <>
            Your stay in <CabinNumber name={reservation.cabins.name} />
          </>
        }
        description={formatStayDates(reservation.startDate, reservation.endDate)}
      />

      {canChangeReservation(reservation) ? (
        <EditReservationForm reservation={reservation} settings={settings} />
      ) : (
        <EmptyState
          title="This stay can't be changed online"
          action={
            <Button asChild variant="outline">
              <Link href="/account/reservations">Back to reservations</Link>
            </Button>
          }
        >
          It has started, been confirmed or already passed. The front desk is awake all night if you need anything.
        </EmptyState>
      )}
    </>
  );
}
