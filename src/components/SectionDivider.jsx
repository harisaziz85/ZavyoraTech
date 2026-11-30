import React from 'react';

/**
 * SectionDivider - Modern Luminous Gradient Transition between sections
 * 
 * Replaces sharp lines with a subtle, futuristic energy beam / luminous gradient glow
 * that smoothly signals the start of the next section without harsh borders.
 */
export default function SectionDivider({ accent = "#00A7E1", glowSpread = "w-full" }) {
  return (
    <div className={`relative ${glowSpread} h-[2px] flex items-center justify-center my-0 pointer-events-none select-none overflow-visible`}>
      {/* Outer ambient blur light */}
      <div 
        className="absolute w-[600px] h-[30px] rounded-full blur-[24px] opacity-40 -translate-y-1/2"
        style={{
          background: `radial-gradient(ellipse at center, ${accent} 0%, rgba(0, 229, 255, 0.3) 40%, transparent 75%)`
        }}
      />
      
      {/* Smooth tapering gradient beam (fades to transparent on both ends, no sharp lines) */}
      <div 
        className="w-full h-[1px] opacity-50"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.05) 15%, ${accent} 50%, rgba(0, 229, 255, 0.6) 55%, rgba(255, 255, 255, 0.05) 85%, transparent 100%)`
        }}
      />

      {/* Center pinpoint luminous jewel */}
      <div className="absolute w-12 h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent shadow-[0_0_12px_#00E5FF]" />
    </div>
  );
}
