import { cn } from "cn";
import SectionHeading from "@/app/_components/section-heading";
import { HOUSE_PROMISES } from "@/app/_data/about";
import { SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function HousePromises() {
  return (
    <section aria-label="What the house keeps" className={cn(SECTION_CONTAINER_CLASS, "py-24 sm:py-32")}>
      <SectionHeading eyebrow="Our promise" title="What the house keeps" className="mb-14" />
      <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
        {HOUSE_PROMISES.map(({ title, description }) => (
          <li key={title} className="space-y-4 border-t border-border pt-8">
            <h3 className="text-2xl font-extralight text-foreground">{title}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default HousePromises;
