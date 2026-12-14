import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-4 py-16 text-center">
      <div className="max-w-lg rounded-2xl border border-[#E6E0D6] bg-white p-8 shadow-sm sm:p-10">
        <div className="flex justify-center">
          <BrandLogo />
        </div>

        <p className="mt-8 text-xs font-bold tracking-[0.18em] text-[#9A652A] uppercase">
          404 • Page Not Found
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B36] sm:text-4xl">
          Oops—this shelf is empty.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#3F4A47] sm:text-base">
          The page you&apos;re looking for may have moved or doesn&apos;t
          exist. Head back to our storefront or message us directly on WhatsApp.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1B3B36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132B27] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <WhatsAppLink
            href={STORE_INFO.whatsappBase}
            trackingSource="404_whatsapp_cta"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
