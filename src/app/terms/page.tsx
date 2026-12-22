import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TopMarquee from "@/components/TopMarquee";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: `Terms of Service | ${STORE_INFO.name}`,
  description:
    "Terms of Service for Vinayak Stationery and Gifts Shop covering store pricing, local delivery in Kopar Khairane, bulk orders, and product availability.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopMarquee />
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/"
          className="nb-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#111111] bg-white px-4 py-2 text-sm font-extrabold text-[#111111]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Storefront</span>
        </Link>

        <div className="mt-6 rounded-2xl border-[3px] border-[#111111] bg-white p-6 shadow-[6px_6px_0px_#111111] sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#FFE55C] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#111111]">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Store Guidelines</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-[#111111] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 font-mono text-xs font-bold text-[#444444]">
            Last Updated: December 2026 • {STORE_INFO.name}
          </p>

          <div className="mt-8 space-y-6 text-sm font-medium leading-relaxed text-[#111111] sm:text-base">
            <section>
              <h2 className="text-xl font-extrabold text-[#111111]">
                1. Product Availability &amp; Pricing
              </h2>
              <p className="mt-2">
                All stationery, gift articles, cosmetics, toys, imitation
                jewellery, sports gear, and Xerox services listed on this site
                are subject to daily in-store stock at our Sector 14, Kopar
                Khairane shop. Final pricing, brand variants, and current
                in-store offers are confirmed directly on WhatsApp or at the
                counter before order confirmation.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-[#111111]">
                2. Local Home Delivery in Kopar Khairane
              </h2>
              <p className="mt-2">
                We offer Free Local Home Delivery within Kopar Khairane, Navi
                Mumbai for eligible retail and household orders confirmed via
                WhatsApp ({STORE_INFO.phoneDisplay}) during store hours (
                {STORE_INFO.hours}). Delivery timings depend on local distance
                and order readiness.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-[#111111]">
                3. Wholesale &amp; Bulk Orders
              </h2>
              <p className="mt-2">
                Bulk inquiries for school supplies, birthday return gifts,
                festive hampers, and office stationery are fulfilled on
                confirmed availability. Advance notice or partial confirmation
                may be requested for large customized gift orders.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-[#111111]">
                4. Xerox &amp; Print Services
              </h2>
              <p className="mt-2">
                B&amp;W and Colour Xerox services are provided strictly for
                lawful personal, academic, and business documents in accordance
                with applicable Indian copyright and regulatory laws.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-[#111111]">
                5. Returns, Exchanges &amp; Contact
              </h2>
              <p className="mt-2">
                For unopened items in original packaging with store receipt,
                please reach out within a reasonable time in-store or via{" "}
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-extrabold underline decoration-2 underline-offset-2 hover:bg-[#FFE55C]"
                >
                  {STORE_INFO.phoneDisplay}
                </a>{" "}
                /{" "}
                <a
                  href={STORE_INFO.emailHref}
                  className="font-extrabold underline decoration-2 underline-offset-2 hover:bg-[#FFE55C]"
                >
                  {STORE_INFO.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
