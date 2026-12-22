const TICKER_TEXT =
  "Free Local Home Delivery • Xerox & Colour Print Available • Sector 14, Kopar Khairane";

export default function TopMarquee() {
  return (
    <div
      id="top"
      className="relative z-50 overflow-hidden border-b-[3px] border-[#111111] bg-[#111111] py-2 text-[#FFE55C]"
    >
      <div className="animate-zine-marquee flex items-center whitespace-nowrap font-mono text-xs font-bold tracking-wider uppercase sm:text-[13px]">
        <span className="px-6">{TICKER_TEXT}</span>
        <span aria-hidden="true" className="text-[#FF8A80]">
          ★
        </span>
        <span aria-hidden="true" className="px-6">
          {TICKER_TEXT}
        </span>
        <span aria-hidden="true" className="text-[#69F0AE]">
          ★
        </span>
        <span aria-hidden="true" className="px-6">
          {TICKER_TEXT}
        </span>
        <span aria-hidden="true" className="text-[#82B1FF]">
          ★
        </span>
        <span aria-hidden="true" className="px-6">
          {TICKER_TEXT}
        </span>
        <span aria-hidden="true" className="text-[#FFE55C]">
          ★
        </span>
      </div>
    </div>
  );
}
