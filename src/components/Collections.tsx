"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Gem,
  MessageCircle,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  COLLECTION_TABS,
  COLLECTIONS,
  type CollectionCategory,
  type CollectionItem,
} from "@/data/store";

function EditorialCardHeader() {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-[#F3EFEA] p-6 text-[#1B3B36]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-[#C88A4B]/25 bg-[#C88A4B]/10"
      />
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-white px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#1B3B36]">
          <Sparkles className="h-3.5 w-3.5 text-[#C88A4B]" />
          Style &amp; Play
        </span>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#C88A4B]">
            <Gem className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#1B3B36]">
            <Trophy className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div>
        <p className="font-serif text-2xl font-semibold leading-snug text-[#1B3B36]">
          Everyday Jewellery &amp; Sports Gear
        </p>
        <p className="mt-1.5 text-xs text-[#4A5552]">
          Hair Accessories • Cricket &amp; Badminton • Indoor Games
        </p>
      </div>
    </div>
  );
}

export default function Collections() {
  const [activeTab, setActiveTab] = useState<CollectionCategory>("All");

  const filteredItems =
    activeTab === "All"
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.category === activeTab);

  return (
    <section
      id="collections"
      className="scroll-mt-20 bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] text-[#C88A4B] uppercase">
              Curated Aisles Under One Roof
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1B3B36] sm:text-4xl">
              Explore Our Store Collections
            </h2>
            <p className="mt-3 text-base text-[#4A5552]">
              Browse our everyday essentials and curated gift departments. Tap
              any category to check stock or pricing directly on WhatsApp.
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter store collections"
          className="mt-8 flex flex-wrap gap-2"
        >
          {COLLECTION_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "bg-[#1B3B36] text-[#FAF8F5] shadow-sm"
                    : "border border-[#E7E2D8] bg-white text-[#374340] hover:border-[#C88A4B]/60 hover:bg-[#F3EFEA]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* 4:3 Header Visual */}
              {item.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFEA]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#E7E2D8] bg-[#FAF8F5]/95 px-3 py-1 text-[11px] font-semibold text-[#1B3B36] backdrop-blur-xs">
                    {item.tag}
                  </span>
                </div>
              ) : (
                <EditorialCardHeader />
              )}

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1B3B36]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5552]">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#E7E2D8]/80 pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-[#2D3835]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A4B]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Check on WhatsApp CTA */}
                <div className="mt-6 pt-2">
                  <a
                    href={buildWhatsAppUrl(item.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-sm font-semibold text-[#15803D] transition-all duration-200 hover:bg-[#25D366] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Check on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
