import React, { useEffect, useRef } from 'react';

/**
 * MouseTrail Component (Clean recreation of Framer Mouse-trail component:
 * https://framer.com/m/Mouse-trail-q6Fq.js@VTKySs2XVK542u5K0zaJ)
 * Features:
 * - Fluid pointer interpolation & smoothing
 * - Gradient line/glow trail in Electric Cyan (#00A7E1) to Deep Indigo (#6366F1)
 * - Decay/fade-out animation loop
 * - Zero interference with user clicks (pointer-events: none)
 */
export default function MouseTrail({
  trailColor = '#00A7E1',
  trailColorEnd = '#00E5FF',
  trailLength = 24,
  lineWidth = 3.5,
  smoothing = 0.35,
  fadeDuration = 0.85,
  blendMode = 'screen'
}) {
  const canvasRef = useRef(null);
  const trailPointsRef = useRef([]);
  const rafRef = useRef(null);
  const timeRef = useRef(performance.now());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle viewport resize with Device Pixel Ratio for crisp retina rendering
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Track mouse pointer
    const handlePointerMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const points = trailPointsRef.current;
      const last = points[points.length - 1];

      // Smooth point addition
      const s = Math.max(0.001, 1 - smoothing);
      const sx = last ? last.x + (x - last.x) * s : x;
      const sy = last ? last.y + (y - last.y) * s : y;

      points.push({ x: sx, y: sy, life: 1 });

      // Cap max trail length
      if (points.length > trailLength) {
        points.splice(0, points.length - trailLength);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Parse hex colors for gradient interpolation
    const parseHex = (hex) => {
      let c = hex.replace('#', '');
      if (c.length === 3) c = c.split('').map(x => x + x).join('');
      return {
        r: parseInt(c.slice(0, 2), 16) || 0,
        g: parseInt(c.slice(2, 4), 16) || 167,
        b: parseInt(c.slice(4, 6), 16) || 225
      };
    };

    const cStart = parseHex(trailColor);
    const cEnd = parseHex(trailColorEnd);

    const getRgba = (alpha, t) => {
      const r = Math.round(cStart.r + (cEnd.r - cStart.r) * t);
      const g = Math.round(cStart.g + (cEnd.g - cStart.g) * t);
      const b = Math.round(cStart.b + (cEnd.b - cStart.b) * t);
      const a = Math.max(0, Math.min(1, alpha));
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    };

    // Animation Loop
    timeRef.current = performance.now();
    const animate = () => {
      const now = performance.now();
      let dt = (now - timeRef.current) / 1000;
      dt = Math.max(0, Math.min(dt, 0.05));
      timeRef.current = now;

      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = blendMode;

      const points = trailPointsRef.current;

      // Age points
      if (points.length > 0) {
        const decay = dt / Math.max(0.001, fadeDuration);
        for (let i = points.length - 1; i >= 0; i--) {
          points[i].life -= decay;
          if (points[i].life <= 0) {
            points.splice(i, 1);
          }
        }
      }

      // Draw fluid ribbon / line
      if (points.length >= 2) {
        for (let i = 1; i < points.length; i++) {
          const p1 = points[i - 1];
          const p2 = points[i];
          const t = i / (points.length - 1 || 1);
          const lifeFactor = points[i].life;
          const alpha = Math.pow(t, 1.4) * lifeFactor;
          const currentWidth = Math.max(1, lineWidth * (0.3 + 0.7 * alpha));

          ctx.strokeStyle = getRgba(alpha * 0.9, t);
          ctx.lineWidth = currentWidth;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          // Outer specular glow
          ctx.shadowColor = trailColor;
          ctx.shadowBlur = 12 * alpha;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      } else if (points.length === 1) {
        const pt = points[0];
        ctx.fillStyle = getRgba(pt.life * 0.9, 1);
        ctx.shadowColor = trailColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1, lineWidth / 2), 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [trailColor, trailColorEnd, trailLength, lineWidth, smoothing, fadeDuration, blendMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none select-none"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
      }}
    />
  );
}
