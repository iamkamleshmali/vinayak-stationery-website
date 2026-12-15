"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, MessageCircle, Star, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

const NAV_LINKS = [
  { label: "Products", href: "/#products" },
  { label: "Quick Order", href: "/#quick-order" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Visit Store", href: "/#visit-store" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E0D6]/90 bg-[#FAF8F5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Custom SVG Brand Logo */}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B36]"
          aria-label={STORE_INFO.name}
        >
          <BrandLogo />
        </Link>

        {/* Center: Smooth Scroll Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative inline-flex min-h-[44px] items-center text-sm font-semibold text-[#2E3A37] transition-colors hover:text-[#1B3B36] after:absolute after:bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-[#C88A4B] after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Rating Badge + Primary WhatsApp CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/#reviews"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-full border border-[#E6E0D6] bg-[#F7EFE6] px-3.5 py-2 text-xs font-bold text-[#1B3B36] transition-colors hover:border-[#C88A4B] sm:inline-flex"
            aria-label="5.0 star rating from 266 plus Google reviews"
          >
            <Star
              className="h-3.5 w-3.5 fill-[#C88A4B] text-[#C88A4B]"
              aria-hidden="true"
            />
            <span className="text-[#9A652A]">5.0 ★</span>
            <span>(266+)</span>
          </Link>

          <WhatsAppLink
            href={STORE_INFO.whatsappBase}
            trackingSource="header_cta"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#15803D] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#166534] hover:shadow-md sm:px-5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </WhatsAppLink>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E6E0D6] bg-white text-[#1B3B36] transition-colors hover:bg-[#F7EFE6] lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E6E0D6] bg-[#FAF8F5] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-semibold text-[#1B3B36] transition-colors hover:bg-[#F7EFE6]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
