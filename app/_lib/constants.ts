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
  paper: { word: "text-primary-900", sub: "text-primary-600", moon: "text-accent-600" },
};
export const RECEIPT_LABEL_CLASS = "text-[12px] font-semibold uppercase tracking-[0.24em] text-primary-600";
export const RECEIPT_CELL_CLASS = "h-9 border-b border-accent-200 text-[15px]";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hoteldelluna.vivianaein.dev";

export const PRIVATE_ROUTES = ["/account", "/login", "/signup", "/forgot-password", "/reset-password"];
export const PUBLIC_ROUTES = [
  { path: "", priority: 1 },
  { path: "/cabins", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
];

export const MAIN_NAV: NavItem[] = [
  { name: "Cabins", href: "/cabins" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Guest area", href: "/account" },
];

export const LANDING_SECTION_IDS = {
  grounds: "grounds",
  afterDark: "after-dark",
  cabins: "cabins",
  house: "the-house",
  guestBook: "guest-book",
  faq: "faq",
  reservations: "reservations",
};

export const SECTION_ANCHOR_CLASS = "scroll-mt-20";
export const PENDING_SECTION_KEY = "hotel-del-luna-section";
export const SECTION_SCROLL_DELAY_MS = 120;
export const SCROLL_TOP_OFFSET = 600;

export const MENU_LINKS: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Cabins", href: "/cabins" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Guest area", href: "/account" },
];

export const SEARCH_MAX_GUESTS = 12;
export const DEFAULT_SEARCH_GUESTS = 2;
export const STAY_SEARCH_CLASSES: Record<StaySearchVariant, string> = {
  header: "flex items-stretch border border-foreground/15 bg-background/70",
  hero: "grid border border-foreground/15 bg-background/85 sm:grid-cols-[1.4fr_1fr]",
  bar: "grid border border-border bg-card sm:grid-cols-[minmax(15rem,1.5fr)_minmax(12rem,1fr)_auto]",
};
export const SEARCH_TRIGGER_CLASSES: Record<StaySearchVariant, string> = {
  header:
    "flex h-10 w-52 items-center gap-2.5 px-4 text-left text-[10px] font-semibold tracking-[0.2em] text-foreground uppercase transition-colors hover:bg-foreground/5 focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring data-[state=open]:bg-foreground/5",
  hero: "flex w-full items-baseline gap-3 text-left text-[15px] text-foreground focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring",
  bar: "flex w-full items-baseline gap-3 text-left text-[15px] text-foreground focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring",
};
export const SAVE_BUTTON_CLASSES = {
  overlay:
    "dark group flex size-10 items-center justify-center bg-primary-975/75 text-accent-50 transition-colors hover:bg-primary-975 focus-visible:outline-1 focus-visible:outline-gold disabled:opacity-60",
  outline:
    "group inline-flex h-11 items-center justify-center gap-2.5 border border-input px-5 text-[11px] font-semibold tracking-[0.2em] text-foreground uppercase transition-colors hover:border-destructive hover:text-destructive focus-visible:outline-1 focus-visible:outline-ring disabled:opacity-60",
};
export const STEPPER_BUTTON_CLASS =
  "flex size-7 shrink-0 items-center justify-center border border-foreground/15 text-foreground/80 transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-1 focus-visible:outline-ring disabled:opacity-35 disabled:hover:border-foreground/15";
export const SEARCH_DATE_FORMAT = "d MMM";
export const RESULTS_ANCHOR_ID = "results";

export const PAGE_CONTAINER_CLASS = "mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-14";
export const SECTION_CONTAINER_CLASS = "mx-auto w-full max-w-7xl px-4 sm:px-8";
export const AFTER_DARK_INTERVAL_MS = 7000;

export const LOADING_DOT_DELAYS = [0, 160, 320];
export const VACANT_CABIN_POSITIONS = [70, 130, 190];

export const EYEBROW_CLASS = "text-[11px] font-semibold uppercase tracking-[0.32em] text-gold";
export const LABEL_CLASS = "text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground";
export const NAV_TEXT_CLASS = "text-[11px] font-semibold uppercase tracking-[0.24em]";
export const TAG_CLASS =
  "inline-flex items-center border border-current/25 px-2.5 pt-1 pb-0.5 text-[10px] font-semibold whitespace-nowrap uppercase tracking-[0.22em]";
