import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFE55C",
          border: "10px solid #111111",
          borderRadius: "36px",
        }}
      >
        <svg
          width="136"
          height="136"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Right stroke of V: crisp #FFFDF5 ribbon/tag bar */}
          <path
            d="M41.5 18L50 21.8L34.5 50.5L27.5 47.5L41.5 18Z"
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M45.8 20L31 49"
            stroke="#FF8A80"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Left stroke of V: sharp #FFFDF5 striped pencil */}
          <path
            d="M11.5 18.5L20 14.5L30.8 40.5L22.3 44.5L11.5 18.5Z"
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 16.5L26.5 42.5"
            stroke="#111111"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M22.3 44.5L30.8 40.5L31.5 51L22.3 44.5Z"
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M27.6 48.2L31.2 46.5L31.5 51L27.6 48.2Z" fill="#111111" />

          {/* Coral (#FF8A80) gift bow topping the right stroke */}
          <path
            d="M45.5 17C39.5 10.5 34 15 39.5 19.8L45.5 17Z"
            fill="#FF8A80"
            stroke="#111111"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M45.5 17C50 9.5 56.5 14 51 19.8L45.5 17Z"
            fill="#FF8A80"
            stroke="#111111"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle
            cx="45.5"
            cy="17.5"
            r="3.2"
            fill="#FF8A80"
            stroke="#111111"
            strokeWidth="2.6"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
