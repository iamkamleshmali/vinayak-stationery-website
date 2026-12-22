import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["500", "700", "800"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinayak-stationery-gift-shop.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Vinayak Stationery and Gifts Shop | Kopar Khairane, Navi Mumbai (5.0★)",
  description:
    "5.0★ rated neighbourhood store in Sector 14, Kopar Khairane, Navi Mumbai for Stationery, Gift Articles, Cosmetics, Toys, Imitation Jewellery, Sports Items & B&W/Colour Xerox with free local home delivery.",
  keywords: [
    "Vinayak Stationery and Gifts Shop",
    "Stationery Kopar Khairane",
    "Gift Shop Sector 14 Kopar Khairane",
    "Xerox Kopar Khairane Navi Mumbai",
    "Cosmetics and Toys Kopar Khairane",
    "Return Gifts Navi Mumbai",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Vinayak Stationery and Gifts Shop — Sector 14, Kopar Khairane, Navi Mumbai",
    description:
      "5.0★ (266+ Reviews) • Stationery, Gifts, Cosmetics, Toys, Imitation Jewellery, Sports & Xerox under one roof. Open daily till 10:30 PM with free local home delivery.",
    url: "/",
    siteName: "Vinayak Stationery and Gifts Shop",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vinayak Stationery and Gifts Shop | Kopar Khairane, Navi Mumbai",
    description:
      "Stationery, Gifts, Cosmetics, Toys, Sports & Xerox in Sector 14, Kopar Khairane. Send your list on WhatsApp for free local home delivery.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="zine-bg min-h-screen text-[#111111] selection:bg-[#FFE55C] selection:text-[#111111]">
        {children}
        <CookieConsent />
        <AnalyticsProvider />
      </body>
    </html>
  );
}
