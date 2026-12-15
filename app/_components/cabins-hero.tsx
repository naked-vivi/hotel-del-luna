import Image from "next/image";
import { cn } from "cn";
import { CABIN_PROMISES } from "@/app/_data/cabins";
import { EYEBROW_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function CabinsHero() {
  return (
    <section
      aria-labelledby="cabins-title"
      className="dark relative isolate flex min-h-[68svh] flex-col justify-end overflow-hidden bg-background text-foreground lg:min-h-[56.25vw]"
    >
      <Image fill preload src="/images/about-lake.jpg" alt="" sizes="100vw" className="-z-20 object-cover object-[50%_60%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-primary-975/95 via-primary-975/45 to-primary-975/15" />

      <div className={cn(SECTION_CONTAINER_CLASS, "pt-40 pb-10")}>
        <div className="max-w-2xl space-y-5">
          <p className={EYEBROW_CLASS}>Accommodation</p>
          <h1 id="cabins-title" className="text-5xl leading-[0.95] font-extralight sm:text-7xl">
            Choose your cabin
          </h1>
          <p className="max-w-[56ch] text-[15px] leading-relaxed text-foreground/80">
            Wooden cabins among the pines, each with its own number, its own key and a window on the night sky.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 border-t border-foreground/15 pt-8 sm:grid-cols-3">
          {CABIN_PROMISES.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex items-start gap-4 [--icon-accent:var(--gold)]">
              <Icon className="mt-0.5 size-5 shrink-0 text-foreground/80" />
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase">{title}</p>
                <p className="text-sm leading-relaxed text-foreground/70">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CabinsHero;
