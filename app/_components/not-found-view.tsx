import Link from "next/link";
import { Button } from "@/app/_components/ui/button";

function NotFoundView({ title, message, href, label }: NotFoundViewProps) {
  return (
    <div className="relative flex flex-col items-center overflow-hidden px-6 pb-16 text-center">
      <div className="relative flex flex-col items-center gap-12 pt-44 sm:pt-56">
        <h1
          aria-label="Error 404"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 bg-linear-to-b leading-none from-primary/30 to-secondary/10 bg-clip-text font-mono text-[160px] font-semibold tracking-tighter text-transparent uppercase select-none mask-[linear-gradient(to_bottom,black,black_20%,transparent_80%)] [-webkit-text-stroke:3px_color-mix(in_oklab,var(--primary)_60%,transparent)] sm:text-[200px]"
        >
          404
        </h1>
        <div className="relative space-y-5">
          <h2 className="text-4xl leading-tight font-extralight text-foreground sm:text-5xl">{title}</h2>
          <p className="mx-auto max-w-[44ch] text-[15px] text-muted-foreground">{message}</p>
        </div>
        <Button asChild size="lg" className="relative">
          <Link href={href}>&larr; {label}</Link>
        </Button>
      </div>
    </div>
  );
}

export default NotFoundView;
