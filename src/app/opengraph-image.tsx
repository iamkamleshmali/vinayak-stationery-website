import { ImageResponse } from "next/og";

export const alt =
  "Vinayak Stationery and Gifts Shop — 5.0★ Rated in Sector 14, Kopar Khairane, Navi Mumbai";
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
        {/* Top Row: Monogram Logo + Rating Pill */}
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
                width: "72px",
                height: "72px",
                borderRadius: "18px",
                backgroundColor: "#1B3B36",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FAF8F5",
                fontSize: "40px",
                fontWeight: 700,
                border: "2px solid #C88A4B",
              }}
            >
              V
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#1B3B36",
                  letterSpacing: "0.08em",
                }}
              >
                VINAYAK
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#9A652A",
                  letterSpacing: "0.18em",
                  fontFamily: "sans-serif",
                }}
              >
                STATIONERY • GIFTS • CARE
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
              fontSize: "22px",
              fontWeight: 700,
              color: "#1B3B36",
              fontFamily: "sans-serif",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#C88A4B"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
            </svg>
            <span style={{ color: "#9A652A" }}>5.0</span>
            <span>(266+ Reviews on Google)</span>
          </div>
        </div>

        {/* Center Editorial Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#1B3B36",
            }}
          >
            Vinayak Stationery and Gifts Shop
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
