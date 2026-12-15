import { cn } from "cn";
import { ChevronLeftIcon, ChevronRightIcon } from "@/app/_components/icons/icons";

function ImageCarouselArrow({ direction, onClick }: ImageCarouselArrowProps) {
  const isPrevious = direction === "previous";
  const Icon = isPrevious ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrevious ? "Previous photo" : "Next photo"}
      className={cn(
        "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center border border-accent-50/30 bg-primary-975/55 text-accent-50 transition-[opacity,background-color] duration-300 hover:bg-primary-975/80 focus-visible:opacity-100 focus-visible:outline-1 focus-visible:outline-accent-50 lg:opacity-0 lg:group-hover/carousel:opacity-100",
        isPrevious ? "left-3" : "right-3"
      )}
    >
      <Icon className="size-4" />
    </button>
  );
}

export default ImageCarouselArrow;
