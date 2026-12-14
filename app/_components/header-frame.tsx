"use client";

import { usePathname } from "next/navigation";
import { cn } from "cn";

function HeaderFrame({ children }: ChildrenProps) {
  const overHero = usePathname() === "/";

  return (
    <header
      className={cn(
        "z-20 border-b px-4 sm:px-8",
        overHero ? "dark absolute inset-x-0 top-0 border-foreground/10 bg-transparent" : "relative border-border"
      )}
    >
      {children}
    </header>
  );
}

export default HeaderFrame;
