import Image from "next/image";
import { cn } from "cn";
import aboutLake from "@/public/images/about-lake.jpg";
import HalfMoon from "@/app/_components/half-moon";
import { ABOUT_HERO } from "@/app/_data/about";
import { APP_TAGLINE, EYEBROW_CLASS, LABEL_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function AboutHero() {
  return (
    <section aria-labelledby="about-title">
      <div className={cn(SECTION_CONTAINER_CLASS, "grid gap-10 pt-16 pb-14 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pb-20")}>
        <div className="lg:col-span-8">
          <p className={EYEBROW_CLASS}>{ABOUT_HERO.eyebrow}</p>
          <h1
            id="about-title"
            className="mt-6 text-5xl leading-[0.95] font-extralight tracking-[-0.01em] text-foreground sm:text-7xl xl:text-8xl"
          >
            {ABOUT_HERO.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>
        <div className="space-y-6 lg:col-span-4">
          <p className="text-[15px] leading-relaxed text-muted-foreground">{ABOUT_HERO.description}</p>
          <p className="flex items-center gap-3">
            <HalfMoon className="size-3 text-gold" />
            <span className={cn(LABEL_CLASS, "pt-0.5")}>{APP_TAGLINE}</span>
          </p>
        </div>
      </div>

      <div className="relative aspect-video">
        <Image fill preload placeholder="blur" src={aboutLake} alt={ABOUT_HERO.alt} sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}

export default AboutHero;
