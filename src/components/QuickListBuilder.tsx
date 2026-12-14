"use client";

import { useRef, useState, type FormEvent } from "react";
import { ClipboardList, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { useQuickList } from "@/components/QuickListContext";
import Reveal from "@/components/Reveal";
import { buildWhatsAppUrl, STORE_INFO } from "@/data/store";
import { trackWhatsAppClick } from "@/lib/analytics";

const PREFERENCES = [
  "Free Home Delivery",
  "Store Pickup",
  "Price & Stock Check",
] as const;

type Preference = (typeof PREFERENCES)[number];

const MIN_ITEMS_LENGTH = 3;
const MAX_ITEMS_LENGTH = 600;
const MAX_NAME_LENGTH = 80;
const COOLDOWN_MS = 3000;

function sanitizeInput(value: string): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export default function QuickListBuilder() {
  const { itemsText: items, setItemsText: setItems } = useQuickList();
  const [customerName, setCustomerName] = useState("");
  const [preference, setPreference] = useState<Preference>("Free Home Delivery");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [cooldownActive, setCooldownActive] = useState(false);
  const lastSubmitRef = useRef<number>(0);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Spam / bot honeypot check: silently ignore automated submissions
    if (honeypot.trim().length > 0) {
      return;
    }

    // 3-second submission rate-limit cooldown
    const now = Date.now();
    if (now - lastSubmitRef.current < COOLDOWN_MS) {
      setCooldownActive(true);
      setError("Please wait a moment before sending another list.");
      return;
    }

    const sanitizedItems = sanitizeInput(items);
    if (sanitizedItems.length < MIN_ITEMS_LENGTH) {
      setError(
        "Please enter at least 3 characters describing the items you need."
      );
      return;
    }

    if (sanitizedItems.length > MAX_ITEMS_LENGTH) {
      setError(
        `Please keep your item list under ${MAX_ITEMS_LENGTH} characters.`
      );
      return;
    }

    const sanitizedName = sanitizeInput(customerName).slice(0, MAX_NAME_LENGTH);

    setError("");
    setCooldownActive(false);
    lastSubmitRef.current = now;
    setTimeout(() => setCooldownActive(false), COOLDOWN_MS);

    const lines = [
      "Hi Vinayak Stationery! Here is my item list:",
      "",
      sanitizedItems,
      "",
      `Preference: ${preference}`,
    ];
    if (sanitizedName) {
      lines.push(`Name: ${sanitizedName}`);
    }

    trackWhatsAppClick("quick_list_builder");
    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="quick-order"
      className="relative z-10 scroll-mt-20 bg-[#1B3B36] py-16 text-[#FAF8F5] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C88A4B]/50 bg-[#C88A4B]/15 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#F5D3A8] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp Quick-List Builder
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Skip the Wait—Send Your Item List on WhatsApp.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#E6E0D6] sm:text-base">
              Write what you need below and send your list directly to our shop
              WhatsApp for quick price &amp; stock confirmation or free local
              home delivery in Kopar Khairane.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5] text-[#1C2523] shadow-2xl">
            {/* Notepad Top Header */}
            <div className="flex items-center justify-between border-b border-[#E6E0D6] bg-[#F7EFE6] px-5 py-3.5 sm:px-8">
              <div className="flex items-center gap-2.5">
                <ClipboardList
                  className="h-4 w-4 text-[#9A652A]"
                  aria-hidden="true"
                />
                <span className="font-serif text-sm font-semibold text-[#1B3B36] sm:text-base">
                  My Shopping &amp; Print Note
                </span>
              </div>
              <span className="text-xs font-semibold text-[#3F4A47]">
                {STORE_INFO.shortName}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8">
              {/* Hidden Honeypot Anti-Spam Field */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="website_url">Leave this field empty</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Ruled Item List Textarea */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="quick-list-items"
                    className="block text-xs font-bold tracking-wider text-[#1B3B36] uppercase"
                  >
                    Your Item List <span className="text-[#9A652A]">*</span>
                  </label>
                  <span className="text-xs font-medium text-[#4A5552]">
                    {items.length} / {MAX_ITEMS_LENGTH}
                  </span>
                </div>

                <div className="relative rounded-xl border border-[#E6E0D6] bg-white p-1 focus-within:border-[#1B3B36] focus-within:ring-2 focus-within:ring-[#1B3B36]/20">
                  <textarea
                    id="quick-list-items"
                    rows={4}
                    maxLength={MAX_ITEMS_LENGTH}
                    value={items}
                    onChange={(e) => {
                      setItems(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Write your items here... (e.g., 2 A4 registers, 1 birthday gift wrap, Bella Vita perfume, Colour Xerox)"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "quick-list-error" : undefined}
                    className="notepad-lines w-full resize-y rounded-lg bg-transparent px-4 py-1 text-sm text-[#1C2523] placeholder:text-[#66706D] focus:outline-none sm:text-base"
                  />
                </div>

                {error && (
                  <p
                    id="quick-list-error"
                    role="alert"
                    className="mt-2 text-xs font-semibold text-[#B91C1C]"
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
                    className="mb-2 block text-xs font-bold tracking-wider text-[#1B3B36] uppercase"
                  >
                    Your Name{" "}
                    <span className="font-medium text-[#5C6663]">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="quick-list-name"
                    type="text"
                    maxLength={MAX_NAME_LENGTH}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Aditi / Sector 14"
                    className="min-h-[44px] w-full rounded-xl border border-[#E6E0D6] bg-white px-4 py-2.5 text-sm text-[#1C2523] placeholder:text-[#66706D] focus:border-[#1B3B36] focus:outline-none focus:ring-2 focus:ring-[#1B3B36]/20"
                  />
                </div>

                <div className="md:col-span-7">
                  <span className="mb-2 block text-xs font-bold tracking-wider text-[#1B3B36] uppercase">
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
                          className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 ${
                            selected
                              ? "bg-[#1B3B36] text-white shadow-xs"
                              : "border border-[#E6E0D6] bg-white text-[#1B3B36] hover:border-[#C88A4B] hover:bg-[#F7EFE6]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Submit CTA & Spam Protection Note */}
              <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-[#E6E0D6] pt-6 sm:flex-row">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3F4A47]">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>
                    Opens WhatsApp directly with your formatted note. No account
                    needed.
                  </span>
                </p>

                <button
                  type="submit"
                  disabled={cooldownActive}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Send List to {STORE_INFO.phoneDisplay}</span>
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
