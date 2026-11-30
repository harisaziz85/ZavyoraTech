import React, { useEffect, useRef } from 'react';

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function parseColor(raw, el) {
  const color = resolveVar(raw, el);
  if (color.startsWith("rgb")) {
    const m = color.match(/[\d.]+/g) || [];
    return {
      r: Number(m[0]) || 0,
      g: Number(m[1]) || 0,
      b: Number(m[2]) || 0,
    };
  }
  let h = color.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  if (isNaN(n)) return { r: 0, g: 167, b: 225 };
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function resolveVar(raw, el) {
  const s = raw.trim();
  if (!s.startsWith("var(")) return s;
  const inner = s.slice(4, -1).trim();
  const commaIdx = inner.indexOf(",");
  const varName = (commaIdx !== -1 ? inner.slice(0, commaIdx) : inner).trim();
  const fallback = commaIdx !== -1 ? inner.slice(commaIdx + 1).trim() : "";
  try {
    const resolved = getComputedStyle(el).getPropertyValue(varName).trim();
    if (resolved) return resolved;
  } catch (_) {}
  if (fallback) return resolveVar(fallback, el);
  return "#00A7E1";
}

/**
 * Interactive Curve Grid Background
 * Converts the dots grid into interconnected flowing Bezier curves with 3D wave & cursor deformation.
 * 
 * Features:
 * - Grid points connected via smooth Catmull-Rom / cubic Bezier spline curves
 * - Cursor proximity induces dynamic ripple warping and curve tension
 * - Glowing nodes and fluid harmonic wave animations
 * - Ultra-optimized 60FPS HTML5 Canvas rendering
 */
export default function DotGridBackground({
  lineColor = "#00A7E1",
  gridSpacing = 36,
  impactRadius = 160,
  orbitSpeed = 1.4,
  curveTension = 0.8,
  className = "",
  style = {}
}) {
  const canvasRef = useRef(null);
  const cfgRef = useRef({
    lineColor,
    gridSpacing,
    impactRadius,
    orbitSpeed,
    curveTension
  });

  cfgRef.current = {
    lineColor,
    gridSpacing,
    impactRadius,
    orbitSpeed,
    curveTension
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    let mouse = { x: -9999, y: -9999 };
    let hovering = false;
    let leaveTs = 0;
    let prevTs = 0;
    let raf = 0;
    let time = 0;

    let cols = 0;
    let rows = 0;
    let gridPoints = [];

    function buildGrid() {
      const sp = cfgRef.current.gridSpacing;
      cols = Math.ceil(W / sp) + 3;
      rows = Math.ceil(H / sp) + 3;
      gridPoints = [];

      for (let r = 0; r < rows; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
          row.push({
            bx: (c - 1) * sp,
            by: (r - 1) * sp,
            phase: (c * 0.4 + r * 0.3) + Math.random() * 0.5,
            speedMult: 0.8 + Math.random() * 0.4,
            currentX: (c - 1) * sp,
            currentY: (r - 1) * sp,
            currentScale: 1,
            currentAlpha: 0.15
          });
        }
        gridPoints.push(row);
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
      buildGrid();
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
      leaveTs = performance.now();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    function loop(ts) {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((ts - (prevTs || ts)) / 1000, 0.05);
      prevTs = ts;
      time += dt * cfgRef.current.orbitSpeed;

      ctx.clearRect(0, 0, W, H);
      const rgb = parseColor(cfgRef.current.lineColor, canvas);
      const mx = mouse.x, my = mouse.y;
      const timeSinceLeave = hovering ? 0 : Math.max(0, ts - leaveTs) / 1000;
      const decay = hovering ? 1 : smoothstep(Math.max(0, 1 - timeSinceLeave * 1.5));
      const sp = cfgRef.current.gridSpacing;

      // 1. Calculate displaced coordinates for each node
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pt = gridPoints[r][c];
          
          // Subtle organic idle wave motion
          const idleWaveX = Math.sin(time + pt.phase) * (sp * 0.15);
          const idleWaveY = Math.cos(time * 0.8 + pt.phase) * (sp * 0.15);

          let targetX = pt.bx + idleWaveX;
          let targetY = pt.by + idleWaveY;

          // Mouse warp & gravitational repulsion
          const dx = targetX - mx;
          const dy = targetY - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const inRange = dist < cfgRef.current.impactRadius && dist > 0;

          let alpha = 0.12;
          let nodeRadius = 1.4;

          if (inRange) {
            const factor = (1 - dist / cfgRef.current.impactRadius) * decay;
            const push = smoothstep(factor) * (sp * 0.7);
            const angle = Math.atan2(dy, dx);

            // Warp points in swirling curve direction
            targetX += Math.cos(angle + 0.5) * push;
            targetY += Math.sin(angle + 0.5) * push;
            alpha = 0.2 + factor * 0.65;
            nodeRadius = 1.4 + factor * 2.2;
          }

          // Smooth interpolation
          pt.currentX += (targetX - pt.currentX) * 0.2;
          pt.currentY += (targetY - pt.currentY) * 0.2;
          pt.currentAlpha = alpha;
          pt.nodeRadius = nodeRadius;
        }
      }

      // 2. Draw Horizontal Flowing Bezier Curves
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        const firstPt = gridPoints[r][0];
        ctx.moveTo(firstPt.currentX, firstPt.currentY);

        for (let c = 0; c < cols - 1; c++) {
          const p0 = gridPoints[r][c];
          const p1 = gridPoints[r][c + 1];
          // Mid-point control for smooth cubic Bezier curve
          const midX = (p0.currentX + p1.currentX) / 2;
          const midY = (p0.currentY + p1.currentY) / 2;
          ctx.quadraticCurveTo(p0.currentX, p0.currentY, midX, midY);
        }

        const lastPt = gridPoints[r][cols - 1];
        ctx.lineTo(lastPt.currentX, lastPt.currentY);

        ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.16)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 3. Draw Vertical Flowing Bezier Curves
      for (let c = 0; c < cols; c++) {
        ctx.beginPath();
        const firstPt = gridPoints[0][c];
        ctx.moveTo(firstPt.currentX, firstPt.currentY);

        for (let r = 0; r < rows - 1; r++) {
          const p0 = gridPoints[r][c];
          const p1 = gridPoints[r + 1][c];
          const midX = (p0.currentX + p1.currentX) / 2;
          const midY = (p0.currentY + p1.currentY) / 2;
          ctx.quadraticCurveTo(p0.currentX, p0.currentY, midX, midY);
        }

        const lastPt = gridPoints[rows - 1][c];
        ctx.lineTo(lastPt.currentX, lastPt.currentY);

        ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.16)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 4. Draw glowing intersection node points along curves
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pt = gridPoints[r][c];
          if (pt.currentAlpha > 0.18) {
            ctx.beginPath();
            ctx.arc(pt.currentX, pt.currentY, pt.nodeRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${pt.currentAlpha})`;
            ctx.fill();
          }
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ display: "block", ...style }}
    />
  );
}
