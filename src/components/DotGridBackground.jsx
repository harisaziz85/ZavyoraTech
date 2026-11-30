import React, { useEffect, useRef } from 'react';

/**
 * Interactive Seamless 3D Cubes Wall (Tessellated Grid)
 * 
 * Features requested:
 * 1. Seamless / Touching Grid: Cubes are directly adjacent to each other (no gaps / fasila).
 * 2. Invisible by Default: Hidden (alpha = 0) initially so the screen stays clean.
 * 3. Mouse Reveal & 3D Extrusion: When the mouse hovers over an area, the 3D cubes light up and extrude with isometric lighting and glowing edges in Zavyora cyan (#00A7E1 / #00E5FF).
 * 4. Smooth Fade-out: Cubes smoothly dissolve back into invisibility when the mouse leaves.
 */
export default function DotGridBackground({
  cubeSize = 44, // Cube width/height to form a tight seamless grid
  impactRadius = 220, // Reveal radius around mouse cursor
  className = "",
  style = {}
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    let mouse = { x: -9999, y: -9999 };
    let hovering = false;
    let raf = 0;

    let cubes = [];

    function buildCubes() {
      cubes = [];
      const s = cubeSize;
      const cols = Math.ceil(W / s) + 2;
      const rows = Math.ceil(H / s) + 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cubes.push({
            c,
            r,
            x: c * s,
            y: r * s,
            currentAlpha: 0,
            currentElevation: 0,
          });
        }
      }
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      if (W === 0 || H === 0) return;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildCubes();
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      hovering = true;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      hovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    function loop() {
      raf = requestAnimationFrame(loop);

      ctx.clearRect(0, 0, W, H);
      const mx = mouse.x, my = mouse.y;
      const s = cubeSize;

      for (let i = 0; i < cubes.length; i++) {
        const cube = cubes[i];
        const centerX = cube.x + s / 2;
        const centerY = cube.y + s / 2;

        const dx = centerX - mx;
        const dy = centerY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetAlpha = 0;
        let targetElevation = 0;

        // Reveal only when mouse is within impact radius
        if (hovering && dist < impactRadius && dist >= 0) {
          const factor = Math.cos((dist / impactRadius) * (Math.PI / 2)); // Smooth cosine curve
          targetAlpha = Math.pow(factor, 1.4); // 0 -> 1 brightness
          targetElevation = factor * (s * 0.42); // 3D bevel / extrusion depth
        }

        // Smooth spring-like lerp transition
        cube.currentAlpha += (targetAlpha - cube.currentAlpha) * 0.16;
        cube.currentElevation += (targetElevation - cube.currentElevation) * 0.16;

        // Skip drawing if completely invisible
        if (cube.currentAlpha < 0.008) continue;

        const alpha = cube.currentAlpha;
        const elev = cube.currentElevation;
        const x = cube.x;
        const y = cube.y;

        // 3D Isometric extrusion coordinates
        // Base corners: (x, y), (x+s, y), (x+s, y+s), (x, y+s)
        // Raised top-front face: offset by -elev in Y and slightly towards cursor
        const angle = Math.atan2(dy, dx);
        const offsetX = Math.cos(angle) * (elev * 0.4);
        const offsetY = -elev;

        const topX0 = x + offsetX;
        const topY0 = y + offsetY;
        const topX1 = x + s + offsetX;
        const topY1 = y + offsetY;
        const topX2 = x + s + offsetX;
        const topY2 = y + s + offsetY;
        const topX3 = x + offsetX;
        const topY3 = y + s + offsetY;

        // 1. Draw 3D Side Walls (Extrusions connecting base to top)
        if (elev > 0.5) {
          // Bottom extruded wall
          ctx.beginPath();
          ctx.moveTo(x, y + s);
          ctx.lineTo(x + s, y + s);
          ctx.lineTo(topX2, topY2);
          ctx.lineTo(topX3, topY3);
          ctx.closePath();
          ctx.fillStyle = `rgba(0, 140, 200, ${alpha * 0.45})`;
          ctx.fill();

          // Right extruded wall
          ctx.beginPath();
          ctx.moveTo(x + s, y);
          ctx.lineTo(x + s, y + s);
          ctx.lineTo(topX2, topY2);
          ctx.lineTo(topX1, topY1);
          ctx.closePath();
          ctx.fillStyle = `rgba(0, 110, 170, ${alpha * 0.55})`;
          ctx.fill();
        }

        // 2. Draw Top Elevated 3D Cube Face
        ctx.beginPath();
        ctx.moveTo(topX0, topY0);
        ctx.lineTo(topX1, topY1);
        ctx.lineTo(topX2, topY2);
        ctx.lineTo(topX3, topY3);
        ctx.closePath();
        // High-tech cybernetic gradient fill on top face
        ctx.fillStyle = `rgba(0, 229, 255, ${alpha * 0.18})`;
        ctx.fill();

        // 3. Glowing Cyber Wireframe Edges
        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha * 0.85})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Base outline for seamless grid connection
        ctx.strokeStyle = `rgba(0, 167, 225, ${alpha * 0.25})`;
        ctx.strokeRect(x, y, s, s);

        // Center 3D specular highlight dot
        if (alpha > 0.4) {
          ctx.beginPath();
          ctx.arc(x + s / 2 + offsetX, y + s / 2 + offsetY, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
          ctx.fill();
        }
      }
    }

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cubeSize, impactRadius]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ display: "block", ...style }}
    />
  );
}
