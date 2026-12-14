import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#E6E0D6] bg-[#1B3B36] text-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E6E0D6]/90">
              {STORE_INFO.name} — Kopar Khairane&apos;s trusted neighbourhood
              destination for Stationery, Gift Articles, Cosmetics, Toys,
              Imitation Jewellery, Sports Items &amp; Xerox.
            </p>
          </div>

          {/* Store Location & Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.14em] text-[#E6B885] uppercase">
              Visit &amp; Hours
            </h3>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#FAF8F5]/90">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#E6B885]"
                aria-hidden="true"
              />
              <span>{STORE_INFO.address}</span>
            </p>
            <p className="mt-2.5 text-xs font-semibold text-[#E6E0D6]">
              {STORE_INFO.hours}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#E6B885]">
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
            <h3 className="text-xs font-bold tracking-[0.14em] text-[#E6B885] uppercase">
              Connect With Us
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FAF8F5] transition-colors hover:text-[#E6B885]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#E6B885]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <WhatsAppLink
                  href={STORE_INFO.whatsappBase}
                  trackingSource="footer_whatsapp"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FAF8F5] transition-colors hover:text-[#86EFAC]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#86EFAC]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Store</span>
                </WhatsAppLink>
              </li>
              <li>
                <a
                  href={STORE_INFO.emailHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FAF8F5] transition-colors hover:text-[#E6B885]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#E6B885]"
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
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#FAF8F5] transition-colors hover:text-[#E6B885]"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#E6B885]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#E6E0D6]/85 sm:flex-row">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>Sector 14, Kopar Khairane, Navi Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
