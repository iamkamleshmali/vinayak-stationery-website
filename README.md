# Vinayak Stationery & Gifts Shop

**Live Website:** [https://vinayakstationery.pages.dev](https://vinayakstationery.pages.dev)

A modern digital storefront and product catalog website for **Vinayak Stationery & Gifts Shop** (Sector 14, Kopar Khairane, Navi Mumbai). Browse stationery, gifts, cosmetics, and games with direct WhatsApp ordering, free local home delivery requests, and instant store enquiries.

## Key Features

- **Digital Storefront & Neo-Brutalist Design:** Responsive zine-style layout with a dot-grid cream canvas, bold ink borders, pastel sticker accents, top marquee ticker, custom V-Monogram logo, and a mobile bottom navigation bar.
- **24-Item Product Catalog (`/products`):** 6 curated items each across **Stationery**, **Gifts**, **Cosmetics**, and **Games** (with a 6-item featured preview on `/`). Includes sticky category filter tabs with live counts, instant search (name, subcategory, description, brands), quick filter/sort (`All Items`, `Bestsellers`, `Popular`, `New`, `A–Z`), and accessible product detail modals (`Escape` to close, focus restoration).
- **WhatsApp-First Ordering Flow:** Zero-backend ordering featuring per-product **Ask on WhatsApp** links (with product photo URLs), a ruled-notepad **Quick-List Builder** (`3–600` chars, order preference selector, optional name, input sanitization, anti-spam honeypot, and 3-second cooldown), a floating WhatsApp button, and a bulk/school-book-list quote banner.
- **Live Store Status & Location:** Real-time open/closed status badge in IST (`9:00 AM – 10:30 PM`), storefront photo, embedded Google Maps preview, one-click address copy, customer reviews, and direct call/email/social links.
- **SEO, PWA & Privacy Compliance:** Static export with `sitemap.xml`, `robots.txt`, web app manifest, dynamic Open Graph & Apple icons, dedicated `/privacy-policy` and `/terms` pages, custom `404` page, and opt-in cookie consent gating analytics.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) `^15.3.2` (App Router, static export via `output: "export"`) & [React](https://react.dev/) `^19.1.0`
- **Language:** [TypeScript](https://www.typescriptlang.org/) `^5.8.3` (`strict` mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) `^4.1.0` (`@tailwindcss/postcss`) with `Plus Jakarta Sans` and `JetBrains Mono` via `next/font/google`
- **Icons:** [Lucide React](https://lucide.dev/) `^0.511.0`
- **Analytics:** `@vercel/analytics` `^2.0.1` (and optional GA4 via `NEXT_PUBLIC_GA_ID`, loaded only after cookie consent)
- **Linting:** ESLint `^9.39.5` with `eslint-config-next` `^15.5.9`
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com/)

## Local Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Generate static export
npm run lint     # Run ESLint
```

Optional environment variables: `NEXT_PUBLIC_SITE_URL` (canonical URL for metadata/links) and `NEXT_PUBLIC_GA_ID` (GA4 measurement ID).

## Contact / Store Info

- **Address:** 104/5, Kopar Khairane Rd, Sector 14, Kopar Khairane, Navi Mumbai, Maharashtra 400709
- **Hours:** Open Daily, 9:00 AM – 10:30 PM IST
- **Phone / WhatsApp:** [+91 8879443068](https://wa.me/918879443068)
- **Email:** [vinayakstationery3068@gmail.com](mailto:vinayakstationery3068@gmail.com)
- **Instagram:** [@vinayak.stationery_](https://www.instagram.com/vinayak.stationery_)
- **Google Maps:** [View Location](https://maps.app.goo.gl/CZAVHog9saPGWvcA9?g_st=aw)

## Built by

- **Portfolio:** [https://kamleshmali.pages.dev](https://kamleshmali.pages.dev)
- **GitHub:** [https://github.com/iFlexKM](https://github.com/iFlexKM)
- **Instagram:** [https://www.instagram.com/kamlesh.malii](https://www.instagram.com/kamlesh.malii)
