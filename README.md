# Vinayak Stationery and Gifts Shop

Official storefront website for **Vinayak Stationery and Gifts Shop** — a 5.0★-rated neighbourhood store in Sector 14, Kopar Khairane, Navi Mumbai.

**Live Site:** https://vinayak-stationery-gift-shop.vercel.app

## Features

- **Editorial Storefront (`/`):** Responsive single-page storefront featuring a sticky navigation header, hero section with trust badges and direct WhatsApp/Maps CTAs, customer reviews, and a store visit section.
- **24-Item Product Catalog:** Filterable by category (`All`, `Stationery`, `Gifts`, `Cosmetics`, `Games`) with live item counts, instant client-side search across product names, subcategories, descriptions, and brands, and per-category pastel theming.
- **Product Detail Modal:** Accessible modal (`Escape` to close, focus restoration) displaying product highlights, available brands, a pre-filled WhatsApp price/order enquiry link, and a **`+ Add to Quick-List`** action.
- **WhatsApp Quick-List Builder:** Ruled-notepad order builder (`3–600` characters) synced with product modals, optional customer name, order preference selector, input sanitization, hidden anti-spam honeypot, and 3-second submission cooldown.
- **Customer Reviews & Store Locator:** Featured and secondary 5-star Google reviews, storefront exterior photo, embedded Google Maps preview, one-click address copy, store hours, and direct phone, email, and Instagram links.
- **Legal & Compliance Pages:** Dedicated `/privacy-policy` (DPDP Act 2023 aligned) and `/terms` pages, plus a custom `404` page.
- **Privacy-First Analytics & SEO:** Opt-in cookie consent banner (`localStorage`) gating `@vercel/analytics` and optional Google Analytics 4 (`NEXT_PUBLIC_GA_ID`), dynamic `opengraph-image`, `sitemap.xml`, `robots.txt`, and security headers in `next.config.ts`.

## Product Catalog Categories (24 Items)

The catalog in `src/data/products.ts` is organized into **4 categories** with **6 items each**:

| Category | Items | Examples |
| --- | --- | --- |
| **Stationery** | 6 | Spiral & long notebooks, gel/ball/fountain pen combos, art & painting kits, scientific & desk calculators, office files & desk essentials, geometry box & exam board sets |
| **Gifts** | 6 | Birthday & anniversary hampers, insulated sippers & ceramic mugs, LED photo frames & showpieces, kids return gift combos, plush toys & keychains, gift wrap, bags & greeting cards |
| **Cosmetics** | 6 | Perfumes & body spray gift sets, daily face wash & moisturizers, kajal/lip balm/compact/nail enamel, hair serum & shampoo range, men's grooming & beard care, sheet masks & travel pouches |
| **Games** | 6 | UNO & playing card decks, Monopoly/Business/board games, cricket bat/ball/stumps sets, badminton racket & shuttlecock pairs, Rubik's cubes & STEM puzzles, carrom boards & outdoor toys |

## WhatsApp Quick-List Ordering Flow

The site uses a zero-backend, WhatsApp-first ordering flow instead of a traditional cart or checkout:

1. **Browse & Select:** Customers can click **Order** on any product card for an instant pre-filled WhatsApp enquiry, or open **Details** to inspect brands and highlights and click **`+ Add to Quick-List`**.
2. **Build the List:** Selected items are appended as `1x <Product Name>` into the **My Shopping & Print Note** notepad (`QuickListContext` + `QuickListBuilder`), where customers can freely edit quantities or add custom items (e.g., B&W or Colour Xerox requests).
3. **Choose Preference & Send:** Customers optionally enter their name, choose an order preference (**Free Home Delivery**, **Store Pickup**, or **Price & Stock Check**), and submit to open WhatsApp (`https://wa.me/918879443068`) with the formatted item list ready to send.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) with `Fraunces` & `Plus Jakarta Sans` via `next/font/google`
- **Icons:** [Lucide React](https://lucide.dev/)
- **Analytics:** `@vercel/analytics` + optional GA4
- **Linting:** ESLint 9 (`eslint-config-next`)
- **Deployment:** [Vercel](https://vercel.com/)

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

### Optional Environment Variables

- `NEXT_PUBLIC_SITE_URL` — Canonical base URL for metadata, `sitemap.xml`, and `robots.txt` (defaults to `https://vinayak-stationery-gift-shop.vercel.app`).
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 measurement ID (loaded only after cookie consent).
