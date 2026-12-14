"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { STORE_INFO } from "@/data/store";

export default function VisitStore() {
  const [copied, setCopied] = useState(false);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(STORE_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = STORE_INFO.address;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  }

  return (
    <section
      id="visit-store"
      className="relative z-10 scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#9A652A] uppercase">
              Visit Our Neighbourhood Store
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1B3B36] sm:text-4xl">
              Find Us in Sector 14, Kopar Khairane
            </h2>
            <p className="mt-3 text-base text-[#3F4A47]">
              Stop by our storefront on Kopar Khairane Road for stationery,
              gifts, cosmetics, toys, sports gear, or B&amp;W / Colour Xerox.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Signature Framed Storefront Exterior + Map Preview */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col gap-5">
              {/* Single Framed Storefront Exterior Photo */}
              <div className="overflow-hidden rounded-2xl border border-[#E6E0D6] bg-white p-2.5 shadow-sm">
                <div className="relative overflow-hidden rounded-xl bg-[#F7EFE6]">
                  <Image
                    src="/images/store-front.webp"
                    alt="Vinayak Stationery and Gifts Shop exterior storefront with yellow signboard at 104/5, Sector 14, Kopar Khairane, Navi Mumbai"
                    width={1024}
                    height={492}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                  <div className="border-t border-[#E6E0D6] bg-[#FAF8F5] px-4 py-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B3B36] sm:text-sm">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#9A652A]"
                        aria-hidden="true"
                      />
                      <span>{STORE_INFO.visitBadge}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Google Map Preview Card */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#E6E0D6] bg-white shadow-2xs">
                <div className="relative h-48 w-full bg-[#F7EFE6]">
                  <iframe
                    title="Vinayak Stationery and Gifts Shop Location Map - Sector 14, Kopar Khairane"
                    src="https://www.google.com/maps?q=104%2F5%2C%20Kopar%20Khairane%20Rd%2C%20Sector%2014%2C%20Kopar%20Khairane%2C%20Navi%20Mumbai%2C%20Maharashtra%20400709&output=embed"
                    width="600"
                    height="240"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E6E0D6] bg-[#FAF8F5] px-4 py-3 sm:flex-row sm:items-center">
                  <span className="text-xs font-semibold text-[#1B3B36]">
                    Sector 14, Kopar Khairane Rd, Navi Mumbai
                  </span>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1B3B36] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#132B27] sm:w-auto"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Address Copy, Timings, Call, Email & Instagram */}
          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E6E0D6] bg-white p-6 shadow-2xs sm:p-8">
              <div className="space-y-6">
                {/* Address & Copy Button */}
                <div>
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7EFE6] text-[#9A652A]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1B3B36]">
                        {STORE_INFO.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3F4A47] sm:text-base">
                        {STORE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pl-14">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6E0D6] bg-[#FAF8F5] px-5 py-2 text-xs font-semibold text-[#1B3B36] transition-all hover:border-[#C88A4B] hover:bg-[#F7EFE6]"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-4 w-4 text-[#15803D]"
                            aria-hidden="true"
                          />
                          <span className="text-[#15803D]">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Store Hours */}
                <div className="flex items-center gap-3.5 border-t border-[#E6E0D6] pt-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3F0] text-[#1B3B36]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#5C6663] uppercase">
                      Store Hours
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1B3B36] sm:text-base">
                      {STORE_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Contact Actions */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E6E0D6] pt-6 sm:grid-cols-2">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1B3B36] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132B27]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {STORE_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E6E0D6] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#1B3B36] transition-colors hover:border-[#C88A4B] hover:bg-[#F7EFE6]"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#9A652A]"
                    aria-hidden="true"
                  />
                  <span>{STORE_INFO.instagramHandle}</span>
                </a>

                <a
                  href={STORE_INFO.emailHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E6E0D6] bg-white px-4 py-3 text-sm font-medium text-[#1B3B36] transition-colors hover:border-[#1B3B36]/40 hover:bg-[#FAF8F5] sm:col-span-2"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9A652A]" aria-hidden="true" />
                  <span className="break-all">{STORE_INFO.email}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
