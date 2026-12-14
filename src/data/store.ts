export const STORE_INFO = {
  name: "Vinayak Stationery and Gifts Shop",
  shortName: "Vinayak Stationery & Gifts",
  brandTitle: "VINAYAK",
  brandSubtitle: "STATIONERY & GIFTS SHOP",
  rating: "5.0",
  reviewCount: "266+ Reviews on Google",
  address:
    "104/5, Kopar Khairane Rd, Sector 14, Kopar Khairane, Navi Mumbai, Maharashtra 400709",
  visitBadge:
    "104/5, Sector 14, Kopar Khairane • Open Daily till 10:30 PM",
  hours: "Open Daily • Closes at 10:30 PM",
  phoneDisplay: "+91 8879443068",
  phoneHref: "tel:+918879443068",
  whatsappBase: "https://wa.me/918879443068",
  email: "vinayakstationery3068@gmail.com",
  emailHref: "mailto:vinayakstationery3068@gmail.com",
  instagramHandle: "@vinayak.stationery_",
  instagramUrl: "https://www.instagram.com/vinayak.stationery_",
  mapsUrl: "https://maps.app.goo.gl/CZAVHog9saPGWvcA9?g_st=aw",
  reviewsUrl: "https://share.google/zsULtLD2Uo1viAuMj",
  heroWhatsAppUrl:
    "https://wa.me/918879443068?text=Hi%20Vinayak%20Stationery!%20I%20would%20like%20to%20enquire%20about%20some%20items:",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return STORE_INFO.whatsappBase;
  return `${STORE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export type CollectionCategory =
  | "All"
  | "Stationery & Xerox"
  | "Gifts & Hampers"
  | "Cosmetics & Care"
  | "Toys & Lifestyle";

export const COLLECTION_TABS: CollectionCategory[] = [
  "All",
  "Stationery & Xerox",
  "Gifts & Hampers",
  "Cosmetics & Care",
  "Toys & Lifestyle",
];

export type IllustrationKey = "stationery" | "gifts" | "cosmetics" | "toys";

export interface CollectionItem {
  id: string;
  title: string;
  category: Exclude<CollectionCategory, "All">;
  tag: string;
  description: string;
  highlights: string[];
  surfaceBg: string;
  badgeBg: string;
  illustration: IllustrationKey;
  whatsappPrompt: string;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "stationery-xerox",
    title: "Stationery & Xerox",
    category: "Stationery & Xerox",
    tag: "School, Office & Print",
    description:
      "Notebooks, registers, smooth gel & fountain pens, Oreva scientific calculators, files, exam boards, plus crisp B&W & Colour Xerox.",
    highlights: [
      "A4 registers, spiral pads & school notebooks",
      "Gel, fountain pens, files & exam boards",
      "Oreva scientific calculators & geometry sets",
      "Fast B&W and Colour Xerox counter",
    ],
    surfaceBg: "#EEF3F0",
    badgeBg: "#DFEAE3",
    illustration: "stationery",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to enquire about Stationery or Xerox services.",
  },
  {
    id: "gifts-hampers",
    title: "Gifts & Hampers",
    category: "Gifts & Hampers",
    tag: "Curated Gifting",
    description:
      "Insulated tumblers, cute Panda & Hello Kitty mugs, LED study lamps, birthday & return gifts, and festive hampers wrapped with care.",
    highlights: [
      "Insulated tumblers, sippers & flasks",
      "Panda, Hello Kitty & ceramic coffee mugs",
      "LED desk study lamps & tabletop clocks",
      "Birthday, return gifts & festive hampers",
    ],
    surfaceBg: "#F7EFE6",
    badgeBg: "#EFE1D0",
    illustration: "gifts",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to check options and prices for Gifts & Hampers.",
  },
  {
    id: "cosmetics-care",
    title: "Cosmetics & Care",
    category: "Cosmetics & Care",
    tag: "Fragrance & Beauty",
    description:
      "Long-lasting perfumes & deodorants (Bella Vita, Wild Stone), everyday skincare, haircare, makeup essentials (Lakmé, Fit Me), and hygiene staples.",
    highlights: [
      "Perfumes & deodorants (Bella Vita, Wild Stone)",
      "Skincare serums, creams & sunscreens",
      "Makeup essentials (Lakmé, Fit Me)",
      "Haircare & daily personal hygiene",
    ],
    surfaceBg: "#F9ECEB",
    badgeBg: "#F2DCDA",
    illustration: "cosmetics",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to enquire about Cosmetics & Personal Care items.",
  },
  {
    id: "toys-lifestyle",
    title: "Toys, Imitation Jewellery & Sports",
    category: "Toys & Lifestyle",
    tag: "Play, Style & Active",
    description:
      "Board games (Monopoly, Sequence, Uno), RC cars & art craft kits alongside everyday imitation jewellery, hair accessories, cricket & badminton gear.",
    highlights: [
      "Board games (Monopoly, Sequence, Uno) & RC cars",
      "Madhubani, Warli & school art craft kits",
      "Everyday imitation jewellery & hair accessories",
      "Cricket, badminton & indoor sports items",
    ],
    surfaceBg: "#F0EFF6",
    badgeBg: "#E3E1F0",
    illustration: "toys",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to check Toys, Imitation Jewellery or Sports items.",
  },
];

export interface CustomerReview {
  id: string;
  author: string;
  context: string;
  quote: string;
  rating: number;
  featured?: boolean;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-kamlesh-mali",
    author: "Kamlesh Mali",
    context: "Verified Google Review • Sector 14, Kopar Khairane",
    quote:
      "One of the best stationery and gift shops in Kopar Khairane! They have a great variety of products—from daily stationery and school/office supplies to cosmetics and gift items. The staff is polite, helpful, and the prices are very reasonable. Definitely my go-to place in Sector 14.",
    rating: 5,
    featured: true,
  },
  {
    id: "review-1",
    author: "Sneha Kulkarni",
    context: "Sector 14, Kopar Khairane",
    quote:
      "My trusted store in Sector 14 for kids' school registers, Madhubani craft kits, birthday return gifts, and Bella Vita perfumes. Always polite and well-stocked.",
    rating: 5,
  },
  {
    id: "review-2",
    author: "Rohan Deshmukh",
    context: "Local Resident • Navi Mumbai",
    quote:
      "Honest pricing and quick service. Whether I need urgent colour Xerox, an Oreva calculator, or Sequence for family game night, everything is under one roof.",
    rating: 5,
  },
  {
    id: "review-3",
    author: "Priya Nair",
    context: "Verified Neighbourhood Shopper",
    quote:
      "Sent my stationery and personal care list on WhatsApp and received quick confirmation with free local delivery right to my doorstep. Deserves all 5 stars!",
    rating: 5,
  },
];
