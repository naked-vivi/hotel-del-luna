import { ChevronLeftIcon, ChevronRightIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";

function CarouselButton({ direction, label, onClick }: CarouselButtonProps) {
  const Icon = direction === "previous" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <Button type="button" variant="outline" size="icon" aria-label={label} title={label} onClick={onClick}>
      <Icon />
    </Button>
  );
}

export default CarouselButton;
