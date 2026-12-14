import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import CabinNumber from "@/app/_components/cabin-number";
import CabinPrice from "@/app/_components/cabin-price";
import { BedIcon, UsersIcon } from "@/app/_components/icons/icons";
import { CARD_IMAGE_SIZES, TAG_CLASS } from "@/app/_lib/constants";

function FeaturedCabinCard({ cabin }: FeaturedCabinCardProps) {
  const { name, description, image, maxCapacity, bedType, size, regularPrice, discount } = cabin;

  return (
    <Link
      href="/cabins"
      className="flex w-[85%] shrink-0 snap-start flex-col border border-border bg-card transition-colors hover:border-foreground/40 focus-visible:outline-1 focus-visible:outline-ring sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
    >
      <div className="relative aspect-4/3 border-b border-border">
        <Image fill src={image} alt={`Cabin ${name}`} sizes={CARD_IMAGE_SIZES} className="object-cover" />
        {discount > 0 && (
          <span className={cn(TAG_CLASS, "absolute top-3 left-3 bg-primary-975/80 text-accent-300")}>${discount} off</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-3xl text-foreground">
            <CabinNumber name={name} />
          </h3>
          <CabinPrice regularPrice={regularPrice} discount={discount} />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        <ul className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <li className="flex items-center gap-2">
            <UsersIcon className="size-4" />
            {maxCapacity} guests
          </li>
          <li className="flex items-center gap-2">
            <BedIcon className="size-4" />
            {bedType}
          </li>
          <li className="tabular-nums">{size} m²</li>
        </ul>
      </div>
    </Link>
  );
}

export default FeaturedCabinCard;
