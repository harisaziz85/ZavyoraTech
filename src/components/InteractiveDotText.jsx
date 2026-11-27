import React, { useRef, useEffect } from 'react';

/**
 * Interactive Dot Particle Text Banner
 * Renders bold, impactful text out of interactive cyan dots with physics repulsion & springs.
 */
export default function InteractiveDotText({
  text = 'ABOUT US',
  maxFontSize = 85,
  minFontSize = 32,
  fontRatio = 9,
  safeMarginRatio = 0.94,
  className = '',
  dotColor = '#00A7E1',
  activeDotColor = '#00E5FF'
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let mouse = { x: -9999, y: -9999, radius: 120 };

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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parentWidth = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      const width = Math.max(parentWidth, 320);

      // Offscreen canvas for sampling
      const offscreen = document.createElement('canvas');
      const oCtx = offscreen.getContext('2d');

      const maxAvailableWidth = width * safeMarginRatio;

      // Generous high-impact font sizing
      let testFontSize = Math.min(Math.max(width / fontRatio, minFontSize), maxFontSize);
      oCtx.font = `bold ${testFontSize}px Varino, sans-serif`;
      let textWidth = oCtx.measureText(text).width;

      if (textWidth > maxAvailableWidth) {
        testFontSize = Math.floor(testFontSize * (maxAvailableWidth / textWidth));
      }

      const fontSize = Math.max(testFontSize, 22);
      // Roomy height for full bold glyphs
      const height = Math.max(Math.round(fontSize * 2.0), 110);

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
      oCtx.font = `bold ${fontSize}px Varino, sans-serif`;
      oCtx.fillText(text, width / 2, height / 2);

      const imgData = oCtx.getImageData(0, 0, width, height);
      const data = imgData.data;
      particles = [];

      // Dot density & sizing
      const gap = width < 640 ? 5 : 6;
      const dotRadius = width < 640 ? 2.0 : 2.7;

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4;
          const alpha = data[index + 3];

          if (alpha > 120) {
            particles.push({
              originX: x,
              originY: y,
              x: x + (Math.random() - 0.5) * 50,
              y: y + (Math.random() - 0.5) * 50,
              vx: 0,
              vy: 0,
              radius: dotRadius,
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

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 9.5;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force + Math.sin(angle) * 1.6;
          p.vy -= Math.sin(angle) * force - Math.cos(angle) * 1.6;
        }

        const returnForceX = (p.originX - p.x) * p.springFactor;
        const returnForceY = (p.originY - p.y) * p.springFactor;

        p.vx += returnForceX;
        p.vy += returnForceY;

        p.vx *= p.friction;
        p.vy *= p.friction;

        p.x += p.vx;
        p.y += p.vy;

        const velocity = Math.abs(p.vx) + Math.abs(p.vy);
        const isDisturbed = velocity > 0.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isDisturbed ? p.radius * 1.35 : p.radius, 0, Math.PI * 2);

        if (isDisturbed) {
          ctx.fillStyle = activeDotColor;
          ctx.shadowColor = dotColor;
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = 'rgba(0, 195, 255, 0.9)';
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
  }, [text, maxFontSize, minFontSize, fontRatio, safeMarginRatio, dotColor, activeDotColor]);

  return (
    <div className={`relative w-full flex items-center justify-center cursor-crosshair overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block select-none pointer-events-auto" />
    </div>
  );
}
