import Image from "next/image";
import { cn } from "cn";
import heroDay from "@/public/images/hero-day.jpg";
import heroNight from "@/public/images/hero-night.jpg";
import BookingBar from "@/app/_components/landing/booking-bar";
import HeroSky from "@/app/_components/landing/hero-sky";
import { HERO_COPY } from "@/app/_data/landing";
import { HERO_IMAGE_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate -mt-20 flex min-h-svh flex-col overflow-hidden bg-background text-foreground"
    >
      <Image
        src={heroDay}
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className={cn(HERO_IMAGE_CLASS, "dark:hidden")}
        alt="A wooden cabin with a glass gable on an ice-blue lake below snowy, pine-forested mountains"
      />
      <Image
        src={heroNight}
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className={cn(HERO_IMAGE_CLASS, "hidden dark:block")}
        alt="The same wooden cabin at night, its windows glowing above the dark lake"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-background/60 via-transparent to-background/80 max-sm:via-background/55 dark:from-background/30" />
      <HeroSky />

      <div className={cn(SECTION_CONTAINER_CLASS, "flex flex-1 flex-col justify-end gap-10 pt-44 pb-12 sm:pb-16")}>
        <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-end">
          <h1
            id="hero-title"
            className="text-5xl leading-[0.95] font-extralight tracking-[-0.01em] sm:text-8xl xl:text-[7.5rem]"
          >
            {HERO_COPY.titleLines.map((line) => (
              <span key={line} className="block sm:whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-foreground/85 lg:justify-self-end lg:pb-3">{HERO_COPY.description}</p>
        </div>
        <div className="lg:hidden">
          <BookingBar />
        </div>
      </div>
    </section>
  );
}

export default Hero;
