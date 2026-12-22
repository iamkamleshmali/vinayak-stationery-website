"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, MessageCircle, Star, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

const NAV_LINKS = [
  { label: "Quick Order", href: "/#quick-order" },
  { label: "Products", href: "/#products" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Visit Store", href: "/#visit-store" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-[#111111] bg-[#FFFDF5]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Zine Brand Logo */}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          aria-label={STORE_INFO.name}
        >
          <BrandLogo />
        </Link>

        {/* Center: Smooth Scroll Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[40px] items-center rounded-lg border-2 border-transparent px-3 py-1.5 text-sm font-bold text-[#111111] transition-all hover:border-[#111111] hover:bg-[#FFE55C] hover:shadow-[2px_2px_0px_#111111]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Rating Sticker + Primary WhatsApp CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/#reviews"
            className="nb-press hidden min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#FFE55C] px-3.5 py-1.5 font-mono text-xs font-bold text-[#111111] sm:inline-flex"
            aria-label="5.0 star rating from 266 plus Google reviews"
          >
            <Star
              className="h-3.5 w-3.5 fill-[#111111] text-[#111111]"
              aria-hidden="true"
            />
            <span>5.0 ★</span>
            <span>(266+)</span>
          </Link>

          <WhatsAppLink
            href={STORE_INFO.whatsappBase}
            trackingSource="header_cta"
            className="nb-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#69F0AE] px-3.5 py-2 text-xs font-extrabold text-[#111111] sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </WhatsAppLink>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="nb-press inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FFFDF5] text-[#111111] lg:hidden"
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
          className="border-t-[3px] border-[#111111] bg-[#FFFDF5] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl border-2 border-[#111111] bg-white px-4 py-2 text-sm font-bold text-[#111111] shadow-[2px_2px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px]"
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
