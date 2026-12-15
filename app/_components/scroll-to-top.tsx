"use client";

import { useSyncExternalStore } from "react";
import { cn } from "cn";
import { ArrowUpIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { SCROLL_TOP_OFFSET } from "@/app/_lib/constants";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getSnapshot() {
  return window.scrollY > SCROLL_TOP_OFFSET;
}

function getServerSnapshot() {
  return false;
}

function ScrollToTop() {
  const isVisible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function scrollToTop() {
    window.scrollTo({ top: 0 });
  }

  return (
    <Button
      type="button"
      size="icon-lg"
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={scrollToTop}
      className={cn(
        "fixed right-4 bottom-4 z-30 transition-opacity duration-300 sm:right-8 sm:bottom-8",
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <ArrowUpIcon className="size-5" />
    </Button>
  );
}

export default ScrollToTop;
