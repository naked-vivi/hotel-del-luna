import Link from "next/link";
import AccountStat from "@/app/_components/account/account-stat";
import NextStayCard from "@/app/_components/account/next-stay-card";
import ProfileSummary from "@/app/_components/account/profile-summary";
import HouseRules from "@/app/_components/cabin/house-rules";
import EmptyState from "@/app/_components/empty-state";
import PageHeader from "@/app/_components/page-header";
import VacantCabins from "@/app/_components/vacant-cabins";
import { Button } from "@/app/_components/ui/button";
import { getGuestProfile, getReservations, getSettings } from "@/app/_lib/data-service";
import { EYEBROW_CLASS } from "@/app/_lib/constants";
import { firstName, stayPhase, upcomingReservations } from "@/app/_lib/helpers";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Guest area",
};

export default async function Page() {
  const user = await requireSessionUser();
  const [reservations, guest, settings] = await Promise.all([
    getReservations(user.accessToken, user.id),
    getGuestProfile(user.accessToken, user.id),
    getSettings(),
  ]);

  const upcoming = upcomingReservations(reservations);
  const nextStay = upcoming[0];
  const pastStays = reservations.filter((reservation) => stayPhase(reservation) === "past").length;
  const nightsBooked = reservations.reduce((total, reservation) => total + reservation.numNights, 0);

  return (
    <>
      <PageHeader
        eyebrow="Guest area"
        title={`Welcome back, ${firstName(user.name)}`}
        description="Your stays, your details and the house rules, kept in one quiet place."
        actions={
          <Button asChild>
            <Link href="/cabins">Reserve a cabin</Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col lg:col-span-2 [&>*]:flex-1">
          {nextStay ? (
            <NextStayCard reservation={nextStay} />
          ) : (
            <EmptyState
              title="No stay planned yet"
              drawing={<VacantCabins className="w-full max-w-64" />}
              action={
                <Button asChild>
                  <Link href="/cabins">Explore the cabins</Link>
                </Button>
              }
            >
              Choose a cabin and a few nights. We will keep the lamps lit for you.
            </EmptyState>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
          <AccountStat label="Coming up" value={String(upcoming.length).padStart(2, "0")} />
          <AccountStat label="Nights booked" value={String(nightsBooked).padStart(2, "0")} />
          <AccountStat label="Past stays" value={String(pastStays).padStart(2, "0")} />
        </div>

        <ProfileSummary guest={guest} name={user.name} email={user.email} />

        <section aria-label="House rules" className="border border-border bg-card p-6 sm:p-8 lg:col-span-2">
          <p className={EYEBROW_CLASS}>House rules</p>
          <div className="mt-4">
            <HouseRules settings={settings} />
          </div>
        </section>
      </div>
    </>
  );
}
