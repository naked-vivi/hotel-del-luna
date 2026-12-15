import Image from "next/image";
import SectionLink from "@/app/_components/section-link";
import { ArrowRightIcon } from "@/app/_components/icons/icons";
import { LABEL_CLASS, LANDING_SECTION_IDS } from "@/app/_lib/constants";
import { contactDetailsFrom } from "@/app/_lib/helpers";

function ContactDetails({ settings }: ContactDetailsProps) {
  return (
    <aside aria-label="The front desk" className="h-fit border border-border bg-card">
      <div className="relative aspect-4/3">
        <Image
          fill
          preload
          src="/images/front-desk.jpg"
          alt="The reception: a wooden counter and brass bell beneath a brass plaque engraved with the Hotel del Luna logo"
          sizes="(min-width: 1024px) 320px, 100vw"
          className="object-cover"
        />
      </div>
      <dl className="px-6 py-2 sm:px-8">
        {contactDetailsFrom(settings).map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 border-b border-border py-4 [--icon-accent:var(--gold)]">
            <Icon className="size-5 shrink-0 text-muted-foreground" />
            <div className="space-y-1">
              <dt className={LABEL_CLASS}>{label}</dt>
              <dd className="text-[15px] text-foreground">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
      <SectionLink
        href={`/#${LANDING_SECTION_IDS.faq}`}
        className="flex items-center justify-between gap-3 px-6 pt-3 pb-6 text-sm text-muted-foreground transition-colors hover:text-gold sm:px-8"
      >
        <span className="truncate pt-0.5">See common questions</span>
        <ArrowRightIcon className="size-4 shrink-0" />
      </SectionLink>
    </aside>
  );
}

export default ContactDetails;
