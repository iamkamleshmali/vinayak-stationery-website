import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#111111] pb-24 text-[#FFFDF5] md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-[#FFFDF5]/85">
              {STORE_INFO.name} — Kopar Khairane&apos;s trusted neighbourhood
              destination for Stationery, Gift Articles, Cosmetics, Toys,
              Imitation Jewellery, Sports Items &amp; Xerox.
            </p>
          </div>

          {/* Store Location & Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-extrabold tracking-[0.14em] text-[#FFE55C] uppercase">
              Visit &amp; Hours
            </h3>
            <p className="mt-3 flex items-start gap-2 text-sm font-medium leading-relaxed text-[#FFFDF5]/90">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FFE55C]"
                aria-hidden="true"
              />
              <span>{STORE_INFO.address}</span>
            </p>
            <p className="mt-2.5 font-mono text-xs font-bold text-[#69F0AE]">
              {STORE_INFO.hours}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-[#FFE55C]">
              <Link
                href="/#products"
                className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-white hover:underline"
              >
                Products
              </Link>
              <Link
                href="/privacy-policy"
                className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-white hover:underline"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-white hover:underline"
              >
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-extrabold tracking-[0.14em] text-[#FFE55C] uppercase">
              Connect With Us
            </h3>
            <ul className="mt-3 space-y-1 text-sm font-semibold">
              <li>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FFFDF5] transition-colors hover:text-[#FFE55C]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#FFE55C]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <WhatsAppLink
                  href={STORE_INFO.whatsappBase}
                  trackingSource="footer_whatsapp"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FFFDF5] transition-colors hover:text-[#69F0AE]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#69F0AE]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Store</span>
                </WhatsAppLink>
              </li>
              <li>
                <a
                  href={STORE_INFO.emailHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FFFDF5] transition-colors hover:text-[#FFE55C]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#82B1FF]"
                    aria-hidden="true"
                  />
                  <span className="break-all">{STORE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FFFDF5] transition-colors hover:text-[#FF8A80]"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#FF8A80]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t-2 border-white/20 pt-6 font-mono text-xs text-[#FFFDF5]/80 sm:flex-row">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>Sector 14, Kopar Khairane, Navi Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
