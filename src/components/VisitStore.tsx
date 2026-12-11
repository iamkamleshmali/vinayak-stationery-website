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
import { STORE_INFO } from "@/data/store";

export default function VisitStore() {
  const [copied, setCopied] = useState(false);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(STORE_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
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
      className="scroll-mt-20 bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold tracking-[0.16em] text-[#C88A4B] uppercase">
            Visit Our Neighbourhood Store
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1B3B36] sm:text-4xl">
            Find Us in Sector 14, Kopar Khairane
          </h2>
          <p className="mt-3 text-base text-[#4A5552]">
            Drop by for stationery, curated gifts, cosmetics, toys, sports
            gear, or urgent Xerox—we are open every day until late evening.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Store Address & Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-white p-6 shadow-xs sm:p-8 lg:col-span-6">
            <div className="space-y-6">
              {/* Storefront Exterior Mini Banner */}
              <div className="flex items-center gap-4 rounded-xl border border-[#E7E2D8] bg-[#FAF8F5] p-3">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E7E2D8] bg-[#F3EFEA]">
                  <Image
                    src="/images/store-front.jpg"
                    alt="Vinayak Stationery and Gifts Shop exterior storefront in Sector 14, Kopar Khairane"
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#C88A4B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#A1682E]">
                    Walk-in &amp; Pickup Counter
                  </span>
                  <p className="mt-1 font-serif text-sm font-semibold text-[#1B3B36] sm:text-base">
                    Look for the Vinayak Stationery signboard
                  </p>
                  <p className="text-xs text-[#5C6663]">
                    Sector 14, Kopar Khairane Rd
                  </p>
                </div>
              </div>

              {/* Address Block */}
              <div>
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EFEA] text-[#C88A4B]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#1B3B36]">
                      {STORE_INFO.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4A5552] sm:text-base">
                      {STORE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pl-13.5">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1B3B36] transition-all hover:border-[#C88A4B]/60 hover:bg-[#F3EFEA]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span className="text-[#15803D]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Store Hours */}
              <div className="flex items-center gap-3.5 border-t border-[#E7E2D8] pt-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EFEA] text-[#1B3B36]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#6B7572] uppercase">
                    Store Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1B3B36] sm:text-base">
                    {STORE_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E7E2D8] pt-6 sm:grid-cols-2">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B36] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#132B27]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Now ({STORE_INFO.phoneDisplay})</span>
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E7E2D8] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#1B3B36] transition-all hover:border-[#C88A4B] hover:bg-[#F3EFEA]"
              >
                <Instagram
                  className="h-4 w-4 shrink-0 text-[#C88A4B]"
                  aria-hidden="true"
                />
                <span>Instagram ({STORE_INFO.instagramHandle})</span>
              </a>

              <a
                href={STORE_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E7E2D8] bg-white px-4 py-3 text-sm font-medium text-[#374340] transition-all hover:border-[#1B3B36]/40 hover:bg-[#F3EFEA] sm:col-span-2"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-[#1B3B36]"
                  aria-hidden="true"
                />
                <span className="truncate">
                  Email ({STORE_INFO.email})
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Preview & Directions Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white shadow-xs lg:col-span-6">
            <div className="relative min-h-[290px] flex-1 bg-[#F3EFEA]">
              <iframe
                title="Vinayak Stationery and Gifts Shop Location Map - Sector 14, Kopar Khairane"
                src="https://www.google.com/maps?q=104%2F5%2C%20Kopar%20Khairane%20Rd%2C%20Sector%2014%2C%20Kopar%20Khairane%2C%20Navi%20Mumbai%2C%20Maharashtra%20400709&output=embed"
                className="h-full min-h-[290px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E7E2D8] bg-[#FAF8F5] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-base font-semibold text-[#1B3B36]">
                  Sector 14, Kopar Khairane Rd
                </p>
                <p className="text-xs text-[#5C6663]">
                  Navi Mumbai, Maharashtra 400709
                </p>
              </div>

              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B36] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#132B27] sm:w-auto"
              >
                <MapPin className="h-4 w-4 text-[#C88A4B]" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
