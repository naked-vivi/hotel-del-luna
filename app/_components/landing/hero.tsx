import Image from "next/image";
import { cn } from "cn";
import bg from "@/public/bg.png";
import BookingBar from "@/app/_components/landing/booking-bar";
import NightSky from "@/app/_components/landing/night-sky";
import { HERO_COPY } from "@/app/_data/landing";
import { EYEBROW_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="dark relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground"
    >
      <Image
        src={bg}
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[50%_45%]"
        alt="A lit wooden cabin beside a still lake, with misty mountains behind"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-primary-975/85 via-primary-975/40 to-primary-975/90" />
      <NightSky />

      <div className={cn(SECTION_CONTAINER_CLASS, "flex flex-1 flex-col justify-end gap-10 pt-44 pb-10 sm:pb-14")}>
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div className="space-y-6">
            <p className={EYEBROW_CLASS}>{HERO_COPY.eyebrow}</p>
            <h1
              id="hero-title"
              className="max-w-4xl text-5xl leading-[1.02] font-extralight tracking-[0.01em] text-balance sm:text-7xl lg:text-8xl"
            >
              {HERO_COPY.title}
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-foreground/80 lg:justify-self-end">{HERO_COPY.description}</p>
        </div>
        <BookingBar />
      </div>
    </section>
  );
}

export default Hero;
