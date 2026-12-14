import { STORE_INFO } from "@/data/store";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export default function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-[#FAF8F5]" : "text-[#1B3B36]";
  const subColor = variant === "light" ? "text-[#E6B885]" : "text-[#9A652A]";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Vinayak geometric V nib and gift ribbon monogram"
        className="h-10 w-10 shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={variant === "light" ? "#FAF8F5" : "#1B3B36"}
        />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="13.5"
          stroke="#C88A4B"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Gift ribbon bow motif */}
        <path
          d="M32 16C28.5 11.5 22.5 11.5 22.5 15.5C22.5 18.2 26.8 18.8 32 17.5C37.2 18.8 41.5 18.2 41.5 15.5C41.5 11.5 35.5 11.5 32 16Z"
          stroke="#C88A4B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Geometric V nib strokes */}
        <path
          d="M17 20L32 50L47 20"
          stroke={variant === "light" ? "#1B3B36" : "#FAF8F5"}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 25V41"
          stroke="#C88A4B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="24" r="2.2" fill="#C88A4B" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-bold tracking-[0.06em] sm:text-xl ${titleColor}`}
        >
          {STORE_INFO.brandTitle}
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${subColor}`}
        >
          {STORE_INFO.brandSubtitle}
        </span>
      </span>
    </span>
  );
}
