import CabinNumber from "@/app/_components/cabin-number";
import TicketTime from "@/app/_components/cabin/ticket-time";
import HalfMoon from "@/app/_components/half-moon";
import Logo from "@/app/_components/logo";
import { ArrowRightIcon } from "@/app/_components/icons/icons";
import { LABEL_CLASS } from "@/app/_lib/constants";
import { maxGuestsFor, pluralize, stayRulesFrom } from "@/app/_lib/helpers";

function StayTicket({ cabin, settings }: StayTicketProps) {
  return (
    <div className="relative grid border border-border bg-card @2xl:grid-cols-[1fr_auto]">
      <div className="space-y-10 p-6 sm:p-10">
        <div className="flex flex-col gap-6 @xl:flex-row @xl:items-end @xl:justify-between">
          <TicketTime label="Check-in" time={settings.checkInTime} note="Your cabin is ready" />
          <div aria-hidden="true" className="hidden flex-1 items-center gap-3 pb-9 text-gold @xl:flex">
            <span className="h-px flex-1 bg-gold/40" />
            <HalfMoon className="size-4" />
            <span className="h-px flex-1 bg-gold/40" />
            <ArrowRightIcon className="size-4" />
          </div>
          <TicketTime label="Check-out" time={settings.checkOutTime} note="Take the morning slowly" align="end" />
        </div>

        <dl className="grid gap-8 border-t border-dashed border-border pt-8 @3xl:grid-cols-3">
          {stayRulesFrom(settings).map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-start gap-4 [--icon-accent:var(--gold)]">
              <Icon className="mt-0.5 size-5 shrink-0 text-foreground/70" />
              <div className="space-y-1.5">
                <dt className={LABEL_CLASS}>{label}</dt>
                <dd className="text-[15px] leading-snug text-foreground">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative flex flex-col items-center justify-center gap-5 border-t border-dashed border-border bg-gold/5 px-10 py-10 text-center @2xl:border-t-0 @2xl:border-l">
        <span aria-hidden="true" className="absolute -top-px -left-2.5 hidden size-5 border-x border-b border-border bg-background @2xl:block" />
        <span aria-hidden="true" className="absolute -bottom-px -left-2.5 hidden size-5 border-x border-t border-border bg-background @2xl:block" />
        <Logo size="sm" />
        <p className="text-5xl leading-none text-foreground">
          <CabinNumber name={cabin.name} />
        </p>
        <p className={LABEL_CLASS}>Sleeps {pluralize(maxGuestsFor(cabin, settings), "guest")}</p>
      </div>
    </div>
  );
}

export default StayTicket;
