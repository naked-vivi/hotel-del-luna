"use client";

import { usePathname } from "next/navigation";
import { cn } from "cn";
import { useScrolled } from "@/app/_hooks/use-scrolled";

function HeaderFrame({ children }: ChildrenProps) {
  const isHome = usePathname() === "/";
  const isScrolled = useScrolled(24);
  const isClear = isHome && !isScrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 h-20 border-b px-4 transition-colors duration-300 sm:px-8",
        isClear ? "border-transparent bg-transparent" : "border-border bg-background/95"
      )}
    >
      {children}
    </header>
  );
}

export default HeaderFrame;
