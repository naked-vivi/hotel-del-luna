import Image from "next/image";
import { cn } from "cn";
import SectionHeading from "@/app/_components/section-heading";
import StatCard from "@/app/_components/landing/stat-card";
import { HOUSE_IMAGES, HOUSE_STATS } from "@/app/_data/landing";
import { LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS, SECTION_CONTAINER_CLASS, TILE_IMAGE_CLASS, TILE_IMAGE_SIZES } from "@/app/_lib/constants";

function HouseNumbers() {
  const [cabins, rating, returning] = HOUSE_STATS;
  const [firstImage, secondImage] = HOUSE_IMAGES;

  return (
    <section id={LANDING_SECTION_IDS.house} aria-label="The house in numbers" className={cn(SECTION_CONTAINER_CLASS, SECTION_ANCHOR_CLASS, "py-24 sm:py-32")}>
      <SectionHeading
        eyebrow="The house"
        title="A small hotel, kept small on purpose"
        description="Eight cabins, one front desk, and a night staff that knows most guests by name."
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-3">
        <StatCard stat={cabins} className="min-h-80 md:row-span-2" />
        <div className={TILE_IMAGE_CLASS}>
          <Image fill src={firstImage.image} alt={firstImage.alt} sizes={TILE_IMAGE_SIZES} className="object-cover" />
        </div>
        <StatCard stat={rating} />
        <StatCard stat={returning} />
        <div className={TILE_IMAGE_CLASS}>
          <Image fill src={secondImage.image} alt={secondImage.alt} sizes={TILE_IMAGE_SIZES} className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export default HouseNumbers;
