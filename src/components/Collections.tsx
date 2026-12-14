"use client";

import { useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import CategoryIllustration from "@/components/CategoryIllustration";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import {
  buildWhatsAppUrl,
  COLLECTION_TABS,
  COLLECTIONS,
  type CollectionCategory,
} from "@/data/store";

export default function Collections() {
  const [activeTab, setActiveTab] = useState<CollectionCategory>("All");

  const filteredItems =
    activeTab === "All"
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.category === activeTab);

  return (
    <section
      id="collections"
      className="relative z-10 scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#9A652A] uppercase">
              Curated Departments Under One Roof
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1B3B36] sm:text-4xl">
              Explore Our Pastel-Bento Collections
            </h2>
            <p className="mt-3 text-base text-[#3F4A47]">
              Filter by department and tap{" "}
              <strong className="font-semibold text-[#1B3B36]">
                Enquire on WhatsApp
              </strong>{" "}
              for instant stock &amp; price confirmation or doorstep delivery in
              Kopar Khairane.
            </p>
          </div>
        </Reveal>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter store collections"
          className="mt-8 flex flex-wrap gap-2.5"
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
                className={`inline-flex min-h-[44px] items-center rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "bg-[#1B3B36] text-[#FAF8F5] shadow-sm"
                    : "border border-[#E6E0D6] bg-white text-[#1B3B36] hover:border-[#C88A4B] hover:bg-[#F7EFE6]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Pastel-Bento Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            filteredItems.length === 1
              ? "md:grid-cols-1 max-w-2xl"
              : "md:grid-cols-2"
          }`}
        >
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article
                style={{ backgroundColor: item.surfaceBg }}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#E6E0D6] p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-8"
              >
                <div>
                  {/* Top Row: Tag Pill + Custom Line-Art SVG Illustration */}
                  <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <span
                        style={{ backgroundColor: item.badgeBg }}
                        className="inline-block rounded-full border border-[#E6E0D6] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#1B3B36] uppercase"
                      >
                        {item.tag}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1B3B36]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <CategoryIllustration kind={item.illustration} />
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#2E3A37] sm:text-[15px]">
                    {item.description}
                  </p>

                  {/* Highlights List */}
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#1B3B36]/12 pt-5 sm:grid-cols-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm font-medium text-[#1B3B36]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#9A652A]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enquire on WhatsApp CTA */}
                <div className="mt-7 pt-2">
                  <WhatsAppLink
                    href={buildWhatsAppUrl(item.whatsappPrompt)}
                    trackingSource={`collection_${item.id}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#166534] hover:shadow-sm sm:w-auto"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </WhatsAppLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
