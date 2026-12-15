type ReactNode = import("react").ReactNode;

type IconProps = import("react").SVGProps<SVGSVGElement>;
type IconComponent = import("react").ComponentType<IconProps>;

type ClassNameProps = { className?: string };
type ChildrenProps = { children: ReactNode };
type IconShellProps = IconProps & ChildrenProps;

type LogoProps = ClassNameProps & {
  tone?: "auto" | "night" | "paper";
  size?: "sm" | "md" | "lg";
};

type NavItem = {
  name: string;
  href: string;
};

type AccountNavItem = NavItem & {
  icon: IconComponent;
};

type NavLinkProps = NavItem;

type MenuButtonProps = import("react").ComponentProps<"button"> & {
  isOpen: boolean;
};

type SiteMenuLinkProps = NavItem & {
  isActive: boolean;
  onNavigate: () => void;
};

type AccountLinkProps = AccountNavItem & {
  collapsed: boolean;
  onNavigate?: () => void;
};

type AccountLinksProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
};

type SignOutButtonProps = {
  collapsed?: boolean;
};

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  descriptionClassName?: string;
};

type ShowcasePlace = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

type ShowcaseItemProps = {
  place: ShowcasePlace;
  className?: string;
  imageClassName?: string;
};

type AboutFact = {
  label: string;
  value: string;
};

type NightMoment = {
  time: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

type NightMomentProps = {
  moment: NightMoment;
};

type HousePromise = {
  title: string;
  description: string;
};

type AboutStoryProps = {
  cabinCount: number;
};

type AfterDarkMoment = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

type AfterDarkTabProps = {
  moment: AfterDarkMoment;
  isActive: boolean;
  onSelect: () => void;
  onFinish: () => void;
};

type FeaturedCabinCardProps = {
  cabin: Cabin;
};

type HouseStat = {
  label: string;
  value: string;
  note: string;
};

type StatCardProps = ClassNameProps & {
  stat: HouseStat;
};

type GuestNote = {
  quote: string;
  name: string;
  city: string;
  rating: number;
};

type CarouselButtonProps = {
  direction: "previous" | "next";
  label: string;
  onClick: () => void;
};

type SearchOption = {
  value: string;
  label: string;
};

type BookingFieldProps = {
  label: string;
  htmlFor: string;
  icon: IconComponent;
  children: ReactNode;
};

type FooterColumnProps = {
  title: string;
  children: ReactNode;
};

type EmptyStateProps = {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  drawing?: ReactNode;
};

type NotFoundViewProps = {
  title: string;
  message: string;
  href: string;
  label: string;
};

type PageLoaderProps = {
  message?: string;
};

type LoadingDotsProps = {
  label: string;
};

type FogCloudProps = {
  x: number;
  y: number;
  scale?: number;
};

type DrawingProps = ClassNameProps & { clouded?: boolean };

type CabinNumberProps = ClassNameProps & { name: string };

type CabinPriceProps = ClassNameProps & {
  regularPrice: number;
  discount: number;
};

type CabinCardProps = {
  cabin: Cabin;
  eager?: boolean;
  autoplayMs?: number;
  searchQuery?: string;
};

type CabinListProps = {
  cabins: Cabin[];
  searchQuery?: string;
  isSearching?: boolean;
};

type FieldProps = {
  label: string;
  htmlFor?: string;
  required?: boolean;
  aside?: ReactNode;
  children: ReactNode;
};

type ReservationCardProps = {
  booking: Reservation;
};

type ReservationActionsProps = {
  booking: Reservation;
  isDetailPage?: boolean;
};

type ReservationFactProps = {
  label: string;
  children: ReactNode;
};

type StayTagProps = {
  booking: Pick<Reservation, "status" | "startDate" | "endDate">;
};

type SearchParamValue = string | string[] | undefined;

type CabinsPageProps = {
  searchParams: Promise<{ from?: SearchParamValue; to?: SearchParamValue; guests?: SearchParamValue }>;
};

type CabinPageProps = {
  params: Promise<{ cabinId: string }>;
};

type EditReservationPageProps = {
  params: Promise<{ bookingId: string }>;
};

type BookingPageProps = EditReservationPageProps;

type AuthPageProps = {
  searchParams: Promise<{
    callbackUrl?: SearchParamValue;
    confirmed?: SearchParamValue;
    error?: SearchParamValue;
    closed?: SearchParamValue;
  }>;
};

type ErrorPageProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

type BookingStatus = "unconfirmed" | "checked-in" | "checked-out";

type Cabin = {
  id: number;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string | null;
  image: string;
  images: string[] | null;
  amenities: string[] | null;
  bedType: string | null;
  size: number | null;
};

type Settings = {
  minBookingLength: number;
  maxBookingLength: number;
  maxGuestsPerBooking: number;
  breakfastPrice: number;
  checkInTime: string;
  checkOutTime: string;
  acceptOnlineBookings: boolean;
  bookingWindowDays: number;
};

type BookedRange = {
  start_date: string;
  end_date: string;
};

type Guest = {
  id: number;
  fullName: string;
  email: string;
  nationality: string | null;
  nationalID: string | null;
  countryFlag: string | null;
};

type ReviewStatus = "pending" | "approved" | "hidden";

type OwnReview = {
  id: number;
  bookingId: number;
  rating: number;
  body: string;
  status: ReviewStatus;
};

type PublishedReview = {
  id: number;
  rating: number;
  body: string;
  created_at: string;
  guest_name: string;
  nationality: string | null;
  country_flag: string | null;
  cabin_id: number;
  cabin_name: string;
};

type ReviewInput = {
  bookingId: number;
  rating: number;
  body: string;
};

type Reservation = {
  id: number;
  review: OwnReview | null;
  created_at: string;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  cabinPrice: number;
  extrasPrice: number;
  totalPrice: number;
  status: BookingStatus;
  hasBreakfast: boolean;
  isPaid: boolean;
  observations: string | null;
  arrivalTime: string | null;
  checkedInOnlineAt: string | null;
  cabinId: number;
  cabins: Pick<Cabin, "id" | "name" | "image" | "maxCapacity" | "regularPrice" | "discount">;
};

type CheckInRow = {
  id: number;
  arrivalTime: string | null;
  checkedInOnlineAt: string | null;
};

type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string };

