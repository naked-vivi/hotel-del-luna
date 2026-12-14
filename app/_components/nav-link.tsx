"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { NAV_TEXT_CLASS } from "@/app/_lib/constants";

function NavLink({ name, href }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        NAV_TEXT_CLASS,
        "inline-flex h-10 items-center whitespace-nowrap pl-[0.24em] transition-colors",
        isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {name}
    </Link>
  );
}

export default NavLink;
