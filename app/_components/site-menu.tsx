"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/app/_components/logo";
import MenuButton from "@/app/_components/menu-button";
import MenuEyebrow from "@/app/_components/menu-eyebrow";
import ModeToggle from "@/app/_components/mode-toggle";
import SiteMenuLink from "@/app/_components/site-menu-link";
import { Button } from "@/app/_components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/app/_components/ui/sheet";
import { FOOTER_VISIT_NOTES } from "@/app/_data/landing";
import { APP_NAME, APP_TAGLINE, MENU_LINKS } from "@/app/_lib/constants";

function SiteMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  function close() {
    setIsOpen(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <MenuButton isOpen={false} />
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className="w-full gap-0 border-border bg-background p-0 sm:max-w-lg">
        <SheetHeader className="sr-only">
          <SheetTitle>{APP_NAME} menu</SheetTitle>
          <SheetDescription>Move between the pages of the hotel.</SheetDescription>
        </SheetHeader>

        <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-6 sm:px-10">
          <Logo size="sm" />
          <SheetClose asChild>
            <MenuButton isOpen />
          </SheetClose>
        </div>

        <div className="no-scrollbar flex flex-1 flex-col gap-10 overflow-y-auto px-6 py-10 sm:px-10">
          <div className="space-y-4">
            <MenuEyebrow>{APP_TAGLINE}</MenuEyebrow>
            <nav aria-label="Main navigation">
              <ul>
                {MENU_LINKS.map(({ name, href }, index) => (
                  <li key={href}>
                    <SiteMenuLink
                      name={name}
                      href={href}
                      number={String(index + 1).padStart(2, "0")}
                      isActive={href === "/" ? pathname === "/" : pathname.startsWith(href)}
                      onNavigate={close}
                    />
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-4">
            <MenuEyebrow>Day or night</MenuEyebrow>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">Choose how the house looks to you.</p>
              <ModeToggle />
            </div>
          </div>

          <div className="space-y-4">
            <MenuEyebrow>Visiting</MenuEyebrow>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-foreground/80">
              {FOOTER_VISIT_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <Button asChild size="lg" className="mt-auto w-full">
            <Link href="/cabins" onClick={close}>
              Find a cabin
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default SiteMenu;
