"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import {
  CONSENT_EVENT_NAME,
  getStoredConsent,
} from "@/lib/analytics";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function AnalyticsProvider() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    setConsented(getStoredConsent() === "accepted");

    function handleConsentUpdate(event: Event) {
      const customEvent = event as CustomEvent<"accepted" | "declined">;
      setConsented(customEvent.detail === "accepted");
    }

    window.addEventListener(CONSENT_EVENT_NAME, handleConsentUpdate);
    return () => {
      window.removeEventListener(CONSENT_EVENT_NAME, handleConsentUpdate);
    };
  }, []);

  if (!consented) return null;

  return (
    <>
      <Analytics />
      {GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              GA_MEASUREMENT_ID
            )}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
    </>
  );
}
