import ContactDetails from "@/app/_components/contact/contact-details";
import ContactPanel from "@/app/_components/contact/contact-panel";
import PageHeader from "@/app/_components/page-header";
import { getReservations, getSettings } from "@/app/_lib/data-service";
import { PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";
import { stayOptionsFrom } from "@/app/_lib/helpers";
import { getSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Contact the front desk",
  description: "Questions, special requests or a late arrival. Write to the Hotel del Luna front desk, awake all night.",
  alternates: { canonical: "/contact" },
};

export default async function Page() {
  const user = await getSessionUser();
  const [settings, reservations] = await Promise.all([
    getSettings(),
    user ? getReservations(user.accessToken, user.id).catch(() => []) : Promise.resolve([]),
  ]);

  return (
    <div className={PAGE_CONTAINER_CLASS}>
      <PageHeader
        eyebrow="Front desk"
        title="Write to the front desk"
        description="Questions, special requests, a late arrival. The night staff reads every note and replies by email."
      />
      <div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] xl:gap-12">
        <ContactDetails settings={settings} />
        <ContactPanel name={user?.name ?? ""} email={user?.email ?? ""} stays={stayOptionsFrom(reservations)} />
      </div>
    </div>
  );
}
