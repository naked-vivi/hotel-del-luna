import PageHeader from "@/app/_components/page-header";
import ReservationList from "@/app/_components/account/reservation-list";
import { getReservations } from "@/app/_lib/data-service";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Reservations",
};

export default async function Page() {
  const user = await requireSessionUser("/account/reservations");
  const reservations = await getReservations(user.accessToken, user.id);

  return (
    <>
      <PageHeader
        eyebrow="Guest area"
        title="Your reservations"
        description="Change your dates or guests, or cancel, any time before you arrive."
      />
      <ReservationList initialReservations={reservations} />
    </>
  );
}
