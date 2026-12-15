"use client";

import { useEffect } from "react";
import { SECTION_SCROLL_DELAY_MS } from "@/app/_lib/constants";
import { clearPendingSection, pendingSection, scrollToSection } from "@/app/_lib/section-scroll";

function PendingSectionScroll() {
  useEffect(() => {
    const id = pendingSection();
    if (!id) return;
    const timer = window.setTimeout(() => {
      clearPendingSection();
      scrollToSection(id);
    }, SECTION_SCROLL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}

export default PendingSectionScroll;
