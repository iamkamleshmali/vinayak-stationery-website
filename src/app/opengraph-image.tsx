import { ImageResponse } from "next/og";

export const alt =
  "Vinayak Stationery and Gifts Shop — 5.0 Rated in Sector 14, Kopar Khairane, Navi Mumbai";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "56px 64px",
          border: "16px solid #1B3B36",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top Row: Stationery & Gift Emblem + Rating Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <svg
              width="84"
              height="84"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="32"
                cy="33"
                r="27"
                fill="#FFFFFF"
                stroke="#C88A4B"
                strokeWidth="2"
              />
              <path
                d="M11 49.5H53"
                stroke="#1B3B36"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M16 53H48"
                stroke="#C88A4B"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M13 28.5C17.5 26.5 23.5 27.2 27.5 29.8V47.5C23.5 45.2 17.5 44.8 13 46.5V28.5Z"
                fill="#FAF8F5"
                stroke="#1B3B36"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M41.5 28.5C37 26.5 31.5 27.2 27.5 29.8V47.5C31.5 45.2 37 44.8 41.5 46.5V28.5Z"
                fill="#FAF8F5"
                stroke="#1B3B36"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path d="M21 27.5V41L23 39L25 41V28.5" fill="#C88A4B" />
              <rect
                x="29.5"
                y="33.5"
                width="17"
                height="14"
                rx="2"
                fill="#FAF8F5"
                stroke="#1B3B36"
                strokeWidth="2.2"
              />
              <rect
                x="28"
                y="30"
                width="20"
                height="4.2"
                rx="1.4"
                fill="#FAF8F5"
                stroke="#1B3B36"
                strokeWidth="2"
              />
              <path d="M38 30V47.5" stroke="#C88A4B" strokeWidth="2.5" />
              <path
                d="M38 30C35.2 25.8 31 26.2 31.4 28.7C31.7 30.2 34.8 30.3 38 30ZM38 30C40.8 25.8 45 26.2 44.6 28.7C44.3 30.2 41.2 30.3 38 30Z"
                fill="#FAF8F5"
                stroke="#C88A4B"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M49 12L54.5 21L46 37L41.5 35L45.5 18L49 12Z"
                fill="#1B3B36"
              />
            </svg>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#1B3B36",
                  letterSpacing: "0.08em",
                }}
              >
                VINAYAK
              </span>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#9A652A",
                  letterSpacing: "0.18em",
                  fontFamily: "sans-serif",
                }}
              >
                STATIONERY &amp; GIFTS SHOP
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#F7EFE6",
              border: "2px solid #E6E0D6",
              borderRadius: "999px",
              padding: "12px 24px",
              fontSize: "20px",
              fontWeight: 700,
              color: "#1B3B36",
              fontFamily: "sans-serif",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="#C88A4B"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
            </svg>
            <span style={{ color: "#9A652A" }}>5.0</span>
            <span>(266+ Reviews) • Sector 14, Kopar Khairane</span>
          </div>
        </div>

        {/* Center Editorial Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.14,
              color: "#1B3B36",
            }}
          >
            VINAYAK — STATIONERY &amp; GIFTS SHOP
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#3F4A47",
              fontFamily: "sans-serif",
            }}
          >
            Stationery, Gift Articles, Cosmetics, Toys, Imitation Jewellery,
            Sports Items &amp; Xerox — Free Local Home Delivery
          </div>
        </div>

        {/* Bottom Address & WhatsApp Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E6E0D6",
            paddingTop: "24px",
            fontFamily: "sans-serif",
          }}
        >
          <span style={{ fontSize: "20px", color: "#1B3B36", fontWeight: 600 }}>
            104/5, Sector 14, Kopar Khairane, Navi Mumbai • Open Daily till 10:30 PM
          </span>
          <span
            style={{
              backgroundColor: "#15803D",
              color: "#FFFFFF",
              padding: "12px 24px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            WhatsApp: +91 8879443068
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
