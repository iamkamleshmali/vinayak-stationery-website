import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E7E2D8] bg-[#1B3B36] text-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold text-white">
              {STORE_INFO.name}
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[#C88A4B] uppercase">
              {STORE_INFO.brandSubtitle}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E7E2D8]/85">
              Trusted neighbourhood store in Kopar Khairane offering Stationery,
              Gift Articles, Cosmetics, Toys, Imitation Jewellery, Sports Items,
              and Xerox services under one roof.
            </p>
          </div>

          {/* Address & Hours */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C88A4B] uppercase">
              Store Location
            </h3>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#E7E2D8]/90">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A4B]"
                aria-hidden="true"
              />
              <span>{STORE_INFO.address}</span>
            </p>
            <p className="mt-3 text-xs font-medium text-[#E7E2D8]/80">
              {STORE_INFO.hours}
            </p>
          </div>

          {/* Contact & Social Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C88A4B] uppercase">
              Connect With Us
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#E7E2D8] transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#C88A4B]" aria-hidden="true" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#E7E2D8] transition-colors hover:text-[#25D366]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Store</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-[#E7E2D8] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#C88A4B]" aria-hidden="true" />
                  <span className="break-all">{STORE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#E7E2D8] transition-colors hover:text-white"
                >
                  <Instagram
                    className="h-4 w-4 text-[#C88A4B]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#E7E2D8]/75 sm:flex-row">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>{STORE_INFO.shortAddressBadge}</p>
        </div>
      </div>
    </footer>
  );
}
