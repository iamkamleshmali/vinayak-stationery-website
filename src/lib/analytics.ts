"use client";

export const CONSENT_STORAGE_KEY = "vinayak_cookie_consent";
export const CONSENT_EVENT_NAME = "vinayak-consent-updated";

export type ConsentState = "accepted" | "declined" | null;

export function getStoredConsent(): ConsentState {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
    return null;
  } catch {
    return null;
  }
}

export function setStoredConsent(value: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(
      new CustomEvent(CONSENT_EVENT_NAME, { detail: value })
    );
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    va?: (event: string, data?: Record<string, unknown>) => void;
  }
}

/**
 * Fires privacy-friendly custom event tracking for WhatsApp CTAs only when
 * the visitor has opted in via the Cookie Consent banner.
 */
export function trackWhatsAppClick(source: string): void {
  if (getStoredConsent() !== "accepted") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_cta_click", {
        event_category: "engagement",
        event_label: source,
      });
    }
    if (typeof window.va === "function") {
      window.va("event", { name: "whatsapp_cta_click", source });
    }
  } catch {
    // Never block user navigation on analytics errors
  }
}
