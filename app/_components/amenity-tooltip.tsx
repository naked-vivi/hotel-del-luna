import { Tooltip, TooltipContent, TooltipTrigger } from "@/app/_components/ui/tooltip";

function AmenityTooltip({ label, hint, children }: AmenityTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top">
        <span className="pt-0.5 text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">{label}</span>
        <span className="text-xs text-muted-foreground">{hint}</span>
      </TooltipContent>
    </Tooltip>
  );
}

export default AmenityTooltip;
