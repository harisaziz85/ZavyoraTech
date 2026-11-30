import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, ExternalLink, ZoomIn, ZoomOut, RotateCcw, Crosshair } from 'lucide-react';

/**
 * Tactical Map Component (Framer MapEmbedByZ style)
 * Focused and zoomed directly on Sargodha, Punjab, Pakistan:
 * - Specific focus on Rehman Plaza, University Road, Sargodha
 * - Interactive Zoom In / Zoom Out / Reset controls
 * - Glowing radar pulse ping and HUD telemetry
 * - Interactive hover card showing Rehman Plaza, University Road, Sargodha
 * - Single tactical cybernetic vector design (no distracting tab toggle)
 */

// Sargodha Coordinates
const SARGODHA_COORDS = {
  lat: 32.0836,
  lng: 72.6711,
  name: "Rehman Plaza",
  location: "Rehman Plaza, University Road, Sargodha",
  details: "Principal Engineering & Architecture HQ"
};

const D2R = Math.PI / 180;
const MLAT = 85.05113;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function merc(lng, lat, s, ox, oy) {
  const p = clamp(lat, -MLAT, MLAT) * D2R;
  return [
    s * lng * D2R + ox,
    -s * Math.log(Math.tan(Math.PI / 4 + p / 2)) + oy
  ];
}

function decArcs(t) {
  const tf = t.transform;
  if (!tf) return t.arcs;
  const sx = tf.scale[0], sy = tf.scale[1], dx = tf.translate[0], dy = tf.translate[1];
  return t.arcs.map(a => {
    let x = 0, y = 0;
    return a.map(p => {
      x += p[0];
      y += p[1];
      return [x * sx + dx, y * sy + dy];
    });
  });
}

function resolveRing(idx, arcs) {
  const out = [];
  for (const i of idx) {
    const a = i >= 0 ? arcs[i] : arcs[~i].slice().reverse();
    for (let j = out.length > 0 ? 1 : 0; j < a.length; j++) out.push(a[j]);
  }
  return out;
}

function extractFeatures(t) {
  const arcs = decArcs(t);
  const gs = t.objects?.countries?.geometries;
  if (!gs) return [];
  return gs.map(g => {
    let c = null;
    if (g.type === "Polygon") c = g.arcs.map(r => resolveRing(r, arcs));
    else if (g.type === "MultiPolygon") c = g.arcs.map(p => p.map(r => resolveRing(r, arcs)));
    return { id: String(g.id ?? ""), type: g.type, coords: c };
  });
}

function ringToPath(ring, s, ox, oy, W) {
  if (ring.length < 3) return "";
  const pts = ring.map(c => merc(c[0], c[1], s, ox, oy));
  const thr = W / 2;
  const segs = [];
  let cur = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (Math.abs(pts[i][0] - pts[i - 1][0]) > thr) {
      if (cur.length >= 2) segs.push(cur);
      cur = [pts[i]];
    } else cur.push(pts[i]);
  }
  if (cur.length >= 2) segs.push(cur);
  if (segs.length === 0) return "";
  if (segs.length === 1 && segs[0].length === pts.length) {
    return segs[0].map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("") + "Z";
  }
  return segs.map(seg => seg.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("")).join("");
}

function buildPath(type, coords, s, ox, oy, W) {
  if (!coords) return "";
  if (type === "Polygon") return coords.map(r => ringToPath(r, s, ox, oy, W)).join("");
  if (type === "MultiPolygon") return coords.map(p => p.map(r => ringToPath(r, s, ox, oy, W)).join("")).join("");
  return "";
}

function buildGraticule(s, ox, oy, w, h) {
  const parts = [];
  for (let lat = 20; lat <= 45; lat += 5) {
    const segs = [];
    for (let lng = 55; lng <= 90; lng += 1) {
      const [x, y] = merc(lng, lat, s, ox, oy);
      if (x >= -50 && x <= w + 50 && y >= -50 && y <= h + 50) {
        segs.push((segs.length === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1));
      }
    }
    if (segs.length > 1) parts.push(segs.join(""));
  }
  for (let lng = 60; lng <= 85; lng += 5) {
    const segs = [];
    for (let lat = 20; lat <= 45; lat += 1) {
      const [x, y] = merc(lng, lat, s, ox, oy);
      if (x >= -50 && x <= w + 50 && y >= -50 && y <= h + 50) {
        segs.push((segs.length === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1));
      }
    }
    if (segs.length > 1) parts.push(segs.join(""));
  }
  return parts.join(" ");
}