type FormState = {
  values?: Record<string, string>;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  notice?: string;
  redirectTo?: string;
};

type ReservationInput = {
  cabinId: number;
  startDate: string;
  endDate: string;
  numGuests: number;
  hasBreakfast: boolean;
  observations: string;
};

type ReservationUpdate = ReservationInput & { bookingId: number };

type CountryOption = {
  code: string;
  name: string;
  region: string;
};

type AmenityOption = {
  value: string;
  label: string;
  hint: string;
  icon: IconComponent;
};

type PriceBreakdown = {
  nights: number;
  nightlyPrice: number;
  cabinPrice: number;
  extrasPrice: number;
  totalPrice: number;
};

type StayRange = {
  from?: Date;
  to?: Date;
};

type FaqItem = {
  question: string;
  answer: string;
};

type ConfirmDialogProps = {
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  pendingLabel: string;
  tone?: "default" | "destructive";
  onConfirm: () => void | Promise<void>;
};

type AuthShellProps = ChildrenProps & {
  image: string;
  quote: string;
};

type AuthHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type AuthUrlToastProps = {
  message?: string;
  tone: "error" | "success";
};

type EmailSentProps = {
  email: string;
  callbackUrl: string;
  onRestart: () => void;
};

type ResetLinkSentProps = {
  email: string;
  onRestart: () => void;
};

type SignupFormProps = AuthFormProps & {
  onRestart: () => void;
};

type AuthFormProps = {
  callbackUrl: string;
};

type FormMessageProps = {
  tone?: "error" | "notice";
  children: ReactNode;
};

type FieldErrorProps = {
  errors?: string[];
};

type SubmitButtonProps = {
  isPending: boolean;
  disabled?: boolean;
  pendingLabel: string;
  children: ReactNode;
  className?: string;
};

type UserAvatarProps = ClassNameProps & {
  name: string;
  image?: string | null;
};

type CountrySelectProps = {
  name: string;
  id: string;
  defaultCode?: string;
};

type ProfileFormProps = {
  guest: Guest | null;
  name: string;
  email: string;
};

type ReservationListProps = {
  initialReservations: Reservation[];
};

type ImageCarouselProps = {
  images: string[];
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  showCount?: boolean;
  autoplayMs?: number;
};

type ImageCarouselArrowProps = {
  direction: "previous" | "next";
  onClick: () => void;
};

type CabinAmenitiesProps = {
  amenities: string[];
};

type HouseRulesProps = {
  settings: Settings;
};

type CabinBookingProps = {
  cabin: Cabin;
  settings: Settings;
};

type StayCalendarProps = {
  range: StayRange;
  booked: BookedRange[];
  settings: Settings;
  onChange: (range: StayRange) => void;
};

type GuestCountSelectProps = {
  id: string;
  max: number;
  value: number;
  onChange: (value: number) => void;
  triggerClassName?: string;
};

type PriceSummaryProps = {
  breakdown: PriceBreakdown;
  numGuests: number;
  hasBreakfast: boolean;
};

type StayForm = {
  range: StayRange;
  setRange: (range: StayRange) => void;
  numGuests: number;
  setNumGuests: (value: number) => void;
  hasBreakfast: boolean;
  setHasBreakfast: (value: boolean) => void;
  observations: string;
  setObservations: (value: string) => void;
};

type ReservationPanelProps = {
  lead?: ReactNode;
  idPrefix: string;
  cabin: Pick<Cabin, "maxCapacity" | "regularPrice" | "discount">;
  settings: Settings;
  form: StayForm;
  booked: BookedRange[];
  isLoadingDates: boolean;
  action: ReactNode;
};

type StayDateTileProps = {
  label: string;
  date?: Date;
  hint: string;
  isActive: boolean;
};

type NightsDividerProps = ClassNameProps & {
  nights: number;
};

type EditReservationFormProps = {
  reservation: Reservation;
  settings: Settings;
};

