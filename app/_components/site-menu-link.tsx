import Link from "next/link";
import { cn } from "cn";
import { ArrowRightIcon } from "@/app/_components/icons/icons";

function SiteMenuLink({ name, href, number, isActive, onNavigate }: SiteMenuLinkProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center justify-between gap-4 border-b py-5 transition-colors focus-visible:outline-1 focus-visible:outline-ring",
        isActive ? "border-gold text-gold" : "border-border text-foreground hover:text-gold"
      )}
    >
      <span className="flex items-center gap-4">
        {isActive && <ArrowRightIcon className="size-5" />}
        <span className="pt-1 text-2xl font-extralight tracking-[0.16em] uppercase sm:text-3xl">{name}</span>
      </span>
      <span className="text-[10px] font-semibold tracking-[0.24em] text-muted-foreground tabular-nums">{number}</span>
    </Link>
  );
}

export default SiteMenuLink;
