export type ProductCategory = "Stationery" | "Gifts" | "Cosmetics" | "Games";

export type ProductBadge = "Bestseller" | "Popular" | "New" | "In Stock";

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subCategory: string;
  priceLabel: string;
  badge: ProductBadge;
  shortDescription: string;
  highlights: string[];
  brandsAvailable: string[];
  image: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Stationery",
  "Gifts",
  "Cosmetics",
  "Games",
];

export const CATEGORY_THEME: Record<
  ProductCategory,
  { surfaceBg: string; pillBg: string; pillText: string }
> = {
  Stationery: {
    surfaceBg: "#FFFDF5",
    pillBg: "#FFE55C",
    pillText: "#111111",
  },
  Gifts: {
    surfaceBg: "#FFFDF5",
    pillBg: "#FF8A80",
    pillText: "#111111",
  },
  Cosmetics: {
    surfaceBg: "#FFFDF5",
    pillBg: "#69F0AE",
    pillText: "#111111",
  },
  Games: {
    surfaceBg: "#FFFDF5",
    pillBg: "#82B1FF",
    pillText: "#111111",
  },
};

export const PRODUCTS: CatalogProduct[] = [
  // Category 1 — Stationery (6 items)
  {
    id: "st-1",
    slug: "spiral-long-notebooks-pack",
    name: "Spiral & Long Notebooks Pack",
    category: "Stationery",
    subCategory: "Notebooks & Registers",
    priceLabel: "Starting ₹55",
    badge: "Bestseller",
    shortDescription:
      "Crisp, bleed-free single-line, unruled, and spiral registers from Classmate, Navneet & Sundaram.",
    highlights: [
      "Available in A4, king-size & pocket formats",
      "70 GSM bright smooth paper for zero ink bleed",
      "Single, multi-subject spiral & practical books",
      "Bulk school & tuition packs at honest rates",
    ],
    brandsAvailable: ["Classmate", "Navneet", "Sundaram", "Youva"],
    image: "/images/products/spiral-long-notebooks-pack.webp",
  },
  {
    id: "st-2",
    slug: "gel-ball-fountain-pen-combo",
    name: "Gel, Ball & Fountain Pen Combo",
    category: "Stationery",
    subCategory: "Writing Instruments",
    priceLabel: "Starting ₹40",
    badge: "Popular",
    shortDescription:
      "Smooth-gliding everyday ball pens, waterproof gel pens, and classic fountain pens for school & gifting.",
    highlights: [
      "Smudge-resistant blue, black & red ink refills",
      "0.5mm / 0.7mm fine tips for neat exam writing",
      "Executive metal & fountain pen gift packs",
      "Value family packs & refill cartridges in stock",
    ],
    brandsAvailable: ["Reynolds", "Hauser", "Cello", "Parker"],
    image: "/images/products/gel-ball-fountain-pen-combo.webp",
  },
  {
    id: "st-3",
    slug: "art-drawing-painting-kit",
    name: "Art, Drawing & Painting Kit",
    category: "Stationery",
    subCategory: "Art & Craft",
    priceLabel: "Starting ₹149",
    badge: "Popular",
    shortDescription:
      "Vibrant oil pastels, watercolour cakes, brush pens, and thick-sheet sketchbooks for young artists.",
    highlights: [
      "Non-toxic, rich-pigment oil pastels & crayons",
      "Poster colours, acrylic sets & fine sable brushes",
      "A3 & A4 ivory drawing books & canvas pads",
      "Ideal for school art competitions & hobbyists",
    ],
    brandsAvailable: ["Camel", "Faber-Castell", "Doms", "Camlin"],
    image: "/images/products/art-drawing-painting-kit.webp",
  },
  {
    id: "st-4",
    slug: "scientific-desk-calculators",
    name: "Scientific & Desk Calculators",
    category: "Stationery",
    subCategory: "Calculators & Tech",
    priceLabel: "Starting ₹299",
    badge: "Bestseller",
    shortDescription:
      "Casio & Oreva 12-digit check-and-correct office models alongside engineering scientific calculators.",
    highlights: [
      "Dual solar & battery backup for reliable use",
      "Oreva OR-240MS & Casio scientific exam models",
      "Large tilted 12-digit GST & office desk displays",
      "1-year manufacturer warranty options available",
    ],
    brandsAvailable: ["Casio", "Oreva", "Citizen", "Orpat"],
    image: "/images/products/scientific-desk-calculators.webp",
  },
  {
    id: "st-5",
    slug: "office-files-folders-desk-essentials",
    name: "Office Files, Folders & Desk Essentials",
    category: "Stationery",
    subCategory: "Office Organization",
    priceLabel: "Starting ₹89",
    badge: "In Stock",
    shortDescription:
      "Button folders, ring binders, sticky notes, Kangaro staplers, tape dispensers, and markers.",
    highlights: [
      "A4 display books, L-folders & expandable files",
      "Heavy-duty staplers, pins & paper clips",
      "Neon sticky notes, highlighters & whiteboard markers",
      "Complete desk refills for home & Kopar Khairane offices",
    ],
    brandsAvailable: ["Solo", "Kangaro", "Oddy", "3M"],
    image: "/images/products/office-files-folders-desk-essentials.webp",
  },
  {
    id: "st-6",
    slug: "geometry-box-exam-board-set",
    name: "Geometry Box & Exam Board Set",
    category: "Stationery",
    subCategory: "Exam Essentials",
    priceLabel: "Starting ₹110",
    badge: "In Stock",
    shortDescription:
      "Precision metal compass sets, transparent exam clipboards, and board-approved clear pouches.",
    highlights: [
      "Sturdy transparent acrylic & wooden exam pads",
      "Accurate metal compass, divider, protractor & scales",
      "Board-exam compliant clear zipper stationery pouches",
      "Includes extra mechanical pencils & dust-free erasers",
    ],
    brandsAvailable: ["Classmate", "Camel", "Doms", "Faber-Castell"],
    image: "/images/products/geometry-box-exam-board-set.webp",
  },

  // Category 2 — Gifts (6 items)
  {
    id: "gf-1",
    slug: "birthday-anniversary-gift-hamper",
    name: "Birthday & Anniversary Gift Hamper",
    category: "Gifts",
    subCategory: "Curated Hampers",
    priceLabel: "Starting ₹399",
    badge: "Bestseller",
    shortDescription:
      "Ready-to-gift curated boxes combining chocolates, greeting cards, perfumes, or keepsake mugs.",
    highlights: [
      "Customisable hamper combinations for your budget",
      "Includes satin ribbon wrap & personalised note card",
      "Great for birthdays, anniversaries & housewarmings",
      "Same-day pickup or free local delivery in Sector 14",
    ],
    brandsAvailable: ["Vinayak Curated", "Ferrero / Cadbury", "Archies"],
    image: "/images/products/birthday-anniversary-gift-hamper.webp",
  },
  {
    id: "gf-2",
    slug: "insulated-sipper-ceramic-coffee-mug",
    name: "Insulated Sipper & Ceramic Coffee Mug",
    category: "Gifts",
    subCategory: "Drinkware",
    priceLabel: "Starting ₹229",
    badge: "Popular",
    shortDescription:
      "Matte vacuum-insulated stainless steel tumblers, Panda & Hello Kitty mugs, and quote coffee mugs.",
    highlights: [
      "Double-wall hot & cold insulated tumblers & flasks",
      "Cute Panda, Hello Kitty & ceramic gift-boxed mugs",
      "Leak-proof lids ideal for college, office & travel",
      "Gift-box packaging included on select models",
    ],
    brandsAvailable: ["Milton", "Cello", "Boutique Imports"],
    image: "/images/products/insulated-sipper-ceramic-coffee-mug.webp",
  },
  {
    id: "gf-3",
    slug: "led-photo-frame-desk-showpiece",
    name: "LED Photo Frame & Desk Showpiece",
    category: "Gifts",
    subCategory: "Decor & Lamps",
    priceLabel: "Starting ₹299",
    badge: "New",
    shortDescription:
      "Warm LED desk study lamps, illuminated photo frames, wall clocks, and aesthetic resin showpieces.",
    highlights: [
      "Rechargeable LED study lamps & ambient night lights",
      "Collage & rotating couple/family photo frames",
      "Resin idols, motivational desk plaques & clocks",
      "Protective bubble-wrapped gifting ready at counter",
    ],
    brandsAvailable: ["Boutique Decor", "Ajanta", "Orepat"],
    image: "/images/products/led-photo-frame-desk-showpiece.webp",
  },
  {
    id: "gf-4",
    slug: "kids-birthday-return-gift-combos",
    name: "Kids Birthday Return Gift Combos",
    category: "Gifts",
    subCategory: "Return Gifts",
    priceLabel: "Starting ₹79",
    badge: "Bestseller",
    shortDescription:
      "Budget-friendly bulk return gift sets featuring character pouches, piggy banks, lunch boxes & mini kits.",
    highlights: [
      "Special wholesale pricing for 10+ & 25+ party packs",
      "Spider-Man, Frozen, Unicorn & Barbie character themes",
      "Mix-and-match pouches, sippers, colours & piggy banks",
      "Packed neatly in colourful return gift bags on request",
    ],
    brandsAvailable: ["Disney / Marvel", "Doms", "Vinayak Party Packs"],
    image: "/images/products/kids-birthday-return-gift-combos.webp",
  },
  {
    id: "gf-5",
    slug: "soft-plush-toys-cute-keychains",
    name: "Soft Plush Toys & Cute Keychains",
    category: "Gifts",
    subCategory: "Plush & Accessories",
    priceLabel: "Starting ₹149",
    badge: "Popular",
    shortDescription:
      "Huggable teddy bears, panda & unicorn plushies, and silicone 3D bag charms & keychains.",
    highlights: [
      "Ultra-soft washable plush fabric in pastel shades",
      "Pocket-sized keychains & school-bag charms",
      "Popular picks for Valentine's, birthdays & kids",
      "Pairs effortlessly with chocolates or mugs",
    ],
    brandsAvailable: ["Dimpy", "Ultra", "Boutique Plush"],
    image: "/images/products/soft-plush-toys-cute-keychains.webp",
  },
  {
    id: "gf-6",
    slug: "gift-wrapping-bags-greeting-cards",
    name: "Gift Wrapping, Bags & Greeting Cards",
    category: "Gifts",
    subCategory: "Wrap & Cards",
    priceLabel: "Starting ₹35",
    badge: "In Stock",
    shortDescription:
      "Metallic & floral wrapping sheets, sturdy boutique gift bags, satin ribbons, and occasion cards.",
    highlights: [
      "Small, medium & jumbo designer paper gift bags",
      "Satin ribbons, pull bows & festive shagun envelopes",
      "Birthday, anniversary, thank-you & wedding cards",
      "Counter gift-wrapping service available in-store",
    ],
    brandsAvailable: ["Archies", "Hallmark", "Boutique Paper"],
    image: "/images/products/gift-wrapping-bags-greeting-cards.webp",
  },

  // Category 3 — Cosmetics (6 items)
  {
    id: "cs-1",
    slug: "perfumes-body-spray-gift-set",
    name: "Perfumes & Body Spray Gift Set",
    category: "Cosmetics",
    subCategory: "Fragrances",
    priceLabel: "Starting ₹249",
    badge: "Bestseller",
    shortDescription:
      "Long-lasting Eau de Parfum discovery sets and everyday deodorants from Bella Vita, Wild Stone & Engage.",
    highlights: [
      "Bella Vita Luxury 4×20ml perfume gift boxes",
      "Wild Stone, Fogg, Engage & Denver body sprays",
      "Fresh floral, woody, oud & aquatic fragrance notes",
      "100% genuine sealed retail packs",
    ],
    brandsAvailable: ["Bella Vita", "Wild Stone", "Engage", "Fogg"],
    image: "/images/products/perfumes-body-spray-gift-set.webp",
  },
  {
    id: "cs-2",
    slug: "daily-face-wash-moisturizer-care",
    name: "Daily Face Wash & Moisturizer Care",
    category: "Cosmetics",
    subCategory: "Skincare",
    priceLabel: "Starting ₹135",
    badge: "Popular",
    shortDescription:
      "Gentle cleansers, bright-glow creams, and SPF sunscreens from Garnier, Pond's, Nivea & Cetaphil.",
    highlights: [
      "Vitamin C, neem & charcoal daily face washes",
      "Light gel moisturizers & winter cold creams",
      "SPF 30 / SPF 50 matte & dewy sunscreens",
      "Suitable for oily, dry & sensitive skin types",
    ],
    brandsAvailable: ["Garnier", "Pond's", "Nivea", "Cetaphil"],
    image: "/images/products/daily-face-wash-moisturizer-care.webp",
  },
  {
    id: "cs-3",
    slug: "kajal-lip-balm-compact-nail-enamel",
    name: "Kajal, Lip Balm, Compact & Nail Enamel",
    category: "Cosmetics",
    subCategory: "Everyday Makeup",
    priceLabel: "Starting ₹99",
    badge: "Bestseller",
    shortDescription:
      "Smudge-proof kajal, matte lipsticks, Fit Me compacts, and glossy nail paints from Lakmé & Maybelline.",
    highlights: [
      "24-hour waterproof kajal & liquid eyeliners",
      "Nourishing tinted lip balms & matte lipsticks",
      "Oil-control pressed compacts & BB creams",
      "Trendy everyday & festive nail enamel shades",
    ],
    brandsAvailable: ["Lakmé", "Maybelline", "Elle 18", "Nivea"],
    image: "/images/products/kajal-lip-balm-compact-nail-enamel.webp",
  },
  {
    id: "cs-4",
    slug: "hair-serum-shampoo-styling-range",
    name: "Hair Serum, Shampoo & Styling Range",
    category: "Cosmetics",
    subCategory: "Hair Care",
    priceLabel: "Starting ₹145",
    badge: "In Stock",
    shortDescription:
      "Frizz-control serums, nourishing shampoos, conditioners, and hair oils from Livon, Streax & L'Oréal.",
    highlights: [
      "Silky shine serums for instant frizz taming",
      "Anti-dandruff & keratin smooth shampoo bottles",
      "Almond, coconut & herbal hair oil classics",
      "Travel sachets and full family sizes available",
    ],
    brandsAvailable: ["Livon", "Streax", "L'Oréal", "Clinic Plus"],
    image: "/images/products/hair-serum-shampoo-styling-range.webp",
  },
  {
    id: "cs-5",
    slug: "mens-grooming-beard-care-kit",
    name: "Men's Grooming & Beard Care Kit",
    category: "Cosmetics",
    subCategory: "Men's Care",
    priceLabel: "Starting ₹199",
    badge: "Popular",
    shortDescription:
      "Activated charcoal face wash, strong-hold hair wax, beard oil, deodorants, and shaving essentials.",
    highlights: [
      "Matte-finish hair wax & styling gels",
      "Refreshing aftershave, razors & shaving foam",
      "Charcoal & oil-control men's face cleansers",
      "Ideal combo for daily office & gym grooming",
    ],
    brandsAvailable: ["Wild Stone", "Set Wet", "Garnier Men", "Gillette"],
    image: "/images/products/mens-grooming-beard-care-kit.webp",
  },
  {
    id: "cs-6",
    slug: "sheet-masks-rose-water-travel-pouch",
    name: "Sheet Masks, Rose Water & Travel Pouch",
    category: "Cosmetics",
    subCategory: "Self-Care",
    priceLabel: "Starting ₹89",
    badge: "New",
    shortDescription:
      "Hydrating serum sheet masks, pure rose water toners, wet wipes, and waterproof cosmetic pouches.",
    highlights: [
      "15-minute vitamin C & hyaluronic sheet masks",
      "Pure rose water mist, cotton pads & makeup wipes",
      "Compact zip pouches for handbag & travel",
      "Easy add-on gift items under ₹199",
    ],
    brandsAvailable: ["Garnier", "Dabur Gulabari", "Mamaearth", "Lakmé"],
    image: "/images/products/sheet-masks-rose-water-travel-pouch.webp",
  },

  // Category 4 — Games (6 items)
  {
    id: "gm-1",
    slug: "uno-classic-playing-card-decks",
    name: "UNO & Classic Playing Card Decks",
    category: "Games",
    subCategory: "Card Games",
    priceLabel: "Starting ₹149",
    badge: "Bestseller",
    shortDescription:
      "Official-style UNO, UNO Flip, Phase 10, and durable plastic waterproof playing card decks.",
    highlights: [
      "Classic UNO & UNO Flip family card packs",
      "100% waterproof plastic-coated playing cards",
      "Pocket-sized fun for picnics, travel & parties",
      "Great budget gift for kids & college groups",
    ],
    brandsAvailable: ["Mattel UNO", "Parksons", "Royal Cards"],
    image: "/images/products/uno-classic-playing-card-decks.webp",
  },
  {
    id: "gm-2",
    slug: "monopoly-business-board-games",
    name: "Monopoly, Business & Board Games",
    category: "Games",
    subCategory: "Board Games",
    priceLabel: "Starting ₹299",
    badge: "Bestseller",
    shortDescription:
      "Monopoly, Sequence, Business, Magnetic Chess, Ludo, and Snakes & Ladders for family game nights.",
    highlights: [
      "Sequence, Monopoly, Catan & Plot 4 in stock",
      "Foldable magnetic chess boards & Ludo sets",
      "Classic Indian Business & Housie Tambola",
      "Sturdy laminated boards built for years of play",
    ],
    brandsAvailable: ["Hasbro", "Funskool", "Zephyr", "Sterling"],
    image: "/images/products/monopoly-business-board-games.webp",
  },
  {
    id: "gm-3",
    slug: "cricket-bat-tennis-ball-stumps-set",
    name: "Cricket Bat, Tennis Ball & Stumps Set",
    category: "Games",
    subCategory: "Cricket Gear",
    priceLabel: "Starting ₹249",
    badge: "Popular",
    shortDescription:
      "Junior & full-size gully cricket bats, heavy Cosco/Vicky tennis balls, and plastic wicket sets.",
    highlights: [
      "Lightweight popular-willow & durable plastic bats",
      "Heavy & light red/yellow tennis cricket balls",
      "4-stump & 3-stump sets with bails & stand",
      "Grip tape & junior kit options available",
    ],
    brandsAvailable: ["Cosco", "Vicky", "Nivia", "MRF / SG Style"],
    image: "/images/products/cricket-bat-tennis-ball-stumps-set.webp",
  },
  {
    id: "gm-4",
    slug: "badminton-racket-shuttlecock-pair",
    name: "Badminton Racket & Shuttlecock Pair",
    category: "Games",
    subCategory: "Racquet Sports",
    priceLabel: "Starting ₹299",
    badge: "Popular",
    shortDescription:
      "Lightweight twin badminton rackets with cover bag and high-durability nylon or feather shuttlecocks.",
    highlights: [
      "Paired rackets with zippered shoulder cover",
      "Low-tension & mid-tension frames for easy swings",
      "Yonex Mavis-style nylon & feather shuttle tubes",
      "Suitable for society courts & evening fitness",
    ],
    brandsAvailable: ["Yonex", "Cosco", "Nivia", "Silver's"],
    image: "/images/products/badminton-racket-shuttlecock-pair.webp",
  },
  {
    id: "gm-5",
    slug: "rubiks-cube-puzzles-brain-teasers",
    name: "Rubik's Cube, Puzzles & Brain Teasers",
    category: "Games",
    subCategory: "Puzzles & STEM",
    priceLabel: "Starting ₹120",
    badge: "New",
    shortDescription:
      "Stickerless MoYu 3×3 speed cubes, wooden abacus, jigsaw puzzles, and Brainvita memory games.",
    highlights: [
      "Smooth corner-cutting MoYu 3×3 & 2×2 speed cubes",
      "Educational jigsaw maps, alphabet & number puzzles",
      "Classic Brainvita, tangram & logic games",
      "Builds focus & problem-solving away from screens",
    ],
    brandsAvailable: ["MoYu", "Rubik's", "Frank", "Skillmatics"],
    image: "/images/products/rubiks-cube-puzzles-brain-teasers.webp",
  },
  {
    id: "gm-6",
    slug: "carrom-board-skipping-rope-outdoor-toys",
    name: "Carrom Board, Skipping Rope & Outdoor Toys",
    category: "Games",
    subCategory: "Indoor & Active",
    priceLabel: "Starting ₹179",
    badge: "In Stock",
    shortDescription:
      "Smooth-surface carrom boards, acrylic coins & strikers, speed skipping ropes, and RC toy cars.",
    highlights: [
      "Carrom boards, tournament coins, striker & boric powder",
      "Adjustable skipping ropes & hand-grip trainers",
      "3D RC racing cars, flying spinners & frisbees",
      "Fun active options for kids & weekend family time",
    ],
    brandsAvailable: ["Precise", "Cosco", "Nivia", "Stag"],
    image: "/images/products/carrom-board-skipping-rope-outdoor-toys.webp",
  },
];
