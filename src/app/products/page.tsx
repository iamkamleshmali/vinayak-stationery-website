import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DoodlePattern from "@/components/DoodlePattern";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBottomNav from "@/components/MobileBottomNav";
import ProductCatalog from "@/components/ProductCatalog";
import { QuickListProvider } from "@/components/QuickListContext";
import TopMarquee from "@/components/TopMarquee";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: `All 24 Products Catalog | ${STORE_INFO.name}`,
  description:
    "Browse all 24 signature items across Stationery, Gifts, Cosmetics, and Games at Vinayak Stationery and Gifts Shop, Sector 14, Kopar Khairane, Navi Mumbai. Ask prices directly on WhatsApp.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: `All 24 Products Catalog — ${STORE_INFO.name}`,
    description:
      "Search and filter Stationery, Gifts, Cosmetics & Games in Kopar Khairane, Navi Mumbai. Tap Ask on WhatsApp with product photo for instant pricing.",
    url: "/products",
    siteName: STORE_INFO.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function ProductsPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <DoodlePattern />
      <TopMarquee />
      <Header />
      <QuickListProvider>
        <main className="relative z-10 flex-1">
          <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="nb-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#111111] bg-white px-4 py-2 text-sm font-extrabold text-[#111111]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
          <ProductCatalog mode="full" />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomNav />
      </QuickListProvider>
    </div>
  );
}