type NextStayCardProps = {
  reservation: Reservation;
};

type AccountStatProps = {
  label: string;
  value: string;
};

type BreakfastToggleProps = {
  id: string;
  checked: boolean;
  price: number;
  onChange: (value: boolean) => void;
};

type SupabaseTokens = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
};

type HouseRuleItem = {
  label: string;
  value: string;
  icon: IconComponent;
};

type CabinFactItem = {
  label: string;
  value: string;
  unit?: string;
  icon: IconComponent;
};

type CabinFactsProps = {
  facts: CabinFactItem[];
  className?: string;
};

type CabinOverviewProps = {
  cabin: Cabin;
  settings: Settings;
  image: string;
};

type CabinComfortsProps = {
  cabin: Cabin;
  settings: Settings;
};

type StayTicketProps = {
  cabin: Cabin;
  settings: Settings;
};

type TicketTimeProps = {
  label: string;
  time: string;
  note: string;
  align?: "start" | "end";
};

type CabinPromise = {
  title: string;
  description: string;
  icon: IconComponent;
};

type CabinAmenityIconsProps = {
  amenities: string[] | null;
};

type AmenityTooltipProps = ChildrenProps & {
  label: string;
  hint: string;
};

type MoonRatingProps = ClassNameProps & {
  rating: number;
};

type MoonRatingInputProps = {
  value: number;
  onChange: (value: number) => void;
};

type ReviewDialogProps = {
  booking: Reservation;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type ReviewPromptProps = {
  booking: Reservation;
};

type CabinReviewsProps = {
  cabinId: number;
};

type ReviewCardProps = {
  review: PublishedReview;
};

type GuestNotesProps = {
  notes: GuestNote[];
};

type CabinSearch = {
  from: string | null;
  to: string | null;
  guests: number | null;
};

type StaySearchVariant = "header" | "hero" | "bar";

type StaySearchProps = {
  variant: StaySearchVariant;
  initial?: CabinSearch;
};

type SearchDatesFieldProps = {
  variant: StaySearchVariant;
  range: StayRange;
  onChange: (range: StayRange) => void;
};

type GuestStepperProps = {
  variant: StaySearchVariant;
  value: number;
  onChange: (value: number) => void;
};

type SearchSummaryProps = {
  search: CabinSearch;
  count: number;
};

type CabinBookingFormProps = CabinBookingProps & {
  initial: CabinSearch;
};

type SaveCabinButtonProps = {
  cabinId: number;
  cabinName: string;
  variant?: "overlay" | "outline";
};

type SavedCabinListProps = {
  cabins: Cabin[];
  initialIds: number[];
};

type ToggleSavedInput = {
  cabinId: number;
  save: boolean;
};

type ToggleSavedVariables = ToggleSavedInput & {
  cabinName: string;
};

type TimelineState = "done" | "current" | "upcoming";

type TimelineStep = {
  title: string;
  detail: string;
  state: TimelineState;
  action?: NavItem;
};

type StayTimelineProps = {
  steps: TimelineStep[];
};

type TimelineMarkerProps = {
  state: TimelineState;
};

type StayReceiptProps = {
  reservation: Reservation;
  guestName: string;
};

type ReceiptLineProps = {
  label: string;
  detail?: string;
  amount: number;
};

type ConfirmedStayProps = {
  reservation: Reservation;
  settings: Settings;
};

type NextStepItem = {
  title: string;
  description: string;
  icon: IconComponent;
};

type CheckInFormProps = {
  reservation: Reservation;
  guest: Guest | null;
  settings: Settings;
};

type CheckInInput = {
  bookingId: number;
  arrivalTime: string;
  countryCode: string;
  nationalID: string;
};

type ContactFormProps = {
  name: string;
  email: string;
  stays: SearchOption[];
};

type ContactFormWithRestartProps = ContactFormProps & {
  onRestart: () => void;
};

type ContactDetailsProps = {
  settings: Settings;
};

type ContactSentProps = {
  email: string;
  onRestart: () => void;
};

type ContactDetail = {
  label: string;
  value: string;
  icon: IconComponent;
};

type ChangePasswordFormProps = {
  hasPassword: boolean;
};

type RecoveryTokens = { accessToken: string; refreshToken: string; email: string | null };

type RecoveryLink = RecoveryTokens | { error: string } | null;

type ResetPasswordFieldsProps = {
  link: RecoveryTokens;
};

type AuthFooterLinkProps = {
  question: string;
  href: string;
  label: string;
};

type SettingsSectionProps = ChildrenProps & {
  title: string;
  description: string;
  tone?: "default" | "destructive";
};

type ForgotPasswordFormProps = {
  onRestart: () => void;
};

type ResultsScrollProps = {
  query: string;
};

type SectionLinkProps = ClassNameProps & ChildrenProps & {
  href: string;
};

type ReceiptEntry = {
  date: string;
  description: string;
  amount: number;
};

type LetterpressReceiptProps = {
  reservation: Reservation;
  settings: Settings;
  guestName: string;
  nationality: string | null;
};

type ReceiptDateProps = {
  label: string;
  date: string;
  note: string;
  align: "start" | "end";
};
