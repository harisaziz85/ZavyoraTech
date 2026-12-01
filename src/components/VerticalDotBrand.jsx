import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * VerticalDotBrand — Interactive Dot-Particle "ZAVYORA TECH" Wordmark
 * Renders "ZAVYORA TECH" vertically from BOTTOM to TOP (rotated -90deg)
 * made of animated glowing cyan dot particles with spring assembly & cursor swirl physics.
 */
export default function VerticalDotBrand({ text = 'ZAVYORA TECH' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const mouse = { x: -9999, y: -9999, radius: 90 };

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
    };

    const handleMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const handlePointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const init = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(Math.floor(rect.width), 56);
      const height = Math.max(Math.floor(rect.height), 260);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen canvas for sampling vertical (bottom-to-top) text pixels
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const oCtx = offscreen.getContext('2d');
      if (!oCtx) return;

      // Fit text length within 92% of vertical height and allow cap-height (~72% of fontSize)
      // to fill the tight column width closely with minimal left/right empty margin
      const maxTextLength = height * 0.92;
      const maxFontByWidth = Math.floor(width / 0.78);

      let fontSize = Math.min(maxFontByWidth, 118);
      oCtx.font = `900 ${fontSize}px Varino, 'Space Grotesk', sans-serif`;
      const measured = oCtx.measureText(text).width;

      if (measured > maxTextLength) {
        fontSize = Math.floor(fontSize * (maxTextLength / measured));
      }
      fontSize = Math.max(fontSize, 26);

      oCtx.save();
      oCtx.translate(width / 2, height / 2);
      // Rotate -90deg so text reads cleanly from BOTTOM to TOP
      oCtx.rotate(-Math.PI / 2);
      oCtx.fillStyle = '#FFFFFF';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      oCtx.font = `900 ${fontSize}px Varino, 'Space Grotesk', sans-serif`;
      oCtx.fillText(text, 0, 0);
      oCtx.restore();

      const imgData = oCtx.getImageData(0, 0, width, height);
      const data = imgData.data;
      particles = [];

      // Keep dots crisp and same bold size across mobile, tablet & desktop
      const gap = width < 68 ? 3 : width < 96 ? 4 : 5;
      const dotRadius = width < 68 ? 1.35 : width < 96 ? 1.75 : 2.1;

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const idx = (y * width + x) * 4;
          if (data[idx + 3] > 110) {
            particles.push({
              originX: x,
              originY: y,
              // Start slightly below so dots rise smoothly bottom-to-top into formation on open
              x: prefersReducedMotion ? x : x + (Math.random() - 0.5) * 28,
              y: prefersReducedMotion ? y : y + 40 + Math.random() * 60,
              vx: 0,
              vy: 0,
              radius: dotRadius,
              friction: 0.85,
              springFactor: 0.085,
            });
          }
        }
      }
    };

    init();

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init).catch(() => {});
    }

    const ro = new ResizeObserver(() => init());
    ro.observe(container);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('mouseleave', handlePointerLeave);
    canvas.addEventListener('touchend', handlePointerLeave);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (1 - dist / mouse.radius) * 7.5;
            const angle = Math.atan2(dy, dx);
            p.vx -= Math.cos(angle) * force + Math.sin(angle) * 1.2;
            p.vy -= Math.sin(angle) * force - Math.cos(angle) * 1.2;
          }

          p.vx += (p.originX - p.x) * p.springFactor;
          p.vy += (p.originY - p.y) * p.springFactor;
          p.vx *= p.friction;
          p.vy *= p.friction;
          p.x += p.vx;
          p.y += p.vy;
        }

        const velocity = Math.abs(p.vx) + Math.abs(p.vy);
        const isDisturbed = velocity > 0.6;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isDisturbed ? p.radius * 1.35 : p.radius, 0, Math.PI * 2);

        if (isDisturbed) {
          ctx.fillStyle = '#00E5FF';
          ctx.shadowColor = '#00A7E1';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = 'rgba(0, 195, 255, 0.88)';
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      ro.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('mouseleave', handlePointerLeave);
      canvas.removeEventListener('touchend', handlePointerLeave);
    };
  }, [text, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none"
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block cursor-crosshair" />
    </div>
  );
}
