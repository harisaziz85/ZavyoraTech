import React from 'react';

/**
 * Systems Limited (systemsltd.com) Inspired Enterprise Logo for Zavyora Tech
 * 
 * Signature Elements from Systems Limited Logo:
 * 1. Clean, modern typography with custom angular geometry.
 * 2. Signature vibrant accent polygon/trapezoid/slash dot in electric cyan (#00A7E1 / #00E5FF)
 *    mirroring Systems Limited's iconic accent trapezoid over the letter (as seen in SystemsLogo-02.svg).
 * 3. Corporate tagline "Technologies" / "Enterprise Software House" in clean high-tracking uppercase.
 * 4. High-resolution vector paths scalable cleanly from navbar (h-9/h-11) to footer (h-12).
 */
export default function Logo({ className = "h-9" }) {
  return (
    <div className={`inline-flex items-center select-none cursor-pointer group ${className}`}>
      <svg
        viewBox="0 0 240 54"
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

          {/* Soft Cyber Glow */}
          <filter id="sysGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g>
          {/* ============================================================== */}
          {/* SIGNATURE ACCENT: Systems Limited Style Angular Trapezoid Tag   */}
          {/* Positioned directly above the wordmark                         */}
          {/* ============================================================== */}
          <polygon
            points="128,4 128,10 144,10 148,4"
            fill="url(#sysCyanGrad)"
            filter="url(#sysGlow)"
            className="group-hover:opacity-100 transition-opacity"
          />

          {/* ============================================================== */}
          {/* MAIN WORDMARK: "ZAVYORA"                                        */}
          {/* Systems Limited clean modernist font tracking & weight         */}
          {/* ============================================================== */}
          <text
            x="2"
            y="34"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
            fontWeight="800"
            fontSize="30"
            letterSpacing="-0.03em"
            className="group-hover:text-slate-100 transition-colors"
          >
            Zavyora
          </text>

          {/* ============================================================== */}
          {/* SUBTITLE: "TECHNOLOGIES" / Systems Ltd Corporate Style          */}
          {/* Clean high tracking geometric subtitle                        */}
          {/* ============================================================== */}
          <text
            x="3.5"
            y="47"
            fill="#00E5FF"
            fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
            fontWeight="600"
            fontSize="8.5"
            letterSpacing="0.32em"
          >
            TECHNOLOGIES
          </text>

          {/* Subtle connecting corporate dot */}
          <circle cx="152" cy="7" r="1.5" fill="#00E5FF" />
        </g>
      </svg>
    </div>
  );
}
