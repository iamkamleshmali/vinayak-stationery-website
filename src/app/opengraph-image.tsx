import { ImageResponse } from "next/og";

export const alt =
  "Vinayak Stationery and Gifts Shop — 5.0 Rated in Sector 14, Kopar Khairane, Navi Mumbai";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const CATEGORY_STICKERS = [
  { label: "Stationery", bg: "#FFE55C" },
  { label: "Gifts", bg: "#FF8A80" },
  { label: "Cosmetics", bg: "#69F0AE" },
  { label: "Games", bg: "#82B1FF" },
  { label: "Xerox & Free Local Home Delivery", bg: "#FFFFFF" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFDF5",
          backgroundImage:
            "radial-gradient(rgba(17, 17, 17, 0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
          padding: "38px 46px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Main Neo-Brutalist Zine Card */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#FFFDF5",
            border: "4px solid #111111",
            borderRadius: "24px",
            boxShadow: "10px 10px 0px #111111",
            padding: "36px 44px",
          }}
        >
          {/* Top Row: Zine Emblem + Rating Sticker Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "76px",
                  height: "76px",
                  borderRadius: "16px",
                  backgroundColor: "#FFE55C",
                  border: "3px solid #111111",
                  boxShadow: "4px 4px 0px #111111",
                }}
              >
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11 26.5C16 24.2 22.5 25 27 28V48C22.5 45.4 16 45 11 47V26.5Z"
                    fill="#FFFDF5"
                    stroke="#111111"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M43 26.5C38 24.2 31.5 25 27 28V48C31.5 45.4 38 45 43 47V26.5Z"
                    fill="#FFFDF5"
                    stroke="#111111"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15.5 34H22.5M15.5 39H21.5"
                    stroke="#111111"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <rect
                    x="30"
                    y="34"
                    width="19"
                    height="15"
                    rx="2"
                    fill="#FF8A80"
                    stroke="#111111"
                    strokeWidth="2.8"
                  />
                  <rect
                    x="28"
                    y="30"
                    width="23"
                    height="5"
                    rx="1.5"
                    fill="#FFE55C"
                    stroke="#111111"
                    strokeWidth="2.6"
                  />
                  <path d="M39.5 30V49" stroke="#111111" strokeWidth="2.8" />
                  <g transform="translate(43 8) rotate(24)">
                    <path
                      d="M5 1.5L9.5 11L7.5 29H2.5L0.5 11L5 1.5Z"
                      fill="#69F0AE"
                      stroke="#111111"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />
                    <path d="M5 1.5V11" stroke="#111111" strokeWidth="2.2" />
                  </g>
                </svg>
              </div>

              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "34px",
                    fontWeight: 900,
                    color: "#111111",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  VINAYAK
                </span>
                <span
                  style={{
                    marginTop: "6px",
                    fontSize: "15px",
                    fontWeight: 800,
                    color: "#111111",
                    letterSpacing: "0.14em",
                    fontFamily: "monospace",
                  }}
                >
                  STATIONERY &amp; GIFTS SHOP
                </span>
              </div>
            </div>

            {/* Rating Pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: "#FFE55C",
                border: "3px solid #111111",
                borderRadius: "999px",
                boxShadow: "4px 4px 0px #111111",
                padding: "10px 22px",
                fontSize: "20px",
                fontWeight: 800,
                color: "#111111",
                fontFamily: "monospace",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="#111111"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
              </svg>
              <span>5.0 • 266+ Reviews</span>
            </div>
          </div>

          {/* Center Display Headline + Category Sticker Pills */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "22px",
            }}
          >
            <div
              style={{
                fontSize: "52px",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: "#111111",
              }}
            >
              VINAYAK — STATIONERY &amp; GIFTS SHOP
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              {CATEGORY_STICKERS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: item.bg,
                    border: "2px solid #111111",
                    borderRadius: "999px",
                    boxShadow: "3px 3px 0px #111111",
                    padding: "8px 18px",
                    fontSize: "20px",
                    fontWeight: 800,
                    color: "#111111",
                  }}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Strip: Address + Bold WhatsApp CTA Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "3px solid #111111",
              paddingTop: "22px",
              gap: "20px",
            }}
          >
            <span
              style={{
                fontSize: "19px",
                color: "#111111",
                fontWeight: 800,
                fontFamily: "monospace",
              }}
            >
              104/5, Sector 14, Kopar Khairane, Navi Mumbai • Open Daily till
              10:30 PM
            </span>

            <span
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#69F0AE",
                color: "#111111",
                border: "2px solid #111111",
                borderRadius: "14px",
                boxShadow: "4px 4px 0px #111111",
                padding: "12px 22px",
                fontSize: "20px",
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              WhatsApp: +91 8879443068
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
