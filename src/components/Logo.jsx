import React from 'react';

/**
 * Official Zavyora Tech Transparent Brand Logo
 * Uses the transparent high-resolution PNG (/assets/logo.png) across
 * Navbar, Menu Overlay, Loading Screen, and Footer.
 */
export default function Logo({ className = "h-8" }) {
  return (
    <span className={`inline-flex items-center select-none cursor-pointer group ${className}`}>
      <img
        src="/assets/logo.png"
        alt="Zavyora Tech"
        width={716}
        height={111}
        decoding="async"
        className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </span>
  );
}
