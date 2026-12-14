import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import CabinNumber from "@/app/_components/cabin-number";
import CabinPrice from "@/app/_components/cabin-price";
import { ArrowRightIcon, UsersIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { CARD_IMAGE_SIZES, TAG_CLASS } from "@/app/_lib/constants";

function CabinCard({ cabin, eager = false }: CabinCardProps) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;

  return (
    <article className="flex flex-col border border-border bg-card">
      <div className="relative aspect-4/3 border-b border-border">
        <Image fill src={image} alt={`Cabin ${name}`} sizes={CARD_IMAGE_SIZES} loading={eager ? "eager" : "lazy"} className="object-cover" />
        {discount > 0 && (
          <span className={cn(TAG_CLASS, "absolute top-3 left-3 bg-primary-975/80 text-accent-300")}>${discount} off</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-3xl text-foreground">
            <CabinNumber name={name} />
          </h2>
          <CabinPrice regularPrice={regularPrice} discount={discount} />
        </div>

        <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <UsersIcon className="size-4.5" />
          Sleeps up to {maxCapacity} guests
        </p>

        <Button asChild variant="outline" className="mt-auto w-full">
          <Link href={`/cabins/${id}`}>
            View cabin
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export default CabinCard;
