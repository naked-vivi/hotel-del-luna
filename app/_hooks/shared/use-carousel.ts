"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

export function useCarousel(count: number, autoplayMs?: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  function goTo(target: number) {
    const track = trackRef.current;
    if (!track || count === 0) return;
    const next = (target + count) % count;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  const advance = useEffectEvent(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    goTo(Math.round(track.scrollLeft / track.clientWidth) + 1);
  });

  useEffect(() => {
    if (!autoplayMs || count < 2 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => advance(), autoplayMs);
    return () => window.clearInterval(timer);
  }, [autoplayMs, count, isPaused]);

  const pauseProps = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onFocus: () => setIsPaused(true),
    onBlur: () => setIsPaused(false),
    onTouchStart: () => setIsPaused(true),
    onTouchEnd: () => setIsPaused(false),
  };

  return {
    trackRef,
    index,
    goTo,
    handleScroll,
    pauseProps,
    next: () => goTo(index + 1),
    previous: () => goTo(index - 1),
  };
}