export const CLOSING_IMAGE_CLASS = "-z-20 object-cover object-[50%_60%]";
export const HERO_IMAGE_CLASS = "-z-20 object-cover object-[62%_50%]";
export const TILE_IMAGE_CLASS = "relative min-h-64";
export const TILE_IMAGE_SIZES = "(min-width: 768px) 33vw, 100vw";
export const CARD_IMAGE_SIZES = "(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw";
export const CABIN_CARD_IMAGE_SIZES = "(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw";
export const CARD_AMENITY_LIMIT = 6;
export const CAROUSEL_AUTOPLAY_MS = 5000;
export const TOOLTIP_DELAY_MS = 120;
export const CAROUSEL_STAGGER_MS = 700;

export const AUTH_ROUTES = ["/login", "/signup", "/forgot-password"];
export const EMAIL_CONFIRMED_MESSAGE = "Your email is confirmed. Sign in to continue.";
export const EMAIL_SENT_STEPS = [
  "Open the email from Hotel del Luna",
  "Tap the link to confirm your email",
  "Sign in and choose your nights",
];
export const RESET_SEND_ERROR_TITLE = "Couldn't send the reset link";
export const ACCOUNT_CLOSED_MESSAGE = "Your account is closed. Thank you for staying with us.";
export const PASSWORD_RESET_ERRORS: Record<string, string> = {
  over_email_send_rate_limit: "Too many reset emails were sent just now. Wait a minute, then try again.",
  expired: "Reset links work once and only for a short time. Ask for a new one, then use the newest email.",
  same_password: "Choose a password you haven't used here before.",
  weak_password: "Choose a stronger password, with letters and numbers.",
  reauthentication_needed: "For your safety, please sign out and back in before changing your password.",
};
export const PROTECTED_ROUTE_PREFIX = "/account";
export const DEFAULT_CALLBACK_URL = "/account";
export const TOKEN_REFRESH_MARGIN_MS = 60_000;

export const CHECK_IN_COLUMNS = 'id, "arrivalTime", "checkedInOnlineAt"';
export const SAVED_CABIN_COLUMNS = "cabin_id, created_at";
export const ONLINE_CHECK_IN_DAYS = 7;
export const ARRIVAL_LATEST_HOUR = 23;
export const MISSING_COLUMN_CODE = "42703";
export const CONTACT_BODY_MAX = 2000;
export const NO_STAY_VALUE = "none";
export const CONTACT_TOPICS: SearchOption[] = [
  { value: "booking", label: "A question about my booking" },
  { value: "request", label: "A special request" },
  { value: "getting-here", label: "Getting here" },
  { value: "other", label: "Something else" },
];
export const CONTACT_ERROR_MESSAGES: Record<string, string> = {
  "42501": "That stay isn't on your account. Choose another, or leave it empty.",
  DL429: "You have sent a few messages already. The front desk will reply soon.",
  PGRST202: "The contact form isn't switched on yet. Please try again later.",
};
export const ACCOUNT_ERROR_MESSAGES: Record<string, string> = {
  "42501": "Staff accounts are managed in the console.",
  DL403: "The demo account can't be closed.",
  DL423: "Cancel your upcoming stays first, or ask the front desk.",
  PGRST202: "Closing an account isn't switched on yet. Please ask the front desk.",
};
export const CHECK_IN_ERROR_MESSAGES: Record<string, string> = {
  "42501": "Please sign in again to check in.",
  P0002: "We couldn't find that stay.",
  DL423: "Online check-in opens 7 days before you arrive.",
  PGRST202: "Online check-in isn't switched on yet. The front desk will check you in on arrival.",
};
export const SAVED_ERROR_MESSAGES: Record<string, string> = {
  "42501": "Please sign in again to save cabins.",
  PGRST205: "Saving cabins isn't switched on yet. Please try again later.",
};

export const CABIN_COLUMNS = "id, name, maxCapacity, regularPrice, discount, description, image, images, amenities, bedType, size";
export const SETTINGS_COLUMNS =
  "minBookingLength, maxBookingLength, maxGuestsPerBooking, breakfastPrice, checkInTime, checkOutTime, acceptOnlineBookings, bookingWindowDays";
export const RESERVATION_COLUMNS =
  "id, created_at, startDate, endDate, numNights, numGuests, cabinPrice, extrasPrice, totalPrice, status, hasBreakfast, isPaid, observations, cabinId, cabins(id, name, image, maxCapacity, regularPrice, discount), guests!inner(userId)";