const DATA_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function MilitaryMapEmbed() {
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ w: 900, h: 480 });
  const [feats, setFeats] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(4.2); // Default zoomed directly on Sargodha / Pakistan region

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(e => {
      const r = e[0]?.contentRect;
      if (r && r.width > 0 && r.height > 0) {
        setDims({ w: r.width, h: r.height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let dead = false;
    fetch(DATA_URL)
      .then(r => r.json())
      .then(t => {
        if (!dead) setFeats(extractFeatures(t));
      })
      .catch(() => {});
    return () => { dead = true; };
  }, []);

  const { w: W, h: H } = dims;

  // Calculate projection centered precisely on Sargodha
  const [S, OX, OY] = useMemo(() => {
    const baseS = (W / (2 * Math.PI)) * zoomLevel;
    // Sargodha center
    const targetLng = SARGODHA_COORDS.lng * D2R;
    const targetLat = clamp(SARGODHA_COORDS.lat, -MLAT, MLAT) * D2R;
    const targetY = -baseS * Math.log(Math.tan(Math.PI / 4 + targetLat / 2));
    
    const ox = W / 2 - baseS * targetLng;
    const oy = H / 2 - targetY;
    return [baseS, ox, oy];
  }, [W, H, zoomLevel]);

  const cList = useMemo(() => {
    if (!feats) return [];
    const out = [];
    for (const f of feats) {
      const isPak = String(f.id).padStart(3, "0") === "586";
      const d = buildPath(f.type, f.coords, S, OX, OY, W);
      if (!d) continue;
      out.push({ id: f.id, isPak, pathD: d });
    }
    return out;
  }, [feats, S, OX, OY, W]);

  const grat = useMemo(() => buildGraticule(S, OX, OY, W, H), [S, OX, OY, W, H]);

  // Sargodha pin pixel coordinates
  const [pinX, pinY] = useMemo(() => {
    return merc(SARGODHA_COORDS.lng, SARGODHA_COORDS.lat, S, OX, OY);
  }, [S, OX, OY]);

  return (
    <div className="w-full rounded-[32px] glassy-card border border-slate-800/90 overflow-hidden shadow-2xl relative flex flex-col">
      {/* Top HUD Control Bar */}
      <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4 z-20">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-80"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#00A7E1]"></span>
          </span>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white font-mono tracking-wider flex items-center gap-2">
              <span>TACTICAL HQ LOCATION MATRIX</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF]">
                ZOOM: {zoomLevel.toFixed(1)}x
              </span>
            </h4>
            <p className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
              <Crosshair className="w-3 h-3 text-[#00E5FF]" />
              <span>Target: Rehman Plaza, University Road, Sargodha</span>
            </p>
          </div>
        </div>

        {/* Tactical Zoom & Reset Controls */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
          <button
            type="button"
            title="Zoom In"
            onClick={() => setZoomLevel(prev => Math.min(prev + 1.2, 9.0))}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4 text-[#00E5FF]" />
          </button>
          <button
            type="button"
            title="Zoom Out"
            onClick={() => setZoomLevel(prev => Math.max(prev - 1.2, 2.0))}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4 text-slate-400" />
          </button>
          <div className="w-[1px] h-4 bg-slate-800 mx-0.5" />
          <button
            type="button"
            title="Reset Zoom"
            onClick={() => setZoomLevel(4.2)}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Map Area */}
      <div 
        ref={containerRef}
        className="w-full h-[400px] sm:h-[480px] relative bg-[#070b14] overflow-hidden select-none"
      >
        {/* SVG Tactical Vector Map */}
        <svg
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-full block"
          style={{ background: 'radial-gradient(ellipse at center, #0a1122 0%, #050811 100%)' }}
        >
          <defs>
            <radialGradient id="hqRadial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.35" />
              <stop offset="40%" stopColor="#00A7E1" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00A7E1" stopOpacity="0" />
            </radialGradient>
            <filter id="hqGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Graticule Grid */}
          {grat && (
            <path
              d={grat}
              fill="none"
              stroke="#00A7E1"
              strokeWidth="0.6"
              strokeOpacity="0.15"
              strokeDasharray="4 4"
            />
          )}

          {/* Landmass Paths */}
          {cList.map(c => {
            return (
              <path
                key={c.id}
                d={c.pathD}
                fill={c.isPak ? "rgba(0, 167, 225, 0.18)" : "#0f1624"}
                stroke={c.isPak ? "#00E5FF" : "#1e293b"}
                strokeWidth={c.isPak ? "1.8" : "0.75"}
                vectorEffect="non-scaling-stroke"
                className="transition-colors duration-300"
              />
            );
          })}

          {/* Concentric Radar Rings Centered on Sargodha */}
          <g transform={`translate(${pinX.toFixed(1)}, ${pinY.toFixed(1)})`}>
            {/* Ambient Pulse Field */}
            <circle r="120" fill="url(#hqRadial)" />
            <circle r="90" fill="none" stroke="#00E5FF" strokeWidth="0.75" strokeOpacity="0.2" strokeDasharray="3 5" />
            <circle r="55" fill="none" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.35" />
            
            {/* Animated Scanning Radar Sweep */}
            <line x1="-30" y1="0" x2="30" y2="0" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.6" />
            <line x1="0" y1="-30" x2="0" y2="30" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.6" />

            {/* Target Reticle */}
            <circle r="28" fill="none" stroke="#00A7E1" strokeWidth="1" strokeOpacity="0.4" />
            <circle r="16" fill="#00E5FF" opacity="0.2" className="animate-ping" />
            <circle r="8" fill="#00E5FF" opacity="0.4" />
            <circle r="4.5" fill="#ffffff" filter="url(#hqGlow)" />
          </g>
        </svg>

        {/* Prominent Sargodha HQ Point Trigger & Interactive Indicator */}
        <div
          style={{
            position: 'absolute',
            left: `${pinX}px`,
            top: `${pinY}px`,
            transform: 'translate(-50%, -50%)',
          }}
          className="cursor-pointer z-30 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsHovered(prev => !prev)}
        >
          {/* Invisible larger hit target */}
          <div className="w-16 h-16 rounded-full -translate-x-1/2 -translate-y-1/2 absolute" />

          {/* Interactive Floating Pulse Badge */}
          <div className="relative -top-11 -left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-slate-950/90 border border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.4)] flex items-center gap-2 group-hover:scale-105 group-hover:border-[#00E5FF] transition-all">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
            <span className="text-xs font-mono font-bold text-white tracking-wider">
              SARGODHA HQ
            </span>
            <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" />
          </div>

          {/* Detailed Floating Hover Card for Rehman Plaza, University Road, Sargodha */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 10, 
              scale: isHovered ? 1 : 0.95,
              pointerEvents: isHovered ? 'auto' : 'none'
            }}
            transition={{ duration: 0.2 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 w-72 sm:w-80 p-4 rounded-2xl bg-slate-950/95 border border-[#00E5FF]/70 backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.85)] z-40 text-left"
          >
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#00E5FF] flex items-center gap-1.5">
                <Navigation className="w-3 h-3 text-[#00E5FF]" />
                VERIFIED HEADQUARTERS
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                ACTIVE
              </span>
            </div>

            <h5 className="text-sm font-bold text-white font-mono mb-1">
              {SARGODHA_COORDS.name}
            </h5>
            
            <p className="text-xs text-slate-200 font-light leading-relaxed mb-3 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-[#00A7E1] shrink-0 mt-0.5" />
              <span>{SARGODHA_COORDS.location}</span>
            </p>

            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 font-mono mb-3">
              <span className="text-[#00E5FF] block mb-0.5">Global Grid:</span>
              32.0836° N, 72.6711° E (Punjab, Pakistan)
            </div>

            <a
              href="https://maps.google.com/?q=Rehmat+Plaza+University+Road+Sargodha"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-lg bg-[#00A7E1]/20 hover:bg-[#00A7E1]/30 border border-[#00A7E1]/60 text-xs text-[#00E5FF] font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Navigate in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>
        </div>

        {/* Ambient Corner Tactical HUD Markers */}
        <div className="absolute top-4 left-6 pointer-events-none z-10 hidden sm:flex flex-col gap-1 text-[10px] font-mono text-slate-400">
          <span className="text-[#00E5FF]">SECTOR: ASIA-SOUTH / PAK</span>
          <span>LAT: 32.0836° N</span>
          <span>LNG: 72.6711° E</span>
        </div>

        <div className="absolute bottom-4 right-6 pointer-events-none z-10 hidden sm:flex items-center gap-2 text-[10px] font-mono text-slate-500">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>GRID LOCK: REHMAN PLAZA SARGODHA</span>
        </div>
      </div>

      {/* Footer Info Banner */}
      <div className="px-6 py-3.5 bg-slate-950/90 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <Navigation className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>Coordinates: 32.0836° N, 72.6711° E • Rehman Plaza, University Road, Sargodha</span>
        </div>

        <a
          href="https://maps.google.com/?q=Rehmat+Plaza+University+Road+Sargodha"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#00A7E1] hover:text-[#00E5FF] transition-colors"
        >
          <span>Open Direct Direction</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
