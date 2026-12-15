"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "cn";
import AfterDarkTab from "@/app/_components/landing/after-dark-tab";
import { AFTER_DARK_MOMENTS } from "@/app/_data/landing";
import { EYEBROW_CLASS, LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function AfterDark() {
  const [active, setActive] = useState(0);
  const moment = AFTER_DARK_MOMENTS[active];

  function showNext() {
    setActive((index) => (index + 1) % AFTER_DARK_MOMENTS.length);
  }

  return (
    <section
      id={LANDING_SECTION_IDS.afterDark}
      aria-labelledby="after-dark-title"
      className={cn(SECTION_ANCHOR_CLASS, "dark relative isolate flex min-h-[56.25vw] flex-col overflow-hidden bg-background text-foreground")}
    >
      {AFTER_DARK_MOMENTS.map((item, index) => (
        <Image
          key={item.title}
          fill
          src={item.image}
          alt={index === active ? item.alt : ""}
          sizes="100vw"
          className={cn(
            "-z-20 object-cover transition-opacity duration-1000",
            index === active ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary-975/55" />

      <div className={cn(SECTION_CONTAINER_CLASS, "flex flex-1 flex-col items-center justify-center py-24 text-center")}>
        <p className={EYEBROW_CLASS}>Evenings at the house</p>
        <h2
          id="after-dark-title"
          className="mt-6 pl-[0.3em] text-4xl leading-tight font-extralight tracking-[0.3em] uppercase sm:text-6xl"
        >
          After dark
        </h2>
        <p key={moment.title} className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-foreground/80 animate-in fade-in duration-700">
          {moment.description}
        </p>
      </div>

      <div className={cn(SECTION_CONTAINER_CLASS, "pb-12 sm:pb-16")}>
        <div role="tablist" aria-label="Evenings at the house" className="grid grid-cols-3 gap-4 sm:gap-8">
          {AFTER_DARK_MOMENTS.map((item, index) => (
            <AfterDarkTab
              key={item.title}
              moment={item}
              isActive={index === active}
              onSelect={() => setActive(index)}
              onFinish={showNext}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AfterDark;
