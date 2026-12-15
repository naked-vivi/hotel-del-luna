import { cn } from "cn";
import SectionHeading from "@/app/_components/section-heading";
import ShowcaseItem from "@/app/_components/landing/showcase-item";
import { SHOWCASE_PLACES } from "@/app/_data/landing";
import { LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function Showcase() {
  const [lakeDeck, firePit, lounge] = SHOWCASE_PLACES;

  return (
    <section id={LANDING_SECTION_IDS.grounds} aria-label="The grounds" className={cn(SECTION_CONTAINER_CLASS, SECTION_ANCHOR_CLASS, "py-24 sm:py-32")}>
      <SectionHeading
        eyebrow="The grounds"
        title="More than a bed for the night"
        description="The cabins are only part of the stay. The grounds are kept for the hours after dark, when the house is at its quietest."
        className="mb-16 lg:mb-20"
      />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
        <ShowcaseItem
          place={firePit}
          className="lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-56"
          imageClassName="aspect-3/4"
        />
        <ShowcaseItem
          place={lounge}
          className="lg:col-span-4 lg:col-start-9 lg:row-start-1"
          imageClassName="aspect-4/5"
        />
        <ShowcaseItem
          place={lakeDeck}
          className="lg:col-span-6 lg:col-start-7 lg:row-start-2"
          imageClassName="aspect-3/2"
        />
      </div>
    </section>
  );
}

export default Showcase;
