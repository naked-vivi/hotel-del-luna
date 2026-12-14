import Link from "next/link";
import EmptyState from "@/app/_components/empty-state";
import PageHeader from "@/app/_components/page-header";
import ReservationCard from "@/app/_components/reservation-card";
import VacantCabins from "@/app/_components/vacant-cabins";
import { Button } from "@/app/_components/ui/button";
import type { Booking } from "@/app/_lib/types";

export const metadata = {
  title: "Reservations",
};

export default function Page() {
  const bookings: Booking[] = [];

  return (
    <>
      <PageHeader
        eyebrow="Guest area"
        title="Your reservations"
        description="Upcoming and past stays at Hotel del Luna."
      />

      {bookings.length === 0 ? (
        <EmptyState
          title="No reservations yet"
          drawing={<VacantCabins className="w-full max-w-64" />}
          action={
            <Button asChild>
              <Link href="/cabins">Explore the cabins</Link>
            </Button>
          }
        >
          When you reserve a cabin, your stay will appear here.
        </EmptyState>
      ) : (
        <ul className="space-y-6">
          {bookings.map((booking) => (
            <ReservationCard booking={booking} key={booking.id} />
          ))}
        </ul>
      )}
    </>
  );
}
