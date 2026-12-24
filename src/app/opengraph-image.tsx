import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
                  width="56"
                  height="56"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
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
