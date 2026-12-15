import Link from "next/link";
import { cn } from "cn";
import FeaturedCabinCard from "@/app/_components/landing/featured-cabin-card";
import SectionHeading from "@/app/_components/section-heading";
import { Button } from "@/app/_components/ui/button";
import { FEATURED_CABIN_COUNT } from "@/app/_data/landing";
import { getCabins } from "@/app/_lib/data-service";
import { LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

async function FeaturedCabins() {
  const cabins = (await getCabins()).slice(0, FEATURED_CABIN_COUNT);

  return (
    <section id={LANDING_SECTION_IDS.cabins} aria-label="Cabins guests come back for" className={cn(SECTION_CONTAINER_CLASS, SECTION_ANCHOR_CLASS, "py-24 sm:py-32")}>
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Accommodation"
          title="Cabins guests come back for"
          description="Eight cabins, each with its own number. These are the ones that are hardest to book."
          className="mb-0"
          descriptionClassName="max-w-none"
        />
        <Button asChild variant="outline" className="self-start lg:self-auto">
          <Link href="/cabins">All cabins</Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {cabins.map((cabin) => (
          <FeaturedCabinCard key={cabin.name} cabin={cabin} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedCabins;
