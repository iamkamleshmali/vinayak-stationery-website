export const STORE_INFO = {
  name: "Vinayak Stationery and Gifts Shop",
  shortName: "Vinayak Stationery & Gifts",
  brandWordmark: "Vinayak",
  brandSubtitle: "Stationery • Gifts • Care",
  rating: "5.0",
  reviewCount: "266+ Reviews on Google",
  reviewBadgeText: "5.0 ★ Rated (266+ Google Reviews) • Sector 14, Kopar Khairane",
  address:
    "104/5, Kopar Khairane Rd, Sector 14, Kopar Khairane, Navi Mumbai, Maharashtra 400709",
  shortAddressBadge: "104/5, Sector 14, Kopar Khairane • Serving Navi Mumbai",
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
  | "Toys, Games & More";

export const COLLECTION_TABS: CollectionCategory[] = [
  "All",
  "Stationery & Xerox",
  "Gifts & Hampers",
  "Cosmetics & Care",
  "Toys, Games & More",
];

export interface CollectionItem {
  id: string;
  title: string;
  category: Exclude<CollectionCategory, "All">;
  tag: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  editorialKind?: "stationery" | "jewellery-sports";
  whatsappPrompt: string;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "gifts-mugs",
    title: "Gifts, Mugs & Tumblers",
    category: "Gifts & Hampers",
    tag: "Curated Gifting",
    description:
      "Thoughtful keepsakes, everyday tumblers, and ready-to-gift hampers wrapped with care for birthdays, festivals, and return favours.",
    highlights: [
      "Insulated tumblers & sippers",
      "Panda & Hello Kitty mugs",
      "LED study lamps",
      "Birthday, return gifts & festive hampers",
    ],
    image: "/images/gifts-collection.jpg",
    imageAlt:
      "Curated mugs, insulated tumblers, LED study lamps and gift articles at Vinayak Stationery and Gifts Shop",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to check options and prices for Gifts, Mugs & Tumblers.",
  },
  {
    id: "cosmetics-care",
    title: "Cosmetics, Perfumes & Personal Care",
    category: "Cosmetics & Care",
    tag: "Fragrance & Beauty",
    description:
      "Trusted everyday personal care, long-lasting fragrances, skincare staples, and authentic makeup favourites for daily routines.",
    highlights: [
      "Perfumes & deodorants (Bella Vita, Wild Stone)",
      "Skincare & haircare essentials",
      "Makeup staples (Lakmé, Fit Me)",
      "Daily hygiene brands",
    ],
    image: "/images/cosmetics-care.jpg",
    imageAlt:
      "Perfumes, skincare, makeup essentials and personal care products at Vinayak Stationery and Gifts Shop",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to enquire about Cosmetics, Perfumes & Personal Care items.",
  },
  {
    id: "toys-craft",
    title: "Toys, Board Games & Art Craft",
    category: "Toys, Games & More",
    tag: "Play & Creativity",
    description:
      "Family game-night classics, creative school project kits, and hands-on art sets for young learners and hobbyists.",
    highlights: [
      "Monopoly, Sequence & Uno",
      "RC cars & educational toys",
      "Madhubani & Warli art craft kits",
      "Drawing, origami & school craft supplies",
    ],
    image: "/images/toys-craft.jpg",
    imageAlt:
      "Board games, educational toys, and art and craft kits available at Vinayak Stationery and Gifts Shop",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to check availability for Toys, Board Games & Art Craft kits.",
  },
  {
    id: "stationery-xerox",
    title: "School, Office Stationery & Xerox",
    category: "Stationery & Xerox",
    tag: "Everyday Essentials",
    description:
      "Everything students, professionals, and offices rely on—paired with crisp, fast B&W and Colour Xerox right at our Sector 14 counter.",
    highlights: [
      "Notebooks, registers & spiral pads",
      "Gel & fountain pens, files & exam boards",
      "Oreva scientific calculators",
      "B&W and Colour Xerox services",
    ],
    image: "/images/stationery-calculators.jpg",
    imageAlt:
      "Oreva OR-240MS scientific calculators, notebooks, registers and stationery shelves at Vinayak Stationery and Gifts Shop",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to enquire about School/Office Stationery or Xerox services.",
  },
  {
    id: "jewellery-sports",
    title: "Imitation Jewellery & Sports Items",
    category: "Toys, Games & More",
    tag: "Accessories & Active",
    description:
      "Versatile everyday imitation jewellery and hair accessories alongside neighbourhood favourites for outdoor and indoor play.",
    highlights: [
      "Everyday imitation jewellery",
      "Clips, bands & hair accessories",
      "Cricket & badminton gear",
      "Indoor sports essentials",
    ],
    editorialKind: "jewellery-sports",
    whatsappPrompt:
      "Hi Vinayak Stationery! I would like to check Imitation Jewellery & Sports Items.",
  },
];

export interface CustomerReview {
  id: string;
  author: string;
  context: string;
  quote: string;
  rating: number;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-1",
    author: "Sneha Kulkarni",
    context: "Sector 14, Kopar Khairane",
    quote:
      "My go-to store in Sector 14 for everything from kids' school registers and art craft kits to last-minute birthday gifts and Bella Vita perfumes. Always polite and well-stocked.",
    rating: 5,
  },
  {
    id: "review-2",
    author: "Rohan Deshmukh",
    context: "Local Resident • Navi Mumbai",
    quote:
      "Honest pricing and super helpful staff. Whether I need urgent colour Xerox, an Oreva calculator, or a board game like Sequence for family night, they have it ready under one roof.",
    rating: 5,
  },
  {
    id: "review-3",
    author: "Priya Nair",
    context: "Verified Neighbourhood Shopper",
    quote:
      "Sent my stationery and cosmetics list on WhatsApp and got quick confirmation with free local delivery right to my building. Truly deserves every bit of their 5-star rating!",
    rating: 5,
  },
];
