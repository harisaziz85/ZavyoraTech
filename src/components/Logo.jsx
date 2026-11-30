import React from 'react';

/**
 * Systems Limited Style Clean Corporate Logo for Zavyora Tech
 * 
 * - Single continuous horizontal line: "Zavyora Tech"
 * - Compact, sleek corporate dimensions (21px font size)
 * - "Zavyora" in pure crisp white (#FFFFFF)
 * - "Tech" in official brand cyan blue (#00A7E1)
 */
export default function Logo({ className = "h-7" }) {
  return (
    <div className={`inline-flex items-center select-none cursor-pointer group ${className}`}>
      <svg
        viewBox="0 0 170 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto overflow-visible"
      >
        <g>
          {/* WORDMARK: "Zavyora" (White) + "Tech" (#00A7E1 Brand Blue) */}
          <text
            x="0"
            y="21"
            fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="-0.03em"
          >
            <tspan fill="#FFFFFF" className="group-hover:text-slate-100 transition-colors">
              Zavyora
            </tspan>
            <tspan dx="6" fill="#00A7E1" fontWeight="700">
              Tech
            </tspan>
          </text>
        </g>
      </svg>
    </div>
  );
}
