import Image from "next/image";
import {
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  Star,
  Truck,
} from "lucide-react";
import { STORE_INFO } from "@/data/store";

const HIGHLIGHTS = [
  { label: "Free Local Home Delivery", icon: Truck },
  { label: "Open Daily till 10:30 PM", icon: Clock },
  { label: "Wholesale & Retail", icon: PackageCheck },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E7E2D8] bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
      {/* Subtle decorative warm paper radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C88A4B]/8 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          {/* Trust Badge */}
          <a
            href={STORE_INFO.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1B3B36] shadow-xs transition-colors hover:border-[#C88A4B]/60 sm:text-[13px]"
          >
            <span className="inline-flex items-center gap-1 font-semibold text-[#C88A4B]">
              <Star className="h-3.5 w-3.5 fill-[#C88A4B] text-[#C88A4B]" />
              5.0 ★
            </span>
            <span className="text-[#4B5653]">
              Rated (266+ Google Reviews) • Sector 14, Kopar Khairane
            </span>
          </a>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1B3B36] sm:text-5xl lg:text-[3.35rem]">
            Thoughtful Stationery, Curated Gifts &amp; Everyday Care.
          </h1>

          {/* Subheadline */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5552] sm:text-lg">
            Your neighbourhood one-stop destination for school &amp; office
            supplies, unique gifts, cosmetics, toys, sports items, and
            Xerox—with free local home delivery in Kopar Khairane.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={STORE_INFO.heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-md sm:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Send List on WhatsApp</span>
            </a>

            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1B3B36]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#1B3B36] transition-all duration-200 hover:border-[#1B3B36] hover:bg-[#F3EFEA] sm:text-base"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#C88A4B]" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Quick Highlight Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {HIGHLIGHTS.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#F3EFEA] px-3.5 py-1.5 text-xs font-medium text-[#1B3B36]"
              >
                <Icon
                  className="h-3.5 w-3.5 text-[#C88A4B]"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Storefront Visual Card */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white p-2 shadow-lg lg:max-w-[490px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F3EFEA]">
              <Image
                src="/images/store-front.jpg"
                alt="Vinayak Stationery and Gifts Shop storefront exterior in Sector 14, Kopar Khairane, Navi Mumbai"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
              />
              {/* Subtle bottom gradient for badge legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#132B27]/75 via-[#132B27]/25 to-transparent"
              />
              {/* Floating Bottom Badge */}
              <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#FAF8F5]/95 px-4 py-2 text-xs font-medium text-[#1B3B36] shadow-md backdrop-blur-sm sm:text-sm">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#C88A4B]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.shortAddressBadge}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
