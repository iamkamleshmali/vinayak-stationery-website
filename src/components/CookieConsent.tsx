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
      className="fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border-[3px] border-[#111111] bg-[#FFFDF5] p-4 shadow-[6px_6px_0px_#111111] sm:left-6 sm:right-auto sm:p-5 md:bottom-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FFE55C] text-[#111111]">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className="text-xs font-semibold leading-relaxed text-[#111111] sm:text-sm">
            We use essential storage for your preferences and optional
            privacy-friendly analytics to improve our store experience.{" "}
            <Link
              href="/privacy-policy"
              className="font-extrabold text-[#111111] underline decoration-2 underline-offset-2 hover:bg-[#FFE55C]"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleDecision("accepted")}
              className="nb-press inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-[#111111] bg-[#69F0AE] px-5 py-2 text-xs font-extrabold text-[#111111]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleDecision("declined")}
              className="nb-press inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-[#111111] bg-white px-5 py-2 text-xs font-extrabold text-[#111111]"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
