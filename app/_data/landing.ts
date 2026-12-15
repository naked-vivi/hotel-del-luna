import { LANDING_SECTION_IDS } from "@/app/_lib/constants";

export const HERO_COPY = {
  titleLines: ["Where the night", "comes to rest"],
  description:
    "Wooden cabins among the pines, kept warm from dusk till dawn. A still lake that holds the moon, and a front desk that stays awake until morning.",
};

export const SHOWCASE_PLACES: ShowcasePlace[] = [
  {
    title: "The lake deck",
    description: "Lanterns along the water and a blanket on every chair. The best seat for watching the moon rise.",
    image: "/images/grounds-lake-deck.jpg",
    alt: "Two lounge chairs with cream blankets on a lake deck at blue hour, lanterns glowing on the boards",
  },
  {
    title: "The fire pit",
    description: "Wood stacked by the night staff before dusk. Stay as long as the fire does.",
    image: "/images/grounds-fire-pit.jpg",
    alt: "A stone fire pit burning outside a timber cabin at blue hour, with blankets on the benches",
  },
  {
    title: "The lounge",
    description: "Deep sofas around a stone fireplace, and the pines in every window. Stay for one drink, or for the rest of the night.",
    image: "/images/grounds-lounge.jpg",
    alt: "A log lodge lounge with a stone fireplace, a wood stove and tall windows onto green pines",
  },
];

export const AFTER_DARK_MOMENTS: AfterDarkMoment[] = [
  {
    title: "Thermal pool",
    description: "A heated pool open to the night air, warm from dusk till dawn. Robes and tea wait by the steps.",
    image: "/images/after-dark-spa.jpg",
    alt: "A steaming, softly lit infinity pool below snowy peaks at night",
  },
  {
    title: "Candlelit dinners",
    description: "Dinner is served from eight at one long table, by candlelight, with the lake in every window.",
    image: "/images/after-dark-dining.jpg",
    alt: "A candlelit table by tall windows onto a stone terrace, a smooth lawn and a turquoise lake",
  },
  {
    title: "The moon bar",
    description: "A small oak bar by the window, open until the last guest goes to bed. Ask for the house tea, or something stronger.",
    image: "/images/after-dark-bar.jpg",
    alt: "A walnut and brass bar with leather stools, looking out on a stone terrace, trimmed hedges and the lake",
  },
];

export const HOUSE_STATS: HouseStat[] = [
  { label: "Cabins among the trees", value: "08", note: "Each with its own number and its own key." },
  { label: "Guest rating", value: "4.9", note: "Average from guests who stayed last season." },
  { label: "Returning guests", value: "32%", note: "Nearly one in three has stayed with us before." },
];

export const HOUSE_IMAGES = [
  { image: "/images/house-bedroom.jpg", alt: "A calm bedroom with a large window onto a misty lake and snowy pines" },
  { image: "/images/front-desk.jpg", alt: "The reception: a wooden counter and brass bell beneath a brass plaque engraved with the Hotel del Luna logo" },
];

export const CLOSING_COPY = {
  eyebrow: "Reservations",
  title: "Stay the night",
  description: "The front desk is open from dusk till dawn. Choose a cabin and we will hold it for you.",
  imageDay: "/images/reservation-day.jpg",
  altDay: "A wooden cabin by a still lake at golden hour, with pines and misty mountains",
  imageNight: "/images/reservation-night.jpg",
  altNight: "The same wooden cabin glowing by the lake under the moon",
};

export const VISIT_NOTES = ["Check-in from 15:00", "Check-out by 11:00", "The front desk is open all night"];

export const LANDING_SECTIONS: NavItem[] = [
  { name: "The grounds", href: `/#${LANDING_SECTION_IDS.grounds}` },
  { name: "After dark", href: `/#${LANDING_SECTION_IDS.afterDark}` },
  { name: "Accommodation", href: `/#${LANDING_SECTION_IDS.cabins}` },
  { name: "In numbers", href: `/#${LANDING_SECTION_IDS.house}` },
  { name: "Guest book", href: `/#${LANDING_SECTION_IDS.guestBook}` },
  { name: "Questions", href: `/#${LANDING_SECTION_IDS.faq}` },
  { name: "Reservations", href: `/#${LANDING_SECTION_IDS.reservations}` },
];

export const FEATURED_CABIN_COUNT = 3;

export function faqItemsFor(settings: Settings): FaqItem[] {
  return [
    {
      question: "What time can I check in and out?",
      answer: `Check-in is from ${settings.checkInTime} and check-out is by ${settings.checkOutTime}. The front desk is awake all night, so a late arrival is never a problem.`,
    },
    {
      question: "Do I pay when I reserve?",
      answer: "No. We hold the cabin in your name, and you settle the bill at the front desk when you arrive.",
    },
    {
      question: "Can I change or cancel my stay?",
      answer:
        "Yes. Until the day before you arrive, you can change your dates, guests or breakfast, or cancel, from your guest area. Once the front desk confirms your stay, ask them for any changes.",
    },
    {
      question: "Is breakfast included?",
      answer: `Breakfast is $${settings.breakfastPrice} per guest each morning, brought to your cabin. Add it when you reserve, or later from your guest area.`,
    },
    {
      question: "How long can I stay, and how far ahead can I book?",
      answer: `Stays run from ${settings.minBookingLength} to ${settings.maxBookingLength} nights, and you can reserve up to ${settings.bookingWindowDays} days ahead.`,
    },
    {
      question: "What is in every cabin?",
      answer:
        "Every cabin has Wi-Fi, a fireplace, a kitchen and a hot tub on its own private deck. Each cabin page lists the rest, from spa bathrooms to mountain views.",
    },
  ];
}
