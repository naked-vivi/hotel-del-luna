import { LABEL_CLASS } from "@/app/_lib/constants";

function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <div className="space-y-5">
      <p className={LABEL_CLASS}>{title}</p>
      <ul className="space-y-3 text-sm text-foreground/80">{children}</ul>
    </div>
  );
}

export default FooterColumn;
