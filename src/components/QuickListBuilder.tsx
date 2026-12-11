"use client";

import { useState, type FormEvent } from "react";
import { ClipboardList, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, STORE_INFO } from "@/data/store";

const PREFERENCES = [
  "Free Home Delivery",
  "Store Pickup",
  "Price & Stock Check",
] as const;

type Preference = (typeof PREFERENCES)[number];

export default function QuickListBuilder() {
  const [items, setItems] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [preference, setPreference] = useState<Preference>("Free Home Delivery");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedItems = items.trim();
    if (!trimmedItems) {
      setError("Please add at least one item to your list before sending.");
      return;
    }

    setError("");
    const lines = [
      "Hi Vinayak Stationery! Here is my item list:",
      "",
      trimmedItems,
      "",
      `Preference: ${preference}`,
    ];
    if (customerName.trim()) {
      lines.push(`Name: ${customerName.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="quick-order"
      className="scroll-mt-20 bg-[#1B3B36] py-16 text-[#FAF8F5] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C88A4B]/40 bg-[#C88A4B]/15 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-[#E6B885] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp Quick-List Builder
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Skip the Wait—Send Your Item List on WhatsApp.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#E7E2D8]/90 sm:text-base">
            Type what you need below and send your list directly to our shop
            WhatsApp for quick price &amp; stock confirmation or local home
            delivery.
          </p>
        </div>

        {/* Lined Stationery Notepad Card */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#FAF8F5] text-[#1C2523] shadow-2xl">
          {/* Notepad Top Margin Bar */}
          <div className="flex items-center justify-between border-b border-[#E7E2D8] bg-[#F3EFEA] px-5 py-3.5 sm:px-8">
            <div className="flex items-center gap-2.5">
              <ClipboardList
                className="h-4 w-4 text-[#C88A4B]"
                aria-hidden="true"
              />
              <span className="font-serif text-sm font-semibold text-[#1B3B36] sm:text-base">
                My Shopping &amp; Print Note
              </span>
            </div>
            <span className="text-xs font-medium text-[#5C6663]">
              {STORE_INFO.shortName}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-8">
            {/* Items Lined Textarea */}
            <div>
              <label
                htmlFor="quick-list-items"
                className="mb-2 block text-xs font-semibold tracking-wider text-[#1B3B36] uppercase"
              >
                Your Item List
              </label>
              <div className="relative rounded-xl border border-[#E7E2D8] bg-white p-1 focus-within:border-[#1B3B36] focus-within:ring-2 focus-within:ring-[#1B3B36]/15">
                <textarea
                  id="quick-list-items"
                  rows={4}
                  value={items}
                  onChange={(e) => {
                    setItems(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Write your items here... (e.g., 2 A4 registers, 1 birthday gift wrap, Bella Vita perfume, Colour Xerox)"
                  className="notepad-lines w-full resize-y rounded-lg bg-transparent px-4 py-1 text-sm text-[#1C2523] placeholder:text-[#7A8481] focus:outline-none sm:text-base"
                />
              </div>
              {error && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}
            </div>

            {/* Optional Name + Preference Pills */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-end">
              <div className="md:col-span-5">
                <label
                  htmlFor="quick-list-name"
                  className="mb-2 block text-xs font-semibold tracking-wider text-[#1B3B36] uppercase"
                >
                  Your Name <span className="font-normal text-[#6B7572]">(Optional)</span>
                </label>
                <input
                  id="quick-list-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Aditi / Sector 14"
                  className="w-full rounded-xl border border-[#E7E2D8] bg-white px-4 py-2.5 text-sm text-[#1C2523] placeholder:text-[#7A8481] focus:border-[#1B3B36] focus:outline-none focus:ring-2 focus:ring-[#1B3B36]/15"
                />
              </div>

              <div className="md:col-span-7">
                <span className="mb-2 block text-xs font-semibold tracking-wider text-[#1B3B36] uppercase">
                  Order Preference
                </span>
                <div className="flex flex-wrap gap-2">
                  {PREFERENCES.map((option) => {
                    const selected = preference === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPreference(option)}
                        aria-pressed={selected}
                        className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-150 ${
                          selected
                            ? "bg-[#1B3B36] text-white shadow-xs"
                            : "border border-[#E7E2D8] bg-white text-[#374340] hover:border-[#C88A4B]/60 hover:bg-[#F3EFEA]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[#E7E2D8] pt-6 sm:flex-row">
              <p className="text-xs text-[#5C6663]">
                Opens WhatsApp with your formatted list pre-filled. No login
                required.
              </p>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-md sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Send List to {STORE_INFO.phoneDisplay}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
