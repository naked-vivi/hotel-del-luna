import { CABIN_IMAGES_URL } from "@/app/_lib/constants";

export const HERO_COPY = {
  eyebrow: "Open dusk till dawn",
  title: "A quiet place to spend the night.",
  description:
    "Wooden cabins among the pines, a still lake that holds the moon, and a front desk that stays awake all night. Check in at dusk. We will keep the lamps lit.",
};

export const CAPACITY_CHOICES = [
  { value: "small", label: "1 – 3 guests" },
  { value: "medium", label: "4 – 7 guests" },
  { value: "large", label: "8 – 12 guests" },
];

export const SHOWCASE_PLACES: ShowcasePlace[] = [
  {
    title: "The lake deck",
    description: "Lanterns along the water and a blanket on every chair. The best seat for watching the moon rise.",
    image: `${CABIN_IMAGES_URL}/cabin-005.jpg`,
    alt: "A tall A-frame lounge with windows facing the mountains",
  },
  {
    title: "The fire pit",
    description: "Wood stacked by the night staff before dusk. Stay as long as the fire does.",
    image: "/about-1.jpg",
    alt: "Guests around a fire pit in front of a lit cabin in the snow",
  },
  {
    title: "The reading room",
    description: "A deep chair, a brass lamp and a window on the forest. Borrow any book and take it back to your cabin.",
    image: `${CABIN_IMAGES_URL}/cabin-008.jpg`,
    alt: "A lounge with leather chairs around a stone fireplace",
  },
];

export const AFTER_DARK_MOMENTS: AfterDarkMoment[] = [
  {
    title: "Lantern suppers",
    description: "Dinner is served at one long table under the pines, from eight until the candles burn low.",
    image: `${CABIN_IMAGES_URL}/cabin-006.jpg`,
    alt: "A long wooden dining table set beneath tall cabin windows",
  },
  {
    title: "The lake sauna",
    description: "A wood-fired sauna at the end of the jetty, warm from dusk. The lake is there when you need it.",
    image: `${CABIN_IMAGES_URL}/cabin-003.jpg`,
    alt: "A wooden cabin room with a stove and windows on the trees",
  },
  {
    title: "Moonlit walks",
    description: "A lantern path through the forest, marked for night walkers. Ask the desk for a map and a flask of tea.",
    image: `${CABIN_IMAGES_URL}/cabin-007.jpg`,
    alt: "A cabin interior with tall windows looking onto the forest",
  },
];

export const FEATURED_CABINS: FeaturedCabin[] = [
  {
    name: "001",
    description: "A cabin for two with a fireplace, a king bed and a hot tub on the deck.",
    image: `${CABIN_IMAGES_URL}/cabin-001.jpg`,
    maxCapacity: 2,
    bedType: "King",
    size: 35,
    regularPrice: 250,
    discount: 0,
  },
  {
    name: "002",
    description: "Tall windows on the forest, a deep bath, and a deck made for slow evenings.",
    image: `${CABIN_IMAGES_URL}/cabin-002.jpg`,
    maxCapacity: 2,
    bedType: "King",
    size: 38,
    regularPrice: 350,
    discount: 25,
  },
  {
    name: "003",
    description: "Room for four, a wood stove, and a kitchen for long breakfasts.",
    image: `${CABIN_IMAGES_URL}/cabin-003.jpg`,
    maxCapacity: 4,
    bedType: "King + twin beds",
    size: 55,
    regularPrice: 300,
    discount: 0,
  },
  {
    name: "004",
    description: "A family cabin by the trees, with a spa bathroom and a forest view.",
    image: `${CABIN_IMAGES_URL}/cabin-004.jpg`,
    maxCapacity: 4,
    bedType: "King + twin beds",
    size: 60,
    regularPrice: 500,
    discount: 50,
  },
  {
    name: "006",
    description: "Six guests, three bedrooms, and a deck that catches the last light.",
    image: `${CABIN_IMAGES_URL}/cabin-006.jpg`,
    maxCapacity: 6,
    bedType: "Multiple bedrooms",
    size: 90,
    regularPrice: 800,
    discount: 100,
  },
  {
    name: "007",
    description: "A cabin for eight, with the mountains on one side and the forest on the other.",
    image: `${CABIN_IMAGES_URL}/cabin-007.jpg`,
    maxCapacity: 8,
    bedType: "Multiple bedrooms",
    size: 120,
    regularPrice: 600,
    discount: 100,
  },
];

export const HOUSE_STATS: HouseStat[] = [
  { label: "Cabins among the trees", value: "08", note: "Each with its own number and its own key." },
  { label: "Guest rating", value: "4.9", note: "Average from guests who stayed last season." },
  { label: "Returning guests", value: "32%", note: "Nearly one in three has stayed with us before." },
];

export const HOUSE_IMAGES = [
  { image: `${CABIN_IMAGES_URL}/cabin-002.jpg`, alt: "A cabin living room with a wood stove and tall windows" },
  { image: `${CABIN_IMAGES_URL}/cabin-004.jpg`, alt: "A warm wooden cabin interior with soft evening light" },
];

export const GUEST_NOTES: GuestNote[] = [
  {
    quote: "We arrived after dark and the lamps were already lit. It felt like the house had been waiting for us.",
    name: "Thiri Aung",
    city: "Yangon",
  },
  {
    quote: "The quietest three nights I have had in years. I left the fire pit only to sleep.",
    name: "Nattapong Srisuk",
    city: "Chiang Mai",
  },
  {
    quote: "They remembered how we take our tea from our last visit. Small things, done well.",
    name: "Ei Mon Kyaw",
    city: "Mandalay",
  },
  {
    quote: "Watching the moon come up over the lake from the deck was worth the whole trip.",
    name: "Pimchanok Rattanakul",
    city: "Bangkok",
  },
];

export const CLOSING_COPY = {
  eyebrow: "Reservations",
  title: "Stay the night",
  description: "The front desk is open from dusk till dawn. Choose a cabin and we will hold it for you.",
  image: "/bg.png",
  alt: "A lit wooden cabin beside a still lake at dusk",
};

export const FOOTER_VISIT_NOTES = ["Check-in from 15:00", "Check-out by 11:00", "The front desk is open all night"];