export const GUEST_COLUMNS = "id, fullName, email, nationality, nationalID, countryFlag";
export const OWN_REVIEW_COLUMNS = "id, booking_id, rating, body, status";
export const MISSING_SCHEMA_CODES = ["PGRST202", "PGRST205", "42P01"];
export const REVIEW_BODY_MAX = 600;
export const GUEST_BOOK_LIMIT = 8;
export const CABIN_REVIEWS_LIMIT = 50;
export const CABIN_REVIEWS_SHOWN = 6;
export const RATING_SCALE = [1, 2, 3, 4, 5];
export const RATING_LABELS = ["", "Not for us", "Could be better", "A good stay", "A lovely stay", "Perfect night"];
export const REVIEW_STATUS_LABELS: Record<string, string> = {
  pending: "Waiting for the front desk",
  approved: "On the website",
  hidden: "Kept private",
};
export const REVIEW_ERROR_MESSAGES: Record<string, string> = {
  "42501": "Please sign in again to review this stay.",
  P0002: "We couldn't find that stay.",
  PGRST202: "Reviews aren't switched on yet. Please try again later.",
};

export const QUERY_KEYS = {
  reservations: ["reservations"],
  availability: "availability",
  savedCabins: ["saved-cabins"],
};
export const QUERY_STALE_TIME_MS = 60_000;

export const RESERVATION_ERROR_MESSAGES: Record<string, string> = {
  "42501": "Please sign in again to manage this reservation.",
  P0002: "We couldn't find that cabin or reservation.",
  DL409: "Those dates were just taken. Please choose other dates.",
  DL503: "Online booking is paused right now. Please contact the front desk to reserve.",
  DL423: "This reservation can't be changed or cancelled any more. Please contact the front desk.",
  PGRST202: "Changes to reservations aren't switched on yet. Please contact the front desk.",
};
export const GENERIC_ERROR_MESSAGE = "Something went wrong. Please try again.";

export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials: "Invalid email or password.",
  email_not_confirmed: "Please confirm your email first. We sent you a link when you signed up.",
  user_already_exists: "An account with this email already exists. Sign in instead.",
  google_unavailable: "Google sign-in isn't set up yet. Please use your email and password.",
  google_bridge: "We couldn't sign you in with Google. Please try again or use your email.",
  sign_in_failed: "We couldn't sign you in. Please try again.",
};

export const FLAG_IMAGE_URL = "https://flagcdn.com/w40";
export const FLAG_STORE_URL = "https://flagcdn.com";

export const TOAST_DURATION_MS = 4500;
export const TOAST_CLASS_NAMES = {
  toast:
    "group flex w-(--width) items-center gap-3.5 border border-border bg-card py-3.5 pr-3 pl-4.5 font-sans text-foreground dark:border-primary-800 dark:bg-primary-975 data-[expanded=false]:data-[front=false]:*:opacity-0",
  icon: "flex size-4 shrink-0 items-center justify-center [&>svg]:size-4",
  content: "flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5",
  title: "text-[14px] leading-snug text-foreground",
  description: "text-[12.5px] leading-snug text-muted-foreground",
  closeButton:
    "order-last -my-1 flex size-8 shrink-0 items-center justify-center border-0! bg-transparent! text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-1 focus-visible:outline-gold [&>svg]:size-3.5",
  success: "[&_[data-icon]]:text-gold",
  error: "[&_[data-icon]]:text-destructive",
  info: "[&_[data-icon]]:text-status-info",
  loading: "[&_[data-icon]]:text-gold",
};

export const STATUS_TAG_CLASSES: Record<string, string> = {
  upcoming: "border-status-upcoming/70 bg-status-upcoming/15 text-status-upcoming",
  staying: "border-status-success/70 bg-status-success/15 text-status-success",
  past: "border-status-info/70 bg-status-info/15 text-status-info",
};
export const STATUS_TAG_LABELS: Record<string, string> = {
  upcoming: "Upcoming",
  staying: "Staying now",
  past: "Past stay",
};

export const TEXTAREA_CLASS =
  "custom-scrollbar min-h-28 w-full resize-y border border-input bg-transparent px-3.5 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring";

export const PANEL_ACTION_CLASS = "w-full";
