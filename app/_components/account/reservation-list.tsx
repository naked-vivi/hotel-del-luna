"use client";

import Link from "next/link";
import EmptyState from "@/app/_components/empty-state";
import ReservationCard from "@/app/_components/reservation-card";
import VacantCabins from "@/app/_components/vacant-cabins";
import { Button } from "@/app/_components/ui/button";
import { useReservations } from "@/app/_hooks/reservations/use-reservations";
import { EYEBROW_CLASS } from "@/app/_lib/constants";
import { stayPhase } from "@/app/_lib/helpers";

function ReservationList({ initialReservations }: ReservationListProps) {
  const { data: reservations } = useReservations(initialReservations);

  if (!reservations.length) {
    return (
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
    );
  }

  const upcoming = reservations
    .filter((reservation) => stayPhase(reservation) !== "past")
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const past = reservations.filter((reservation) => stayPhase(reservation) === "past");
  const groups = [
    { title: "Coming up", items: upcoming },
    { title: "Past stays", items: past },
  ].filter((group) => group.items.length);

  return (
    <div className="space-y-14">
      {groups.map(({ title, items }) => (
        <section key={title} aria-label={title} className="space-y-6">
          <p className={EYEBROW_CLASS}>{title}</p>
          <ul className="space-y-6">
            {items.map((reservation) => (
              <ReservationCard key={reservation.id} booking={reservation} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default ReservationList;
