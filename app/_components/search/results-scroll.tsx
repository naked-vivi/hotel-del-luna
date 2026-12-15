"use client";

import { useEffect } from "react";
import { RESULTS_ANCHOR_ID } from "@/app/_lib/constants";

function ResultsScroll({ query }: ResultsScrollProps) {
  useEffect(() => {
    if (window.location.hash !== `#${RESULTS_ANCHOR_ID}`) return;
    document.getElementById(RESULTS_ANCHOR_ID)?.scrollIntoView({ block: "start" });
  }, [query]);

  return null;
}

export default ResultsScroll;
