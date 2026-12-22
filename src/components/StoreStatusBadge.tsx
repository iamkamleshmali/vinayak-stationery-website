"use client";

import { useEffect, useState } from "react";

interface StoreStatus {
  isOpen: boolean;
  label: string;
}

const OPEN_MINUTES = 9 * 60; // 9:00 AM IST
const CLOSE_MINUTES = 22 * 60 + 30; // 10:30 PM IST

function getStoreStatusIST(): StoreStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const hourPart = parts.find((p) => p.type === "hour")?.value ?? "0";
  const minutePart = parts.find((p) => p.type === "minute")?.value ?? "0";
  const hour = Number.parseInt(hourPart, 10) % 24;
  const minute = Number.parseInt(minutePart, 10);
  const totalMinutes = hour * 60 + minute;

  if (totalMinutes >= OPEN_MINUTES && totalMinutes < CLOSE_MINUTES) {
    return {
      isOpen: true,
      label: "OPEN NOW • Closes 10:30 PM",
    };
  }

  return {
    isOpen: false,
    label:
      totalMinutes < OPEN_MINUTES
        ? "CLOSED • Opens 9:00 AM"
        : "CLOSED • Opens Tomorrow",
  };
}

export default function StoreStatusBadge() {
  const [status, setStatus] = useState<StoreStatus | null>(null);

  useEffect(() => {
    setStatus(getStoreStatusIST());
    const interval = setInterval(() => {
      setStatus(getStoreStatusIST());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  if (!status) {
    return (
      <span className="inline-flex min-h-[34px] items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-3.5 py-1 font-mono text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111]">
        <span
          className="h-2.5 w-2.5 rounded-full border border-[#111111] bg-[#69F0AE]"
          aria-hidden="true"
        />
        <span>OPEN DAILY • 9:00 AM – 10:30 PM</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex min-h-[34px] items-center gap-2 rounded-full border-2 border-[#111111] px-3.5 py-1 font-mono text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111] ${
        status.isOpen ? "bg-[#69F0AE]" : "bg-[#FF8A80]"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full border border-[#111111] ${
          status.isOpen ? "bg-[#15803D]" : "bg-[#B91C1C]"
        }`}
        aria-hidden="true"
      />
      <span>{status.label}</span>
    </span>
  );
}
