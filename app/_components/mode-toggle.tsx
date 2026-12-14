"use client";

import { useLayoutEffect } from "react";
import { Button } from "@/app/_components/ui/button";
import { MoonIcon, SunIcon } from "@/app/_components/icons/icons";
import { applyTheme, readStoredTheme, storeTheme } from "@/app/_lib/theme";

function ModeToggle() {
  useLayoutEffect(() => {
    applyTheme(readStoredTheme());
  }, []);

  function toggleTheme() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
    storeTheme(next);
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="relative"
      onClick={toggleTheme}
      aria-label="Switch between day and night"
      title="Switch between day and night"
    >
      <SunIcon className="size-4 opacity-100 transition-opacity in-[html.dark]:opacity-0" />
      <MoonIcon className="absolute size-4 opacity-0 transition-opacity in-[html.dark]:opacity-100" />
    </Button>
  );
}

export default ModeToggle;
