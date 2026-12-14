"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { getStoredConsent, setStoredConsent } from "@/lib/analytics";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const existing = getStoredConsent();
    if (existing === null) {
      setShowBanner(true);
    }
  }, []);

  if (!showBanner) return null;

  function handleDecision(decision: "accepted" | "declined") {
    setStoredConsent(decision);
    setShowBanner(false);
  }

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5]/95 p-4 shadow-xl backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7EFE6] text-[#9A652A]">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className="text-xs leading-relaxed text-[#2D3835] sm:text-sm">
            We use essential storage for your preferences and optional
            privacy-friendly analytics to improve our store experience.{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-[#1B3B36] underline underline-offset-2 hover:text-[#9A652A]"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleDecision("accepted")}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B3B36] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#132B27]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleDecision("declined")}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E6E0D6] bg-white px-5 py-2 text-xs font-semibold text-[#1B3B36] transition-colors hover:bg-[#F7EFE6]"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
