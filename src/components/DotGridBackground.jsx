import React, { useEffect, useRef } from 'react';

/**
 * Interactive 3D Cubes Matrix Background for Hero Section
 * 
 * Features:
 * - Full 3D isometric perspective projection
 * - 3D cube mesh with isometric edges, faces, and vertex transformation (X, Y, Z rotation)
 * - Interactive cursor magnetic displacement: cubes tilt, rotate, and elevate toward cursor
 * - Glowing cybernetic wireframe edges in Zavyora electric cyan (#00A7E1 & #00E5FF)
 * - Ambient floating wave oscillation along 3D space
 * - High-speed 60FPS HTML5 Canvas rendering
 */
export default function DotGridBackground({
  cubeColor = "#00A7E1",
  gridSpacing = 55,
  impactRadius = 180,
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
    let time = 0;

    let cubes = [];

    // Cube standard vertices definition (normalized around origin [0,0,0])
    const baseVertices = [
      [-1, -1, -1],
      [ 1, -1, -1],
      [ 1,  1, -1],
      [-1,  1, -1],
      [-1, -1,  1],
      [ 1, -1,  1],
      [ 1,  1,  1],
      [-1,  1,  1],
    ];

    // 12 edges connecting standard 8 cube vertices
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0], // back face
      [4, 5], [5, 6], [6, 7], [7, 4], // front face
      [0, 4], [1, 5], [2, 6], [3, 7]  // connecting ribs
    ];

    function buildCubes() {
      cubes = [];
      const sp = gridSpacing;
      const cols = Math.ceil(W / sp) + 2;
      const rows = Math.ceil(H / sp) + 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cubes.push({
            originX: (c - 0.5) * sp,
            originY: (r - 0.5) * sp,
            size: 10 + Math.random() * 3, // cube half-size
            rotX: 0.4 + Math.random() * 0.2,
            rotY: 0.5 + Math.random() * 0.2,
            rotZ: Math.random() * 0.2,
            targetRotX: 0.4,
            targetRotY: 0.5,
            targetElevate: 0,
            currentElevate: 0,
            phase: (c * 0.3 + r * 0.2),
            speedMult: 0.6 + Math.random() * 0.5,
            colorHue: Math.random() > 0.7 ? '#00E5FF' : '#00A7E1'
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

    // 3D rotation matrix projection helper
    function project3D(v, cx, cy, cz, rotX, rotY, rotZ, size, fov = 400) {
      // 1. Rotate around X
      let y1 = v[1] * Math.cos(rotX) - v[2] * Math.sin(rotX);
      let z1 = v[1] * Math.sin(rotX) + v[2] * Math.cos(rotX);

      // 2. Rotate around Y
      let x2 = v[0] * Math.cos(rotY) + z1 * Math.sin(rotY);
      let z2 = -v[0] * Math.sin(rotY) + z1 * Math.cos(rotY);

      // 3. Rotate around Z
      let x3 = x2 * Math.cos(rotZ) - y1 * Math.sin(rotZ);
      let y3 = x2 * Math.sin(rotZ) + y1 * Math.cos(rotZ);

      // Apply size scaling
      const worldX = x3 * size + cx;
      const worldY = y3 * size + cy;
      const worldZ = z2 * size + cz;

      // Perspective projection
      const distance = fov;
      const scale = distance / (distance + worldZ);

      return {
        px: worldX,
        py: worldY,
        pz: worldZ,
        scale: scale
      };
    }

    function loop(ts) {
      raf = requestAnimationFrame(loop);
      time += 0.018;

      ctx.clearRect(0, 0, W, H);
      const mx = mouse.x, my = mouse.y;

      for (let i = 0; i < cubes.length; i++) {
        const cube = cubes[i];

        // Distance from cursor
        const dx = cube.originX - mx;
        const dy = cube.originY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const inRange = dist < impactRadius && dist > 0;

        let targetElevate = 0;
        let targetRotX = 0.45 + Math.sin(time + cube.phase) * 0.15;
        let targetRotY = 0.55 + Math.cos(time * 0.8 + cube.phase) * 0.15;
        let targetRotZ = Math.sin(time * 0.5 + cube.phase) * 0.08;
        let edgeAlpha = 0.18;
        let faceAlpha = 0.03;

        if (inRange) {
          const factor = 1 - dist / impactRadius;
          const angle = Math.atan2(dy, dx);
          
          // 3D Tilt towards cursor & levitate up in Z-space
          targetElevate = factor * -35; // floats up towards camera
          targetRotX += Math.sin(angle) * factor * 1.5;
          targetRotY += Math.cos(angle) * factor * 1.5;
          targetRotZ += factor * 0.8;
          edgeAlpha = 0.25 + factor * 0.75;
          faceAlpha = 0.04 + factor * 0.22;
        }

        // Smooth physics dampening
        cube.currentElevate += (targetElevate - cube.currentElevate) * 0.15;
        cube.rotX += (targetRotX - cube.rotX) * 0.15;
        cube.rotY += (targetRotY - cube.rotY) * 0.15;
        cube.rotZ += (targetRotZ - cube.rotZ) * 0.15;

        // Project all 8 vertices of this cube into 2D screen space
        const projected = [];
        for (let j = 0; j < baseVertices.length; j++) {
          const p = project3D(
            baseVertices[j],
            cube.originX,
            cube.originY,
            cube.currentElevate,
            cube.rotX,
            cube.rotY,
            cube.rotZ,
            cube.size
          );
          projected.push(p);
        }

        // Draw Translucent 3D Faces (Front, Top, Right for isometric depth)
        const faces = [
          [4, 5, 6, 7], // front
          [0, 1, 5, 4], // top
          [1, 2, 6, 5]  // right
        ];

        for (let f = 0; f < faces.length; f++) {
          const [v0, v1, v2, v3] = faces[f];
          ctx.beginPath();
          ctx.moveTo(projected[v0].px, projected[v0].py);
          ctx.lineTo(projected[v1].px, projected[v1].py);
          ctx.lineTo(projected[v2].px, projected[v2].py);
          ctx.lineTo(projected[v3].px, projected[v3].py);
          ctx.closePath();
          ctx.fillStyle = f === 1 
            ? `rgba(0, 229, 255, ${faceAlpha * 1.4})` // brighter cyan top face
            : `rgba(0, 167, 225, ${faceAlpha})`;
          ctx.fill();
        }

        // Draw Glowing 3D Wireframe Edges
        ctx.strokeStyle = `rgba(0, 167, 225, ${edgeAlpha})`;
        ctx.lineWidth = inRange ? 1.4 : 0.9;
        ctx.beginPath();

        for (let e = 0; e < edges.length; e++) {
          const [startIdx, endIdx] = edges[e];
          const p1 = projected[startIdx];
          const p2 = projected[endIdx];
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
        }
        ctx.stroke();

        // High-tech Vertex Accent Glow
        if (inRange) {
          ctx.fillStyle = `rgba(0, 229, 255, ${edgeAlpha * 1.2})`;
          for (let v = 0; v < projected.length; v++) {
            ctx.beginPath();
            ctx.arc(projected[v].px, projected[v].py, 1.2, 0, Math.PI * 2);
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
  }, [gridSpacing, impactRadius]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ display: "block", ...style }}
    />
  );
}
