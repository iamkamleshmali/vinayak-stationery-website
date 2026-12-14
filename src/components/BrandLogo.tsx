import { STORE_INFO } from "@/data/store";

interface BrandLogoProps {
  variant?: "default" | "light";
}

export default function BrandLogo({ variant = "default" }: BrandLogoProps) {
  const isLight = variant === "light";
  const ink = isLight ? "#FAF8F5" : "#1B3B36";
  const gold = isLight ? "#E6B885" : "#C88A4B";
  const fillBg = isLight ? "#132B27" : "#FAF8F5";
  const titleColor = isLight ? "text-[#FAF8F5]" : "text-[#1B3B36]";
  const subColor = isLight ? "text-[#E6B885]" : "text-[#9A652A]";

  return (
    <span className="inline-flex items-center gap-3">
      {/* Option #8: Open notebook with gold bookmark, gift box with gold bow, and fountain pen on a circular plinth */}
      <svg
        width="46"
        height="46"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Vinayak Stationery and Gifts Shop editorial book, gift box, and fountain pen emblem"
        className="h-11 w-11 shrink-0"
      >
        {/* Subtle circular plinth / backdrop */}
        <circle
          cx="32"
          cy="33"
          r="27"
          fill={fillBg}
          stroke={gold}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Ground plinth arc */}
        <path
          d="M11 49.5H53"
          stroke={ink}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16 53H48"
          stroke={gold}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Open notebook / book on left */}
        <path
          d="M13 28.5C17.5 26.5 23.5 27.2 27.5 29.8V47.5C23.5 45.2 17.5 44.8 13 46.5V28.5Z"
          fill={fillBg}
          stroke={ink}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M41.5 28.5C37 26.5 31.5 27.2 27.5 29.8V47.5C31.5 45.2 37 44.8 41.5 46.5V28.5Z"
          fill={fillBg}
          stroke={ink}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Notebook text lines */}
        <path
          d="M16.5 34.5H23.5M16.5 39H22.5"
          stroke={ink}
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Gold bookmark ribbon peeking from left page */}
        <path
          d="M21 27.5V41L23 39L25 41V28.5"
          fill={gold}
          stroke={gold}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Wrapped gift box resting in front-center-right */}
        <rect
          x="29.5"
          y="33.5"
          width="17"
          height="14"
          rx="2"
          fill={fillBg}
          stroke={ink}
          strokeWidth="2.1"
        />
        {/* Gift lid */}
        <rect
          x="28"
          y="30"
          width="20"
          height="4.2"
          rx="1.4"
          fill={fillBg}
          stroke={ink}
          strokeWidth="2"
        />
        {/* Gold ribbon vertical & horizontal */}
        <path d="M38 30V47.5" stroke={gold} strokeWidth="2.4" />
        {/* Gold bow */}
        <path
          d="M38 30C35.2 25.8 31 26.2 31.4 28.7C31.7 30.2 34.8 30.3 38 30ZM38 30C40.8 25.8 45 26.2 44.6 28.7C44.3 30.2 41.2 30.3 38 30Z"
          fill={fillBg}
          stroke={gold}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Fountain pen angled cleanly behind/right */}
        <g transform="translate(42 10) rotate(26)">
          <path
            d="M5 1.5L9.2 10.5L7.4 29H2.6L0.8 10.5L5 1.5Z"
            fill={fillBg}
            stroke={ink}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M5 1.5V10.5" stroke={gold} strokeWidth="1.6" />
          <circle cx="5" cy="11.5" r="1.3" fill={gold} />
          <path d="M2.6 23H7.4" stroke={ink} strokeWidth="1.6" />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-bold tracking-[0.06em] sm:text-xl ${titleColor}`}
        >
          {STORE_INFO.brandTitle}
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.15em] uppercase ${subColor}`}
        >
          {STORE_INFO.brandSubtitle}
        </span>
      </span>
    </span>
  );
}
