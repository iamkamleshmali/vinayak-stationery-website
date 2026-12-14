"use client";

import type { ReactNode } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

interface WhatsAppLinkProps {
  href: string;
  trackingSource: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export default function WhatsAppLink({
  href,
  trackingSource,
  className,
  ariaLabel,
  children,
}: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppClick(trackingSource)}
      className={className}
    >
      {children}
    </a>
  );
}
