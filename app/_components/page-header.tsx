import { EYEBROW_CLASS } from "@/app/_lib/constants";

function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <header className="mb-10 flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0 space-y-4">
        <p className={EYEBROW_CLASS}>{eyebrow}</p>
        <h1 className="text-4xl leading-[1.05] font-extralight tracking-[0.01em] text-foreground sm:text-5xl">{title}</h1>
        {description && <p className="max-w-[64ch] text-[15px] leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex min-w-0 flex-wrap items-center gap-3 lg:shrink-0 lg:justify-end">{actions}</div>}
    </header>
  );
}

export default PageHeader;
