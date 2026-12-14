export const HERO_COPY = {
  titleLines: ["Where the night", "comes to rest"],
  description:
    "Wooden cabins among the pines, kept warm from dusk till dawn. A still lake that holds the moon, and a front desk that stays awake until morning.",
};

export const HEADER_SEARCH_FIELDS: HeaderSearchField[] = [
  {
    name: "capacity",
    label: "Guests",
    options: [
      { value: "small", label: "1 – 3 guests" },
      { value: "medium", label: "4 – 7 guests" },
      { value: "large", label: "8 – 12 guests" },
    ],
  },
  {
    name: "nights",
    label: "Stay",
    options: [
      { value: "1", label: "One night" },
      { value: "2", label: "Two nights" },
      { value: "7", label: "A week" },
    ],
  },
  {
    name: "when",
    label: "When",
    options: [
      { value: "tonight", label: "Tonight" },
      { value: "weekend", label: "This weekend" },
      { value: "next-week", label: "Next week" },
    ],
  },
];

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
    description: "Low velvet sofas around the fire and the mountains in every window. Stay for one drink, or for the rest of the night.",
    image: "/images/grounds-lounge.jpg",
    alt: "A stone fireplace and velvet sofas in a double-height lounge facing snowy mountains",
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
    alt: "A candlelit oak table in a glass-walled wooden dining room by the icy lake",
  },
  {
    title: "The moon bar",
    description: "A small oak bar by the window, open until the last guest goes to bed. Ask for the house tea, or something stronger.",
    image: "/images/after-dark-bar.jpg",
    alt: "A warm oak bar with leather stools and a window onto the pines and the lake at dusk",
  },
];

export const FEATURED_CABINS: FeaturedCabin[] = [
  {
    name: "001",
    description: "A cabin for two with a fireplace, a king bed and a hot tub on the deck.",
    image: "/images/cabin-001.jpg",
    maxCapacity: 2,
    bedType: "King",
    size: 35,
    regularPrice: 250,
    discount: 0,
  },
  {
    name: "002",
    description: "Tall windows on the forest, a deep bath, and a deck made for slow evenings.",
    image: "/images/cabin-002.jpg",
    maxCapacity: 2,
    bedType: "King",
    size: 38,
    regularPrice: 350,
    discount: 25,
  },
  {
    name: "003",
    description: "Room for four, a wood stove, and a kitchen for long breakfasts.",
    image: "/images/cabin-003.jpg",
    maxCapacity: 4,
    bedType: "King + twin beds",
    size: 55,
    regularPrice: 300,
    discount: 0,
  },
  {
    name: "004",
    description: "A family cabin by the trees, with a spa bathroom and a forest view.",
    image: "/images/cabin-004.jpg",
    maxCapacity: 4,
    bedType: "King + twin beds",
    size: 60,
    regularPrice: 500,
    discount: 50,
  },
  {
    name: "006",
    description: "Six guests, three bedrooms, and a deck that catches the last light.",
    image: "/images/cabin-006.jpg",
    maxCapacity: 6,
    bedType: "Multiple bedrooms",
    size: 90,
    regularPrice: 800,
    discount: 100,
  },
];

export const HOUSE_STATS: HouseStat[] = [
  { label: "Cabins among the trees", value: "08", note: "Each with its own number and its own key." },
  { label: "Guest rating", value: "4.9", note: "Average from guests who stayed last season." },
  { label: "Returning guests", value: "32%", note: "Nearly one in three has stayed with us before." },
];

export const HOUSE_IMAGES = [
  { image: "/images/house-bedroom.jpg", alt: "A cosy wooden cabin bedroom with a lamp and a window onto snowy pines and the lake" },
  { image: "/images/front-desk.jpg", alt: "The reception: a dark marble desk before a backlit wall with the Hotel del Luna sign" },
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
  image: "/images/reservation.jpg",
  alt: "A wooden cabin glowing by a still lake under the moon, with pines and mountains",
};

export const FOOTER_VISIT_NOTES = ["Check-in from 15:00", "Check-out by 11:00", "The front desk is open all night"];
