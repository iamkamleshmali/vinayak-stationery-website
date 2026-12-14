import {
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  Printer,
  Star,
  Truck,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

const HERO_PILLS = [
  { label: "Free Local Home Delivery", icon: Truck },
  { label: "B&W & Colour Xerox", icon: Printer },
  { label: "Open Daily till 10:30 PM", icon: Clock },
  { label: "Wholesale & Retail", icon: PackageCheck },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E6E0D6] py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          {/* Rating Trust Pill */}
          <a
            href={STORE_INFO.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6E0D6] bg-white/90 px-4 py-2 text-xs font-semibold text-[#1B3B36] shadow-2xs transition-colors hover:border-[#C88A4B] sm:text-sm"
          >
            <span className="inline-flex items-center gap-1 font-bold text-[#9A652A]">
              <Star
                className="h-4 w-4 fill-[#C88A4B] text-[#C88A4B]"
                aria-hidden="true"
              />
              5.0 ★
            </span>
            <span>
              Rated by 266+ Customers • Sector 14, Kopar Khairane
            </span>
          </a>
        </Reveal>

        <Reveal delayMs={80}>
          {/* Editorial Serif Headline */}
          <h1 className="mx-auto mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1B3B36] sm:text-5xl lg:text-[3.75rem]">
            Thoughtful Stationery, Curated Gifts &amp; Everyday Care.
          </h1>
        </Reveal>

        <Reveal delayMs={150}>
          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#3F4A47] sm:text-lg">
            Your trusted neighbourhood store in Kopar Khairane, Navi Mumbai for
            school &amp; office stationery, gift hampers, cosmetics, toys,
            imitation jewellery, sports items, and fast{" "}
            <strong className="font-semibold text-[#1B3B36]">
              B&amp;W &amp; Colour Xerox
            </strong>
            —complete with{" "}
            <strong className="font-semibold text-[#1B3B36]">
              Free Local Home Delivery
            </strong>
            .
          </p>
        </Reveal>

        <Reveal delayMs={220}>
          {/* Dual High-Contrast CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <WhatsAppLink
              href={STORE_INFO.heroWhatsAppUrl}
              trackingSource="hero_primary_cta"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#15803D] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-md sm:w-auto sm:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Send List on WhatsApp</span>
            </WhatsAppLink>

            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#1B3B36]/30 bg-white px-7 py-3.5 text-sm font-semibold text-[#1B3B36] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3B36] hover:bg-[#F7EFE6] sm:w-auto sm:text-base"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-[#9A652A]"
                aria-hidden="true"
              />
              <span>Get Directions</span>
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={280}>
          {/* Quick Value Pills */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            {HERO_PILLS.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E0D6] bg-white/85 px-4 py-2 text-xs font-semibold text-[#1B3B36]"
              >
                <Icon
                  className="h-3.5 w-3.5 text-[#9A652A]"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
