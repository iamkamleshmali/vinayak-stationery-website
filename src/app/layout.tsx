import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Vinayak Stationery and Gifts Shop | Sector 14, Kopar Khairane, Navi Mumbai",
  description:
    "5.0★ rated neighbourhood store in Kopar Khairane, Navi Mumbai for Stationery, Gift Articles, Cosmetics, Toys, Imitation Jewellery, Sports Items, and Xerox services. Free local home delivery.",
  keywords: [
    "Vinayak Stationery and Gifts Shop",
    "Stationery Kopar Khairane",
    "Gift Shop Sector 14 Kopar Khairane",
    "Xerox Kopar Khairane",
    "Cosmetics Toys Navi Mumbai",
  ],
  openGraph: {
    title: "Vinayak Stationery and Gifts Shop — Kopar Khairane, Navi Mumbai",
    description:
      "Stationery, Gifts, Cosmetics, Toys, Imitation Jewellery, Sports & Xerox under one roof. Open daily till 10:30 PM with free local home delivery.",
    type: "website",
    locale: "en_IN",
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
      className={`${fraunces.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-[#1C2523] selection:bg-[#1B3B36] selection:text-[#FAF8F5]">
        {children}
      </body>
    </html>
  );
}
