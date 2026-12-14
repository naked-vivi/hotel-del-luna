"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";
import AccountLinks from "@/app/_components/account-links";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, PanelLeftIcon } from "@/app/_components/icons/icons";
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

function SideNavigation() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleLabel = collapsed ? "Expand account menu" : "Collapse account menu";

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeMobileOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "b" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (desktop.matches) setCollapsed((value) => !value);
        else setMobileOpen((value) => !value);
      }
    };

    desktop.addEventListener("change", closeMobileOnDesktop);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      desktop.removeEventListener("change", closeMobileOnDesktop);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <aside
        aria-label="Guest area"
        className={cn(
          "relative hidden shrink-0 flex-col border-r border-border pb-2 transition-[width,padding] duration-200 motion-reduce:transition-none md:flex",
          collapsed ? "w-18 pr-5" : "w-60 pr-6"
        )}
      >
        <button
          type="button"
          className="absolute top-2 -right-4 z-10 flex size-8 items-center justify-center border border-border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-1 focus-visible:outline-ring"
          aria-label={toggleLabel}
          aria-expanded={!collapsed}
          title={toggleLabel}
          onClick={() => setCollapsed((value) => !value)}
        >
          {collapsed ? <ChevronRightIcon className="size-4" /> : <ChevronLeftIcon className="size-4" />}
        </button>
        <AccountLinks collapsed={collapsed} />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="self-start md:hidden" aria-label="Open account menu">
            <PanelLeftIcon />
            Account menu
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="max-w-72 p-3 pt-16" showCloseButton={false}>
          <SheetHeader className="sr-only">
            <SheetTitle>Account menu</SheetTitle>
            <SheetDescription>Move between the pages of your guest area.</SheetDescription>
          </SheetHeader>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" className="absolute top-3 right-3" aria-label="Close account menu">
              <CloseIcon />
            </Button>
          </SheetClose>
          <AccountLinks onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}

export default SideNavigation;
