import { cn } from "cn";

function CabinPrice({ regularPrice, discount, className }: CabinPriceProps) {
  return (
    <p className={cn("flex items-baseline gap-2 tabular-nums", className)}>
      {discount > 0 && <span className="text-sm text-muted-foreground line-through">${regularPrice}</span>}
      <span className="text-[1.75em] leading-none font-extralight text-foreground">${regularPrice - discount}</span>
      <span className="text-xs text-muted-foreground">/ night</span>
    </p>
  );
}

export default CabinPrice;
