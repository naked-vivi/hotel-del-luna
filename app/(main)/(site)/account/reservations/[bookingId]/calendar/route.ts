import { getReservation, getSettings } from "@/app/_lib/data-service";
import { getSessionUser } from "@/app/_lib/session";
import { SITE_URL } from "@/app/_lib/constants";
import { calendarFileFor } from "@/app/_lib/helpers";

export async function GET(_request: Request, { params }: BookingPageProps) {
  const user = await getSessionUser();
  if (!user) return new Response("Sign in to add this stay to your calendar.", { status: 401 });

  const { bookingId } = await params;
  const [reservation, settings] = await Promise.all([
    getReservation(user.accessToken, user.id, Number(bookingId)),
    getSettings(),
  ]);
  if (!reservation) return new Response("We couldn't find that stay.", { status: 404 });

  const file = calendarFileFor(reservation, settings, `${SITE_URL}/account/reservations/${reservation.id}`);
  return new Response(file, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="hotel-del-luna-stay-${reservation.id}.ics"`,
      "Cache-Control": "private, no-store",
    },
  });
}
