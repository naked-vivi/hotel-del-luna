import { cn } from "cn";
import HalfMoon from "@/app/_components/half-moon";
import { ABOUT_INTRO } from "@/app/_data/about";
import { EYEBROW_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function AboutIntro() {
  return (
    <section aria-label="A note from the house" className={cn(SECTION_CONTAINER_CLASS, "py-24 text-center sm:py-32")}>
      <HalfMoon className="mx-auto mb-10 size-8 text-gold" />
      <p className="mx-auto max-w-4xl text-2xl leading-snug font-extralight text-balance text-foreground sm:text-4xl">
        {ABOUT_INTRO.statement}
      </p>
      <p className={cn(EYEBROW_CLASS, "mt-10")}>{ABOUT_INTRO.signature}</p>
    </section>
  );
}

export default AboutIntro;
