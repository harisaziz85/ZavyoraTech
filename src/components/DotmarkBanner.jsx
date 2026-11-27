import React, { useRef, useEffect } from 'react';

/**
 * Dotmark Interactive Particle Canvas (Framer Dotmark component recreation)
 * Renders "ZAVYORA TECH" out of interactive dot particles with spring physics,
 * fluid cursor repulsion, returning force, and ambient electric cyan glow.
 */
export default function DotmarkBanner() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let mouse = { x: -9999, y: -9999, radius: 110 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
      mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const init = () => {
      // Set resolution with high DPI
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.parentElement.clientWidth;

      // Offscreen canvas for precise measurement & sampling
      const offscreen = document.createElement('canvas');
      const oCtx = offscreen.getContext('2d');

      // Max available width with 8% safe breathing margin on each side (total 84% width budget)
      const maxAvailableWidth = width * 0.84;

      // Start with a solid, prominent font size
      let testFontSize = Math.min(Math.max(width / 11, 28), 92);
      oCtx.font = `normal ${testFontSize}px Varino, sans-serif`;
      let textWidth = oCtx.measureText('ZAVYORA TECH').width;

      // If text exceeds safe width, scale down proportionally so it never overflows
      if (textWidth > maxAvailableWidth) {
        testFontSize = Math.floor(testFontSize * (maxAvailableWidth / textWidth));
      }

      const fontSize = Math.max(testFontSize, 24);
      // Compact height fitted perfectly to text + vertical margin
      const height = Math.max(Math.round(fontSize * 1.8), 120);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      offscreen.width = width;
      offscreen.height = height;

      oCtx.fillStyle = '#FFFFFF';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      oCtx.font = `normal ${fontSize}px Varino, sans-serif`;

      oCtx.fillText('ZAVYORA TECH', width / 2, height / 2);

      // Sample pixels
      const imgData = oCtx.getImageData(0, 0, width, height);
      const data = imgData.data;
      particles = [];

      // Grid gap for dots (5px to 6px depending on width)
      const gap = width < 640 ? 5 : 6;
      const dotRadius = width < 640 ? 1.8 : 2.4;

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4;
          const alpha = data[index + 3];

          if (alpha > 128) {
            particles.push({
              originX: x,
              originY: y,
              x: x + (Math.random() - 0.5) * 50,
              y: y + (Math.random() - 0.5) * 50,
              vx: 0,
              vy: 0,
              radius: dotRadius,
              baseColor: '#00A7E1',
              activeColor: '#00E5FF',
              friction: 0.88,
              springFactor: 0.05,
            });
          }
        }
      }
    };

    init();

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        init();
      }).catch(() => {});
    }

    window.addEventListener('resize', init);
    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Particle render loop with smooth fluid mechanics
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Distance from cursor
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Repulsion / swirl physics when cursor gets close
        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 9;
          const angle = Math.atan2(dy, dx);
          // Push away + slight angular swirl
          p.vx -= Math.cos(angle) * force + Math.sin(angle) * 1.5;
          p.vy -= Math.sin(angle) * force - Math.cos(angle) * 1.5;
        }

        // Spring force returning to original home position
        const returnForceX = (p.originX - p.x) * p.springFactor;
        const returnForceY = (p.originY - p.y) * p.springFactor;

        p.vx += returnForceX;
        p.vy += returnForceY;

        p.vx *= p.friction;
        p.vy *= p.friction;

        p.x += p.vx;
        p.y += p.vy;

        // Render dot with glow if disturbed
        const velocity = Math.abs(p.vx) + Math.abs(p.vy);
        const isDisturbed = velocity > 0.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isDisturbed ? p.radius * 1.3 : p.radius, 0, Math.PI * 2);

        if (isDisturbed) {
          ctx.fillStyle = '#00E5FF';
          ctx.shadowColor = '#00A7E1';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = 'rgba(0, 167, 225, 0.75)';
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
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center justify-center py-6 sm:py-10 border-t border-slate-900/90 overflow-hidden bg-[#02050e]">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[180px] bg-[#00A7E1]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Interactive Dotmark Canvas */}
      <div className="relative w-full max-w-7xl flex items-center justify-center cursor-crosshair">
        <canvas ref={canvasRef} className="block select-none pointer-events-auto" />
      </div>

    </div>
  );
}
