import { STORE_INFO } from "@/data/store";

interface BrandLogoProps {
  variant?: "default" | "light";
}

export default function BrandLogo({ variant = "default" }: BrandLogoProps) {
  const isLight = variant === "light";
  const titleColor = isLight ? "text-[#FFFDF5]" : "text-[#111111]";
  const subColor = isLight ? "text-[#FFE55C]" : "text-[#111111]";

  return (
    <span className="inline-flex items-center gap-3">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FFE55C] shadow-[3px_3px_0px_#111111]">
        <svg
          width="34"
          height="34"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Vinayak Stationery and Gifts Shop V-Monogram pencil and gift bow emblem"
          className="h-8 w-8"
        >
          {/* Right stroke of V: crisp #FFFDF5 ribbon/tag bar */}
          <path
            d="M41.5 16L51 20.2L34.5 52L27 48.5L41.5 16Z"
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M46.2 18.2L30.8 50.2"
            stroke="#FF8A80"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Left stroke of V: sharp #FFFDF5 striped pencil */}
          <path
            d="M10.5 16.5L19.5 12.2L31 40.5L22 44.8L10.5 16.5Z"
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M15 14.4L26.5 42.6"
            stroke="#111111"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M22 44.8L31 40.5L31.5 52L22 44.8Z"
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path d="M27.5 49L31.2 47.2L31.5 52L27.5 49Z" fill="#111111" />

          {/* Coral (#FF8A80) gift bow topping the right stroke */}
          <path
            d="M46 15C39.5 8 33.5 13 39.5 18L46 15Z"
            fill="#FF8A80"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M46 15C50.8 7.2 57.5 12 51.8 18L46 15Z"
            fill="#FF8A80"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle
            cx="46"
            cy="15.5"
            r="3.4"
            fill="#FF8A80"
            stroke="#111111"
            strokeWidth="2.8"
          />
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
