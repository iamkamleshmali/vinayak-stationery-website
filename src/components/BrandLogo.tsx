import { STORE_INFO } from "@/data/store";

interface BrandLogoProps {
  variant?: "default" | "light";
}

export default function BrandLogo({ variant = "default" }: BrandLogoProps) {
  const isLight = variant === "light";
  const ink = "#111111";
  const accent = "#FFE55C";
  const fillBg = "#FFFDF5";
  const titleColor = isLight ? "text-[#FFFDF5]" : "text-[#111111]";
  const subColor = isLight ? "text-[#FFE55C]" : "text-[#111111]";

  return (
    <span className="inline-flex items-center gap-3">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FFE55C] shadow-[2px_2px_0px_#111111]">
        <svg
          width="32"
          height="32"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Vinayak Stationery and Gifts Shop notebook, gift box, and pen emblem"
          className="h-8 w-8"
        >
          {/* Open notebook */}
          <path
            d="M11 26.5C16 24.2 22.5 25 27 28V48C22.5 45.4 16 45 11 47V26.5Z"
            fill={fillBg}
            stroke={ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M43 26.5C38 24.2 31.5 25 27 28V48C31.5 45.4 38 45 43 47V26.5Z"
            fill={fillBg}
            stroke={ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 34H22.5M15.5 39H21.5"
            stroke={ink}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Gift box */}
          <rect
            x="30"
            y="34"
            width="19"
            height="15"
            rx="2"
            fill="#FF8A80"
            stroke={ink}
            strokeWidth="2.8"
          />
          <rect
            x="28"
            y="30"
            width="23"
            height="5"
            rx="1.5"
            fill={accent}
            stroke={ink}
            strokeWidth="2.6"
          />
          <path d="M39.5 30V49" stroke={ink} strokeWidth="2.8" />
          {/* Fountain pen */}
          <g transform="translate(43 8) rotate(24)">
            <path
              d="M5 1.5L9.5 11L7.5 29H2.5L0.5 11L5 1.5Z"
              fill="#69F0AE"
              stroke={ink}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d="M5 1.5V11" stroke={ink} strokeWidth="2.2" />
          </g>
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight uppercase sm:text-xl ${titleColor}`}
        >
          {STORE_INFO.brandTitle}
        </span>
        <span
          className={`mt-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${subColor}`}
        >
          {STORE_INFO.brandSubtitle}
        </span>
      </span>
    </span>
  );
}
