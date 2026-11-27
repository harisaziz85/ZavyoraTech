import React from 'react';

export default function Logo({ className = "h-9" }) {
  return (
    <div className={`flex items-center gap-3 select-none cursor-pointer ${className}`}>
      {/* Dynamic Modern Tech SVG Logo Mark inspired by AlrightTech geometry */}
      <svg
        viewBox="0 0 170 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto overflow-visible"
      >
        <defs>
          <linearGradient id="cyanGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#00A7E1" />
          </linearGradient>
          <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>
        </defs>

        {/* Dynamic Stylized Tech 'Z' Crest Icon */}
        <g transform="translate(2, 6)">
          {/* Top cyan geometric wing */}
          <path
            d="M0 4L28 4L38 16L18 16L0 4Z"
            fill="url(#cyanGradient)"
            filter="url(#glowEffect)"
          />
          {/* Main bold diagonal polygon slash in pure tech white */}
          <path
            d="M38 16L14 36L26 36L44 16H38Z"
            fill="#FFFFFF"
          />
          {/* Bottom baseline cyber bar */}
          <path
            d="M12 36L38 36L44 42L4 42L12 36Z"
            fill="url(#cyanGradient)"
          />
          {/* High-tech accent dot */}
          <circle cx="43" cy="6" r="3.5" fill="#00E5FF" />
        </g>

        {/* Wordmark: ZAVYORA (White bold) */}
        <text
          x="56"
          y="28"
          fill="#FFFFFF"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="0.08em"
        >
          ZAVYORA
        </text>

        {/* AlrightTech style Sub-pill badge for TECH */}
        <g transform="translate(56, 35)">
          {/* Cyan Pill box like Alright Tech's "TECH" banner */}
          <rect
            x="0"
            y="0"
            width="68"
            height="15"
            rx="3"
            fill="#00A7E1"
          />
          <text
            x="34"
            y="11.5"
            fill="#FFFFFF"
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="900"
            fontSize="10"
            letterSpacing="0.22em"
            textAnchor="middle"
          >
            TECH
          </text>

          {/* Alright Tech style accent side lines */}
          <line x1="74" y1="7.5" x2="108" y2="7.5" stroke="#00A7E1" strokeWidth="1.5" strokeOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
