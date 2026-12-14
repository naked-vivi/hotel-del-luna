import { EYEBROW_CLASS } from "@/app/_lib/constants";

function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-6 space-y-3">
      <p className={EYEBROW_CLASS}>{eyebrow}</p>
      <h2 className="text-3xl leading-tight font-extralight text-foreground sm:text-4xl">{title}</h2>
    </div>
  );
}

export default SectionHeading;
