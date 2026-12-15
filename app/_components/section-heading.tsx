import { cn } from "cn";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function SectionHeading({ eyebrow, title, description, className, descriptionClassName }: SectionHeadingProps) {
  return (
    <div className={cn("mb-6 space-y-3", className)}>
      <p className={EYEBROW_CLASS}>{eyebrow}</p>
      <h2 className="text-3xl leading-tight font-extralight text-foreground sm:text-4xl">{title}</h2>
      {description && <p className={cn("max-w-[60ch] pt-1 text-[15px] leading-relaxed text-muted-foreground", descriptionClassName)}>{description}</p>}
    </div>
  );
}

export default SectionHeading;
