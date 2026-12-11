"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { STORE_INFO } from "@/data/store";

const NAV_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Quick Order", href: "#quick-order" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Store", href: "#visit-store" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E2D8]/90 bg-[#FAF8F5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Brand Wordmark */}
        <a
          href="#"
          className="group flex flex-col focus:outline-none"
          aria-label={STORE_INFO.name}
        >
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#1B3B36] transition-colors group-hover:text-[#C88A4B] sm:text-[1.65rem]">
            {STORE_INFO.brandWordmark}
          </span>
          <span className="text-[11px] font-medium tracking-[0.14em] text-[#5C6663] uppercase">
            {STORE_INFO.brandSubtitle}
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#374340] transition-colors hover:text-[#1B3B36] relative after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C88A4B] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: WhatsApp Order Pill + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href={STORE_INFO.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1EBE5D] hover:shadow-md sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Order</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-[#1B3B36] transition-colors hover:bg-[#F3EFEA] md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E7E2D8] bg-[#FAF8F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1B3B36] transition-colors hover:bg-[#F3EFEA]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
