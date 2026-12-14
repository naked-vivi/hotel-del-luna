"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "cn";
import CarouselButton from "@/app/_components/landing/carousel-button";
import FeaturedCabinCard from "@/app/_components/landing/featured-cabin-card";
import SectionHeading from "@/app/_components/section-heading";
import { Button } from "@/app/_components/ui/button";
import { FEATURED_CABINS } from "@/app/_data/landing";
import { SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function FeaturedCabins() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollTrack(step: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: step * track.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section aria-label="Cabins guests come back for" className={cn(SECTION_CONTAINER_CLASS, "py-24 sm:py-32")}>
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Accommodation"
          title="Cabins guests come back for"
          description="Eight cabins, each with its own number. These are the ones that are hardest to book."
          className="mb-0"
        />
        <div className="flex items-center gap-3">
          <Button asChild variant="outline">
            <Link href="/cabins">All cabins</Link>
          </Button>
          <CarouselButton direction="previous" label="Previous cabins" onClick={() => scrollTrack(-1)} />
          <CarouselButton direction="next" label="Next cabins" onClick={() => scrollTrack(1)} />
        </div>
      </div>

      <div ref={trackRef} className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto">
        {FEATURED_CABINS.map((cabin) => (
          <FeaturedCabinCard key={cabin.name} cabin={cabin} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedCabins;
