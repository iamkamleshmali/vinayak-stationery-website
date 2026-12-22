import { ImageResponse } from "next/og";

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
          width="132"
          height="132"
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
    ),
    {
      ...size,
    }
  );
}
