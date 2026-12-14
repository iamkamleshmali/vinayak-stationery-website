import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: `Privacy Policy | ${STORE_INFO.name}`,
  description:
    "How Vinayak Stationery and Gifts Shop handles WhatsApp inquiries, local home delivery addresses in Kopar Khairane, and optional analytics cookies under DPDP Act 2023 guidelines.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#1B3B36] hover:text-[#9A652A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Storefront</span>
        </Link>

        <div className="mt-6 rounded-2xl border border-[#E6E0D6] bg-white p-6 shadow-2xs sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF3F0] px-3.5 py-1.5 text-xs font-bold text-[#1B3B36]">
            <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
            <span>DPDP Act 2023 Aligned</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold text-[#1B3B36] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-medium text-[#5C6663]">
            Last Updated: December 2026 • {STORE_INFO.name}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#2E3A37] sm:text-base">
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#1B3B36]">
                1. Information You Share via WhatsApp or Phone
              </h2>
              <p className="mt-2">
                This website does not collect or store your personal data on a
                backend database. When you use the{" "}
                <strong>WhatsApp Quick-List Builder</strong> or click a
                WhatsApp button, your item list, optional name, and delivery
                preference are composed locally in your browser and sent directly
                to our shop WhatsApp ({STORE_INFO.phoneDisplay}).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#1B3B36]">
                2. Local Delivery Addresses (Kopar Khairane)
              </h2>
              <p className="mt-2">
                Any delivery address or phone number you share over WhatsApp or
                phone call is used solely to confirm stock, share billing
                details, and complete your local home delivery within Kopar
                Khairane and nearby Navi Mumbai sectors. We never sell, rent, or
                share customer contact details with third-party marketers.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#1B3B36]">
                3. Cookies &amp; Optional Analytics (DPDP Act 2023)
              </h2>
              <p className="mt-2">
                In line with India&apos;s Digital Personal Data Protection (DPDP)
                Act, 2023, we ask for your consent before loading optional
                privacy-friendly website analytics. Your cookie choice
                (&ldquo;Accept&rdquo; or &ldquo;Decline&rdquo;) is saved in
                your browser&apos;s <code>localStorage</code>. If you decline,
                optional analytics scripts remain disabled.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#1B3B36]">
                4. Third-Party Services
              </h2>
              <p className="mt-2">
                Clicking external links (WhatsApp, Google Maps, Google Reviews,
                or Instagram) takes you to those respective platforms, which are
                governed by their own privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-[#1B3B36]">
                5. Grievance &amp; Contact Details
              </h2>
              <p className="mt-2">
                For questions, corrections, or removal of any delivery note
                shared with our store, please contact us at{" "}
                <a
                  href={STORE_INFO.emailHref}
                  className="font-semibold text-[#1B3B36] underline underline-offset-2"
                >
                  {STORE_INFO.email}
                </a>
                , call{" "}
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-semibold text-[#1B3B36] underline underline-offset-2"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
                , or visit us at {STORE_INFO.address}.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
