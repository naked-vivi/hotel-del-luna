import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import HalfMoon from "@/app/_components/half-moon";
import { Button } from "@/app/_components/ui/button";
import { CLOSING_COPY } from "@/app/_data/landing";
import { CLOSING_IMAGE_CLASS, EYEBROW_CLASS, LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function ClosingCall() {
  return (
    <section id={LANDING_SECTION_IDS.reservations} aria-labelledby="closing-title" className={cn(SECTION_ANCHOR_CLASS, "relative isolate overflow-hidden bg-background text-foreground")}>
      <Image
        fill
        src={CLOSING_COPY.imageDay}
        alt={CLOSING_COPY.altDay}
        sizes="100vw"
        className={cn(CLOSING_IMAGE_CLASS, "dark:hidden")}
      />
      <Image
        fill
        src={CLOSING_COPY.imageNight}
        alt={CLOSING_COPY.altNight}
        sizes="100vw"
        className={cn(CLOSING_IMAGE_CLASS, "hidden dark:block")}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/50 dark:bg-primary-975/60" />

      <div className={cn(SECTION_CONTAINER_CLASS, "flex flex-col items-center py-28 text-center sm:py-36")}>
        <HalfMoon className="mb-8 size-8 text-gold" />
        <p className={EYEBROW_CLASS}>{CLOSING_COPY.eyebrow}</p>
        <h2
          id="closing-title"
          className="mt-6 pl-[0.3em] text-4xl leading-tight font-extralight tracking-[0.3em] uppercase sm:text-6xl"
        >
          {CLOSING_COPY.title}
        </h2>
        <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-foreground/80">{CLOSING_COPY.description}</p>
        <Button asChild size="lg" className="mt-10">
          <Link href="/cabins">Explore the cabins</Link>
        </Button>
      </div>
    </section>
  );
}

export default ClosingCall;
