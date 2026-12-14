import { UserIcon } from "@/app/_components/icons/icons";
import { CalendarTickIcon, MoonriseIcon } from "@/app/_components/icons/nav-icons";

export const ACCOUNT_NAV: AccountNavItem[] = [
  { name: "Home", href: "/account", icon: MoonriseIcon },
  { name: "Reservations", href: "/account/reservations", icon: CalendarTickIcon },
  { name: "Guest profile", href: "/account/profile", icon: UserIcon },
];
