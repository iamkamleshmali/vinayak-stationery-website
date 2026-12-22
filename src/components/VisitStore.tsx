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
import StoreStatusBadge from "@/components/StoreStatusBadge";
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
      className="relative z-10 scroll-mt-20 border-b-[3px] border-[#111111] bg-[#FF8A80]/25 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border-2 border-[#111111] bg-[#FF8A80] px-3.5 py-1 font-mono text-xs font-extrabold tracking-wider text-[#111111] uppercase shadow-[2px_2px_0px_#111111]">
              Visit Our Neighbourhood Store
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              Find Us in Sector 14, Kopar Khairane
            </h2>
            <p className="mt-2.5 text-base font-medium text-[#222222]">
              Stop by our storefront on Kopar Khairane Road for stationery,
              gifts, cosmetics, toys, sports gear, or B&amp;W / Colour Xerox.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Framed Storefront Exterior + Map Preview */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col gap-6">
              {/* Storefront Exterior Photo */}
              <div className="overflow-hidden rounded-2xl border-[3px] border-[#111111] bg-white shadow-[4px_4px_0px_#111111]">
                <div className="relative overflow-hidden border-b-[3px] border-[#111111] bg-[#FFFDF5]">
                  <Image
                    src="/images/store-front.webp"
                    alt="Vinayak Stationery and Gifts Shop exterior storefront with yellow signboard at 104/5, Sector 14, Kopar Khairane, Navi Mumbai"
                    width={1024}
                    height={492}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="bg-[#FFE55C] px-4 py-3">
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#111111] sm:text-sm">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{STORE_INFO.visitBadge}</span>
                  </div>
                </div>
              </div>

              {/* Compact Google Map Preview Card */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border-[3px] border-[#111111] bg-white shadow-[4px_4px_0px_#111111]">
                <div className="relative h-48 w-full border-b-[3px] border-[#111111] bg-[#FFFDF5]">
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
                <div className="flex flex-col items-start justify-between gap-3 bg-[#FFFDF5] px-4 py-3 sm:flex-row sm:items-center">
                  <span className="font-mono text-xs font-bold text-[#111111]">
                    Sector 14, Kopar Khairane Rd
                  </span>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nb-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#82B1FF] px-4 py-2 text-xs font-extrabold text-[#111111] sm:w-auto"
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
            <div className="flex h-full flex-col justify-between rounded-2xl border-[3px] border-[#111111] bg-white p-6 shadow-[4px_4px_0px_#111111] sm:p-8">
              <div className="space-y-6">
                {/* Address & Copy Button */}
                <div>
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FFE55C] text-[#111111] shadow-[2px_2px_0px_#111111]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#111111]">
                        {STORE_INFO.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#222222] sm:text-base">
                        {STORE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pl-14">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="nb-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#FFFDF5] px-5 py-2 text-xs font-extrabold text-[#111111]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied!</span>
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
                <div className="flex items-center gap-3.5 border-t-2 border-dashed border-[#111111]/30 pt-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#69F0AE] text-[#111111] shadow-[2px_2px_0px_#111111]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-extrabold tracking-wider text-[#444444] uppercase">
                      Store Hours
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-[#111111] sm:text-base">
                      {STORE_INFO.hours}
                    </p>
                    <div className="mt-2">
                      <StoreStatusBadge />
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Contact Actions */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t-2 border-dashed border-[#111111]/30 pt-6 sm:grid-cols-2">
                <a
                  href={STORE_INFO.phoneHref}
                  className="nb-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#111111] px-4 py-3 text-sm font-extrabold text-[#FFE55C]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {STORE_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#FF8A80] px-4 py-3 text-sm font-extrabold text-[#111111]"
                >
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{STORE_INFO.instagramHandle}</span>
                </a>

                <a
                  href={STORE_INFO.emailHref}
                  className="nb-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#FFFDF5] px-4 py-3 text-sm font-bold text-[#111111] sm:col-span-2"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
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
