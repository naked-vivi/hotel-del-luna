import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import HalfMoon from "@/app/_components/half-moon";
import { Button } from "@/app/_components/ui/button";
import { CLOSING_COPY } from "@/app/_data/landing";
import { EYEBROW_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function ClosingCall() {
  return (
    <section aria-labelledby="closing-title" className="dark relative isolate overflow-hidden bg-background text-foreground">
      <Image fill src={CLOSING_COPY.image} alt={CLOSING_COPY.alt} sizes="100vw" className="-z-20 object-cover object-[50%_60%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary-975/70" />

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
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/cabins">Explore the cabins</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/about">About the house</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ClosingCall;
