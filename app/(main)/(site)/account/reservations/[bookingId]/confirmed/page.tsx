import { notFound } from "next/navigation";
import ConfirmedStay from "@/app/_components/account/confirmed-stay";
import { getReservation, getSettings } from "@/app/_lib/data-service";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Stay reserved",
};

export default async function Page({ params }: BookingPageProps) {
  const { bookingId } = await params;
  const user = await requireSessionUser(`/account/reservations/${bookingId}/confirmed`);
  const [reservation, settings] = await Promise.all([
    getReservation(user.accessToken, user.id, Number(bookingId)),
    getSettings(),
  ]);
  if (!reservation) notFound();

  return <ConfirmedStay reservation={reservation} settings={settings} />;
}
