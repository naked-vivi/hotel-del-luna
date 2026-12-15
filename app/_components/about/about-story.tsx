import Image from "next/image";
import { cn } from "cn";
import SectionHeading from "@/app/_components/section-heading";
import { ABOUT_FACTS, ABOUT_STORY } from "@/app/_data/about";
import { LABEL_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function AboutStory({ cabinCount }: AboutStoryProps) {
  const facts = [{ label: "Cabins", value: String(cabinCount).padStart(2, "0") }, ...ABOUT_FACTS];

  return (
    <section aria-labelledby="story-title" className={cn(SECTION_CONTAINER_CLASS, "grid gap-12 pb-24 sm:pb-32 lg:grid-cols-12 lg:items-center lg:gap-x-8")}>
      <div className="relative aspect-4/5 lg:col-span-5">
        <Image fill src={ABOUT_STORY.image} alt={ABOUT_STORY.alt} sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        <SectionHeading eyebrow={ABOUT_STORY.eyebrow} title={<span id="story-title">{ABOUT_STORY.title}</span>} className="mb-8" />
        <div className="space-y-5 text-[15px] leading-relaxed text-muted-foreground">
          {ABOUT_STORY.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
          {facts.map(({ label, value }) => (
            <div key={label} className="space-y-3">
              <dt className={LABEL_CLASS}>{label}</dt>
              <dd className="text-2xl font-extralight text-foreground tabular-nums sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default AboutStory;
