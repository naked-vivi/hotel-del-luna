import { BedIcon, CalendarIcon, UserIcon, UsersIcon } from "@/app/_components/icons/icons";
import { CalendarTickIcon, MoonriseIcon } from "@/app/_components/icons/nav-icons";

export const ACCOUNT_NAV: AccountNavItem[] = [
  { name: "Home", href: "/account", icon: MoonriseIcon },
  { name: "Reservations", href: "/account/reservations", icon: CalendarTickIcon },
  { name: "Guest profile", href: "/account/profile", icon: UserIcon },
];

export const SEARCH_FIELD_ICONS: Record<string, IconComponent> = {
  capacity: UsersIcon,
  nights: BedIcon,
  when: CalendarIcon,
};
