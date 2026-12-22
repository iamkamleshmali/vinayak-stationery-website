import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
      <div className="max-w-lg rounded-2xl border-[3px] border-[#111111] bg-white p-8 shadow-[6px_6px_0px_#111111] sm:p-10">
        <div className="flex justify-center">
          <BrandLogo />
        </div>

        <p className="mt-8 inline-block rounded-full border-2 border-[#111111] bg-[#FF8A80] px-4 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
          404 • Page Not Found
        </p>
        <h1 className="mt-4 text-3xl font-extrabold text-[#111111] sm:text-4xl">
          Oops — this shelf is empty.
        </h1>
        <p className="mt-3 text-sm font-medium leading-relaxed text-[#222222] sm:text-base">
          The page you&apos;re looking for may have moved or doesn&apos;t
          exist. Head back to our storefront or message us directly on WhatsApp.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="nb-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#FFE55C] px-6 py-3 text-sm font-extrabold text-[#111111] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <WhatsAppLink
            href={STORE_INFO.whatsappBase}
            trackingSource="404_whatsapp_cta"
            className="nb-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#69F0AE] px-6 py-3 text-sm font-extrabold text-[#111111] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
