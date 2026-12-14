import type { IllustrationKey } from "@/data/store";

export default function CategoryIllustration({
  kind,
}: {
  kind: IllustrationKey;
}) {
  if (kind === "stationery") {
    return (
      <svg
        viewBox="0 0 180 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-24 w-40 text-[#1B3B36]"
      >
        {/* Spiral notebook */}
        <rect
          x="22"
          y="18"
          width="62"
          height="76"
          rx="8"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M35 18V94M44 36H72M44 48H72M44 60H64"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="22" cy="30" r="3" fill="#C88A4B" />
        <circle cx="22" cy="46" r="3" fill="#C88A4B" />
        <circle cx="22" cy="62" r="3" fill="#C88A4B" />
        <circle cx="22" cy="78" r="3" fill="#C88A4B" />
        {/* Fountain pen */}
        <g transform="translate(104 20) rotate(14)">
          <path
            d="M14 2L24 22L18 68H10L4 22L14 2Z"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M14 2V22" stroke="#C88A4B" strokeWidth="2" />
          <circle cx="14" cy="24" r="2.5" fill="#C88A4B" />
          <path d="M9 52H19" stroke="currentColor" strokeWidth="2" />
        </g>
        {/* Ruler / calculator hint */}
        <rect
          x="128"
          y="46"
          width="32"
          height="46"
          rx="5"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect x="134" y="52" width="20" height="10" rx="2" fill="#DFEAE3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="137" cy="70" r="2" fill="currentColor" />
        <circle cx="144" cy="70" r="2" fill="currentColor" />
        <circle cx="151" cy="70" r="2" fill="currentColor" />
        <circle cx="137" cy="79" r="2" fill="currentColor" />
        <circle cx="144" cy="79" r="2" fill="currentColor" />
        <circle cx="151" cy="79" r="2" fill="#C88A4B" />
      </svg>
    );
  }

  if (kind === "gifts") {
    return (
      <svg
        viewBox="0 0 180 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-24 w-40 text-[#1B3B36]"
      >
        {/* Gift box */}
        <rect
          x="28"
          y="42"
          width="66"
          height="50"
          rx="6"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <rect
          x="23"
          y="31"
          width="76"
          height="13"
          rx="4"
          fill="#EFE1D0"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path d="M61 31V92" stroke="#C88A4B" strokeWidth="3" />
        <path
          d="M61 31C54 19 42 19 42 26C42 30.5 52 31 61 31ZM61 31C68 19 80 19 80 26C80 30.5 70 31 61 31Z"
          fill="#FFFFFF"
          stroke="#C88A4B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Ceramic mug */}
        <path
          d="M112 48H146V78C146 85.7 139.7 92 132 92H126C118.3 92 112 85.7 112 78V48Z"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M146 54H153C157.4 54 161 57.6 161 62V66C161 70.4 157.4 74 153 74H146"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="124" cy="67" r="2.2" fill="currentColor" />
        <circle cx="134" cy="67" r="2.2" fill="currentColor" />
        <path d="M126 73C127.5 75 130.5 75 132 73" stroke="#C88A4B" strokeWidth="2" strokeLinecap="round" />
        {/* Sparkles */}
        <path
          d="M126 18L128.5 25L135 27.5L128.5 30L126 37L123.5 30L117 27.5L123.5 25L126 18Z"
          fill="#C88A4B"
        />
      </svg>
    );
  }

  if (kind === "cosmetics") {
    return (
      <svg
        viewBox="0 0 180 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-24 w-40 text-[#1B3B36]"
      >
        {/* Perfume flacon */}
        <rect
          x="32"
          y="38"
          width="52"
          height="54"
          rx="14"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <rect
          x="43"
          y="50"
          width="30"
          height="24"
          rx="4"
          fill="#F9ECEB"
          stroke="#C88A4B"
          strokeWidth="1.8"
        />
        <rect
          x="48"
          y="26"
          width="20"
          height="12"
          rx="3"
          fill="#F2DCDA"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M58 17V26M51 17H65" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        {/* Serum dropper / compact */}
        <rect
          x="104"
          y="46"
          width="24"
          height="46"
          rx="6"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path d="M112 30H120V46H112V30Z" fill="#C88A4B" />
        <circle cx="116" cy="25" r="5" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
        {/* Lipstick */}
        <rect
          x="140"
          y="58"
          width="16"
          height="34"
          rx="3"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M143 58V44L153 38V58"
          fill="#C88A4B"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-24 w-40 text-[#1B3B36]"
    >
      {/* Board game die */}
      <rect
        x="24"
        y="40"
        width="44"
        height="44"
        rx="10"
        fill="#FFFFFF"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle cx="36" cy="52" r="3" fill="currentColor" />
      <circle cx="56" cy="52" r="3" fill="currentColor" />
      <circle cx="46" cy="62" r="3.2" fill="#C88A4B" />
      <circle cx="36" cy="72" r="3" fill="currentColor" />
      <circle cx="56" cy="72" r="3" fill="currentColor" />
      {/* Badminton racket */}
      <g transform="translate(86 16) rotate(22)">
        <ellipse
          cx="22"
          cy="24"
          rx="17"
          ry="21"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M12 14V34M22 6V42M32 14V34M8 24H36"
          stroke="#C88A4B"
          strokeWidth="1.4"
        />
        <path d="M22 45V72" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* Imitation jewellery gem motif */}
      <path
        d="M142 60L154 72L142 90L130 72L142 60Z"
        fill="#FFFFFF"
        stroke="#C88A4B"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M130 72H154" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
