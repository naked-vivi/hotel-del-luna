"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { NAV_TEXT_CLASS } from "@/app/_lib/constants";

function AccountLink({ name, href, icon: Icon, collapsed, onNavigate }: AccountLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/account" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      title={collapsed ? name : undefined}
      onClick={onNavigate}
      className={cn(
        NAV_TEXT_CLASS,
        "flex h-11 items-center transition-colors focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring",
        collapsed ? "w-11 justify-center" : "gap-3.5 px-3",
        isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
      )}
    >
      <Icon className="size-5 shrink-0" />
      <span className={collapsed ? "sr-only" : "truncate pt-0.5"}>{name}</span>
    </Link>
  );
}

export default AccountLink;
