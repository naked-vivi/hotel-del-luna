import { PENDING_SECTION_KEY } from "@/app/_lib/constants";

export function sectionIdFrom(href: string) {
  return href.split("#")[1] ?? "";
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.history.replaceState(window.history.state, "", `/#${id}`);
  return true;
}

export function rememberSection(id: string) {
  window.sessionStorage.setItem(PENDING_SECTION_KEY, id);
}

export function pendingSection() {
  return window.sessionStorage.getItem(PENDING_SECTION_KEY);
}

export function clearPendingSection() {
  window.sessionStorage.removeItem(PENDING_SECTION_KEY);
}
