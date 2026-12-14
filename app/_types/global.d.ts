type ReactNode = import("react").ReactNode;

type IconProps = import("react").SVGProps<SVGSVGElement>;
type IconComponent = import("react").ComponentType<IconProps>;

type ClassNameProps = { className?: string };
type ChildrenProps = { children: ReactNode };
type IconShellProps = IconProps & ChildrenProps;

type LogoProps = ClassNameProps & {
  tone?: "auto" | "night";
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
  number: string;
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

type FeaturedCabin = {
  name: string;
  description: string;
  image: string;
  maxCapacity: number;
  bedType: string;
  size: number;
  regularPrice: number;
  discount: number;
};

type FeaturedCabinCardProps = {
  cabin: FeaturedCabin;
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

type HeaderSearchField = {
  name: string;
  label: string;
  options: SearchOption[];
};

type HeaderSearchSelectProps = {
  field: HeaderSearchField;
};

type BookingSelectProps = {
  field: HeaderSearchField;
  id: string;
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

type CabinFactProps = {
  label: string;
  children: ReactNode;
};

type CabinCardProps = {
  cabin: import("@/app/_lib/types").Cabin;
  eager?: boolean;
};

type CabinListProps = {
  filter: string;
};

type CapacityFilter = "all" | "small" | "medium" | "large";

type FilterButtonProps = {
  filter: CapacityFilter;
  activeFilter: string;
  onClick: (filter: CapacityFilter) => void;
  children: ReactNode;
};

type TextExpanderProps = {
  children: string;
};

type FieldProps = {
  label: string;
  htmlFor?: string;
  children: ReactNode;
};

type ReservationCardProps = {
  booking: import("@/app/_lib/types").Booking;
};

type DeleteReservationProps = {
  bookingId: number;
};

type StayTagProps = {
  startDate: string;
};

type CabinsPageProps = {
  searchParams: Promise<{ capacity?: string | string[] }>;
};

type CabinPageProps = {
  params: Promise<{ cabinId: string }>;
};

type ErrorPageProps = {
  error: Error & { digest?: string };
  retry: () => void;
};
