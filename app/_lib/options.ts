import { HeartIcon, UserIcon } from "@/app/_components/icons/icons";
import {
  AirConditioningIcon,
  BbqGrillIcon,
  CoffeeMachineIcon,
  DiningRoomIcon,
  EvChargingIcon,
  FirePitIcon,
  FireplaceIcon,
  ForestViewIcon,
  HotTubIcon,
  KitchenIcon,
  MountainViewIcon,
  PetFriendlyIcon,
  PrivateDeckIcon,
  SaunaIcon,
  SmartTvIcon,
  SpaBathIcon,
  WifiIcon,
  WorkspaceIcon,
} from "@/app/_components/icons/amenity-icons";
import { CalendarTickIcon, MoonriseIcon } from "@/app/_components/icons/nav-icons";

export const ACCOUNT_NAV: AccountNavItem[] = [
  { name: "Home", href: "/account", icon: MoonriseIcon },
  { name: "Reservations", href: "/account/reservations", icon: CalendarTickIcon },
  { name: "Saved cabins", href: "/account/saved", icon: HeartIcon },
  { name: "Guest profile", href: "/account/profile", icon: UserIcon },
];

export const AMENITY_OPTIONS: AmenityOption[] = [
  { value: "wifi", label: "Wi-Fi", hint: "Free and fast, all through the cabin.", icon: WifiIcon },
  { value: "fireplace", label: "Fireplace", hint: "Wood laid before you arrive.", icon: FireplaceIcon },
  { value: "kitchen", label: "Kitchen", hint: "Fully equipped for long breakfasts.", icon: KitchenIcon },
  { value: "hot-tub", label: "Hot tub", hint: "Warm and waiting on the deck.", icon: HotTubIcon },
  { value: "private-deck", label: "Private deck", hint: "Your own boards among the trees.", icon: PrivateDeckIcon },
  { value: "spa-bath", label: "Spa bathroom", hint: "A deep bath and a rain shower.", icon: SpaBathIcon },
  { value: "forest-view", label: "Forest view", hint: "Pines right outside the window.", icon: ForestViewIcon },
  { value: "mountain-view", label: "Mountain view", hint: "Snowy peaks from the bed.", icon: MountainViewIcon },
  { value: "dining-room", label: "Dining room", hint: "A long table for the whole group.", icon: DiningRoomIcon },
  { value: "sauna", label: "Sauna", hint: "Wood-fired, for slow evenings.", icon: SaunaIcon },
  { value: "fire-pit", label: "Fire pit", hint: "A stone pit with blankets on the benches.", icon: FirePitIcon },
  { value: "coffee-machine", label: "Coffee machine", hint: "Fresh coffee whenever you wake.", icon: CoffeeMachineIcon },
  { value: "bbq-grill", label: "BBQ grill", hint: "For dinners under the stars.", icon: BbqGrillIcon },
  { value: "smart-tv", label: "Smart TV", hint: "For the rare rainy night in.", icon: SmartTvIcon },
  { value: "air-conditioning", label: "Air conditioning", hint: "Cool on the warmest days.", icon: AirConditioningIcon },
  { value: "workspace", label: "Workspace", hint: "A quiet desk by the window.", icon: WorkspaceIcon },
  { value: "pet-friendly", label: "Pet friendly", hint: "Well-behaved dogs are welcome.", icon: PetFriendlyIcon },
  { value: "ev-charging", label: "EV charging", hint: "Charge your car while you sleep.", icon: EvChargingIcon },
];
