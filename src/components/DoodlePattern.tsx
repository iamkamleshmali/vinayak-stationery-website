export default function DoodlePattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.035]"
    >
      <svg className="h-full w-full text-[#111111]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="vinayak-stationery-doodles"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            {/* Fountain pen */}
            <g transform="translate(26 24) rotate(-22)">
              <path
                d="M12 2L20 18L15 36H9L4 18L12 2Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M12 2V16" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="12" cy="17" r="1.5" fill="currentColor" />
            </g>

            {/* Ruled notebook */}
            <g transform="translate(132 22) rotate(8)">
              <rect
                x="2"
                y="2"
                width="30"
                height="38"
                rx="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M9 2V40M14 12H26M14 20H26M14 28H23"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>

            {/* Sparkle star */}
            <path
              d="M208 106L211 114L219 117L211 120L208 128L205 120L197 117L205 114L208 106Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Gift box with ribbon */}
            <g transform="translate(46 138) rotate(-6)">
              <rect
                x="4"
                y="14"
                width="32"
                height="24"
                rx="3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <rect
                x="2"
                y="9"
                width="36"
                height="6"
                rx="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M20 9V38M20 9C16 4 11 4 11 7.5C11 9.5 16 9.5 20 9ZM20 9C24 4 29 4 29 7.5C29 9.5 24 9.5 20 9Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </g>

            {/* Perfume bottle */}
            <g transform="translate(154 146) rotate(10)">
              <rect
                x="6"
                y="14"
                width="24"
                height="26"
                rx="6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <rect
                x="13"
                y="8"
                width="10"
                height="6"
                rx="1.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M14 4H22M18 4V8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Small secondary star */}
            <path
              d="M104 92L106 97L111 99L106 101L104 106L102 101L97 99L102 97L104 92Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vinayak-stationery-doodles)" />
      </svg>
    </div>
  );
}
