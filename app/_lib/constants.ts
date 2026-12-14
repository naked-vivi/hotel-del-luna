export const APP_NAME = "Hotel del Luna";
export const APP_TAGLINE = "Open dusk till dawn";
export const APP_DESCRIPTION =
  "Hotel del Luna: quiet wooden cabins among the trees, open from dusk till dawn. Browse the cabins and reserve your stay.";

export const THEME_STORAGE_KEY = "hotel-del-luna-theme";
export const THEME_SCRIPT = `(function(){try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light"){var d=document.documentElement;d.classList.remove("dark");d.style.colorScheme="light"}}catch(e){}})()`;

export const ICON_ACCENT = "var(--icon-accent, currentColor)";

export const LOGO_SIZES = {
  sm: "text-[12px]",
  md: "text-[15px]",
  lg: "text-[24px]",
};

export const LOGO_TONES = {
  auto: { word: "text-foreground", sub: "text-muted-foreground", moon: "text-gold" },
  night: { word: "text-accent-50", sub: "text-accent-300", moon: "text-accent-400" },
};

export const MAIN_NAV: NavItem[] = [
  { name: "Cabins", href: "/cabins" },
  { name: "About", href: "/about" },
  { name: "Guest area", href: "/account" },
];

export const CAPACITY_FILTERS: { value: CapacityFilter; label: string }[] = [
  { value: "all", label: "All cabins" },
  { value: "small", label: "1–3 guests" },
  { value: "medium", label: "4–7 guests" },
  { value: "large", label: "8–12 guests" },
];

export const PAGE_CONTAINER_CLASS = "mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-14";
export const SECTION_CONTAINER_CLASS = "mx-auto w-full max-w-7xl px-4 sm:px-8";
export const CABIN_IMAGES_URL = "https://cabvaqbnxpmhcabizmle.supabase.co/storage/v1/object/public/cabin-images";
export const AFTER_DARK_INTERVAL_MS = 7000;
export const NIGHT_STARS = [
  { x: 8, y: 14 },
  { x: 21, y: 30 },
  { x: 34, y: 9 },
  { x: 47, y: 22 },
  { x: 58, y: 6 },
  { x: 66, y: 34 },
  { x: 81, y: 12 },
  { x: 92, y: 26 },
];

export const LOADING_DOT_DELAYS = [0, 160, 320];
export const VACANT_CABIN_POSITIONS = [70, 130, 190];

export const EYEBROW_CLASS = "text-[11px] font-semibold uppercase tracking-[0.32em] text-gold";
export const LABEL_CLASS = "text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground";
export const NAV_TEXT_CLASS = "text-[11px] font-semibold uppercase tracking-[0.24em]";
export const TAG_CLASS =
  "inline-flex items-center border border-current/25 px-2.5 pt-1 pb-0.5 text-[10px] font-semibold whitespace-nowrap uppercase tracking-[0.22em]";
export const FIELD_CLASS =
  "h-10 w-full min-w-0 border border-input bg-transparent px-3.5 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground";
export const BOOKING_CONTROL_CLASS =
  "w-full bg-transparent text-[15px] text-foreground outline-none scheme-dark focus-visible:text-gold";
export const TILE_IMAGE_CLASS = "relative min-h-64 border border-border";
export const TILE_IMAGE_SIZES = "(min-width: 768px) 33vw, 100vw";
export const CARD_IMAGE_SIZES = "(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw";
