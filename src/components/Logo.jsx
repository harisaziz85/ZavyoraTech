import React from 'react';

/**
 * Systems Limited (systemsltd.com) Inspired Enterprise Logo for Zavyora Tech
 * 
 * Features:
 * - "Zavyora Tech" in a single continuous clean line (samne hi "Tech").
 * - Systems Limited exact signature trapezoid / angled geometric accent over the "t" / dot of Tech in electric cyan (#00A7E1 / #00E5FF).
 * - Modern clean typography with crisp kerning.
 */
export default function Logo({ className = "h-9" }) {
  return (
    <div className={`inline-flex items-center select-none cursor-pointer group ${className}`}>
      <svg
        viewBox="0 0 250 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto overflow-visible"
      >
        <defs>
          {/* Systems Ltd Style Vibrant Cyan Gradient */}
          <linearGradient id="sysCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#00A7E1" />
          </linearGradient>

          {/* Soft Cyber Glow Filter */}
          <filter id="sysGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g>
          {/* ============================================================== */}
          {/* SIGNATURE ACCENT: Systems Limited Style Trapezoid Accent Tag   */}
          {/* Positioned right above the 't' in 'Tech'                       */}
          {/* ============================================================== */}
          <polygon
            points="146,4 146,10 162,10 167,4"
            fill="url(#sysCyanGrad)"
            filter="url(#sysGlow)"
            className="group-hover:opacity-100 transition-opacity"
          />

          {/* ============================================================== */}
          {/* WORDMARK: "Zavyora" (Pure White) + "Tech" (Cyan Accent)         */}
          {/* Both on the exact same line horizontally                        */}
          {/* ============================================================== */}
          <text
            x="2"
            y="32"
            fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
            fontWeight="800"
            fontSize="30"
            letterSpacing="-0.03em"
          >
            <tspan fill="#FFFFFF" className="group-hover:text-slate-100 transition-colors">
              Zavyora
            </tspan>
            <tspan dx="9" fill="#00E5FF" fontWeight="700">
              Tech
            </tspan>
          </text>

          {/* Systems Ltd Style subtle connecting dot accent */}
          <circle cx="171" cy="7" r="1.5" fill="#00E5FF" />
        </g>
      </svg>
    </div>
  );
}
