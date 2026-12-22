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
import StoreStatusBadge from "@/components/StoreStatusBadge";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

const HERO_PILLS = [
  { label: "Free Local Home Delivery", icon: Truck, bg: "#FFE55C" },
  { label: "B&W & Colour Xerox", icon: Printer, bg: "#82B1FF" },
  { label: "Open Daily till 10:30 PM", icon: Clock, bg: "#FF8A80" },
  { label: "Wholesale & Retail", icon: PackageCheck, bg: "#69F0AE" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-[#111111] py-12 sm:py-16 lg:py-20">
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Rating Trust Sticker */}
            <a
              href={STORE_INFO.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-press inline-flex min-h-[44px] -rotate-1 items-center gap-2 rounded-full border-2 border-[#111111] bg-[#FFE55C] px-4 py-2 font-mono text-xs font-bold text-[#111111] sm:text-sm"
            >
              <span className="inline-flex items-center gap-1">
                <Star
                  className="h-4 w-4 fill-[#111111] text-[#111111]"
                  aria-hidden="true"
                />
                5.0 ★
              </span>
              <span>•</span>
              <span>266+ REVIEWS • SECTOR 14, KOPAR KHAIRANE</span>
            </a>

            <StoreStatusBadge />
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          {/* Heavy Neo-Brutalist Display Headline */}
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
            Stationery,{" "}
            <span className="inline-block -rotate-1 rounded-lg border-2 border-[#111111] bg-[#FFE55C] px-2.5 py-0.5 shadow-[3px_3px_0px_#111111]">
              Curated Gifts
            </span>{" "}
            &amp;{" "}
            <span className="inline-block rotate-1 rounded-lg border-2 border-[#111111] bg-[#FF8A80] px-2.5 py-0.5 shadow-[3px_3px_0px_#111111]">
              Everyday Care
            </span>
            .
          </h1>
        </Reveal>

        <Reveal delayMs={150}>
          {/* Subheadline Card */}
          <p className="mx-auto mt-6 max-w-2xl rounded-2xl border-2 border-[#111111] bg-white px-5 py-4 text-base font-medium leading-relaxed text-[#111111] shadow-[4px_4px_0px_#111111] sm:text-lg">
            Your neighbourhood zine-favourite store in Kopar Khairane, Navi
            Mumbai for school &amp; office stationery, gift hampers, cosmetics,
            toys, imitation jewellery, sports gear, and fast{" "}
            <strong className="rounded bg-[#82B1FF] px-1.5 py-0.5 font-extrabold">
              B&amp;W &amp; Colour Xerox
            </strong>{" "}
            — with{" "}
            <strong className="rounded bg-[#69F0AE] px-1.5 py-0.5 font-extrabold">
              Free Local Home Delivery
            </strong>
            .
          </p>
        </Reveal>

        <Reveal delayMs={220}>
          {/* Dual High-Contrast CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppLink
              href={STORE_INFO.heroWhatsAppUrl}
              trackingSource="hero_primary_cta"
              className="nb-press inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border-[3px] border-[#111111] bg-[#69F0AE] px-7 py-3.5 text-sm font-extrabold text-[#111111] sm:w-auto sm:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Send List on WhatsApp</span>
            </WhatsAppLink>

            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-[3px] border-[#111111] bg-[#FFFDF5] px-7 py-3.5 text-sm font-extrabold text-[#111111] sm:w-auto sm:text-base"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={280}>
          {/* Sticker Value Pills */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {HERO_PILLS.map(({ label, icon: Icon, bg }) => (
              <span
                key={label}
                style={{ backgroundColor: bg }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] px-4 py-2 text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111]"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
