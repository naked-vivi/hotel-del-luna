import Link from "next/link";
import { cn } from "cn";
import CabinAmenityIcons from "@/app/_components/cabin-amenity-icons";
import CabinNumber from "@/app/_components/cabin-number";
import CabinPrice from "@/app/_components/cabin-price";
import ImageCarousel from "@/app/_components/image-carousel";
import SaveCabinButton from "@/app/_components/saved/save-cabin-button";
import { BedIcon, UsersIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { CABIN_CARD_IMAGE_SIZES, LABEL_CLASS, TAG_CLASS } from "@/app/_lib/constants";
import { cabinImages, formatCurrency } from "@/app/_lib/helpers";

function CabinCard({ cabin, eager = false, autoplayMs, searchQuery }: CabinCardProps) {
  const { id, name, maxCapacity, regularPrice, discount, description, bedType, size, amenities } = cabin;
  const href = `/cabins/${id}${searchQuery ? `?${searchQuery}` : ""}`;

  return (
    <article className="flex flex-col border border-border bg-card">
      <div className="relative">
        <ImageCarousel
          images={cabinImages(cabin)}
          alt={`Cabin ${name}`}
          sizes={CABIN_CARD_IMAGE_SIZES}
          preload={eager}
          autoplayMs={autoplayMs}
          className="aspect-3/2"
        />
        {discount > 0 && (
          <span className={cn(TAG_CLASS, "pointer-events-none absolute top-4 left-4 bg-primary-975/80 text-accent-300")}>
            {formatCurrency(discount)} off
          </span>
        )}
        <div className="absolute top-4 right-4">
          <SaveCabinButton cabinId={id} cabinName={name} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div className="space-y-3">
            <p className={LABEL_CLASS}>Cabin</p>
            <h2 className="text-5xl leading-none text-foreground">
              <CabinNumber name={name} />
            </h2>
          </div>
          <CabinPrice regularPrice={regularPrice} discount={discount} className="pt-6 text-xl" />
        </div>

        {description && <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{description}</p>}

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-border py-4 text-xs text-muted-foreground">
          <li className="flex items-center gap-2">
            <UsersIcon className="size-4" />
            Up to {maxCapacity} guests
          </li>
          {bedType && (
            <li className="flex items-center gap-2">
              <BedIcon className="size-4" />
              {bedType}
            </li>
          )}
          {size && <li className="tabular-nums">{size} m²</li>}
        </ul>

        <CabinAmenityIcons amenities={amenities} />

        <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
          <Button asChild variant="outline" size="lg">
            <Link href={href}>View cabin</Link>
          </Button>
          <Button asChild size="lg">
            <Link href={`${href}#reserve`}>{searchQuery ? "Reserve" : "Check dates"}</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export default CabinCard;
