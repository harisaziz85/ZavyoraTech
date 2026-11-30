import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, ExternalLink, Globe } from 'lucide-react';

/**
 * MilitaryMap Component (Exact recreation of Framer MapEmbedByZ:
 * https://framer.com/m/MapEmbedByZ-0yY7EF.js@MS0XRBTJ1lNnnGlPMoMA)
 * 
 * Includes:
 * 1. World Geodata Natural Earth 110m TopoJSON vector decoder with Mercator projection.
 * 2. Graticules, radar scanning lines, and cybernetic tactical HUD.
 * 3. Exact Pin Marker for Zavyora Tech HQ: Rehmat Plaza, University Road, Sargodha, Pakistan.
 * 4. Interactive Google Maps street-view embed tab toggle option.
 */

// ISO numeric to Alpha-3 & Names
const CD = {
  "004":["AFG","Afghanistan"],"008":["ALB","Albania"],"012":["DZA","Algeria"],"024":["AGO","Angola"],"032":["ARG","Argentina"],
  "036":["AUS","Australia"],"040":["AUT","Austria"],"031":["AZE","Azerbaijan"],"050":["BGD","Bangladesh"],"056":["BEL","Belgium"],
  "124":["CAN","Canada"],"156":["CHN","China"],"250":["FRA","France"],"276":["DEU","Germany"],"356":["IND","India"],
  "364":["IRN","Iran"],"380":["ITA","Italy"],"392":["JPN","Japan"],"586":["PAK","Pakistan"],"643":["RUS","Russia"],
  "682":["SAU","Saudi Arabia"],"784":["ARE","UAE"],"826":["GBR","United Kingdom"],"840":["USA","United States"],
  "792":["TUR","Turkey"]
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

function getProj(w, h) {
  const s = w / (2 * Math.PI);
  const ox = w / 2;
  const yN = -s * Math.log(Math.tan(Math.PI / 4 + 72 * D2R / 2));
  const yS = -s * Math.log(Math.tan(Math.PI / 4 + -56 * D2R / 2));
  return [s, ox, h / 2 - (yN + yS) / 2];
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
  const thr = W / 3;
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
  for (let lat = -60; lat <= 60; lat += 30) {
    const segs = [];
    for (let lng = -180; lng <= 180; lng += 3) {
      const [x, y] = merc(lng, lat, s, ox, oy);
      if (x >= 0 && x <= w && y >= 0 && y <= h) segs.push((segs.length === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1));
    }
    if (segs.length > 1) parts.push(segs.join(""));
  }
  for (let lng = -180; lng <= 180; lng += 30) {
    const segs = [];
    for (let lat = -80; lat <= 80; lat += 2) {
      const [x, y] = merc(lng, lat, s, ox, oy);
      if (x >= 0 && x <= w && y >= 0 && y <= h) segs.push((segs.length === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1));
    }
    if (segs.length > 1) parts.push(segs.join(""));
  }
  return parts.join(" ");
}

const DATA_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function MilitaryMapEmbed() {
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ w: 800, h: 420 });
  const [feats, setFeats] = useState(null);
  const [hM, setHM] = useState(null);
  const [activeTab, setActiveTab] = useState('vector'); // 'vector' | 'satellite'

  // Sargodha coordinates: 32.0836° N, 72.6711° E
  const markers = [
    {
      label: "Zavyora Tech HQ",
      description: "Rehmat Plaza, University Road, Sargodha, Pakistan",
      latitude: 32.0836,
      longitude: 72.6711,
      color: "#00E5FF",
      isHQ: true
    },
    {
      label: "North America Cloud Relay",
      description: "Enterprise Client Hub",
      latitude: 37.7749,
      longitude: -122.4194,
      color: "#00A7E1"
    },
    {
      label: "EMEA Cloud Gateway",
      description: "Frankfurt Edge Zone",
      latitude: 50.1109,
      longitude: 8.6821,
      color: "#6366F1"
    },
    {
      label: "APAC Edge Cluster",
      description: "Singapore Financial Mesh",
      latitude: 1.3521,
      longitude: 103.8198,
      color: "#10B981"
    }
  ];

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
  const [S, OX, OY] = useMemo(() => getProj(W, H), [W, H]);

  const cList = useMemo(() => {
    if (!feats) return [];
    const out = [];
    for (const f of feats) {
      const pad = String(f.id).padStart(3, "0");
      const e = CD[pad];
      const a3 = e ? e[0] : pad;
      const nm = e ? e[1] : a3;
      if (a3 === "ATA") continue;
      const d = buildPath(f.type, f.coords, S, OX, OY, W);
      if (!d) continue;
      out.push({ id: a3, name: nm, pathD: d });
    }
    return out;
  }, [feats, S, OX, OY, W]);

  const grat = useMemo(() => buildGraticule(S, OX, OY, W, H), [S, OX, OY, W, H]);

  return (
    <div className="w-full rounded-[32px] glassy-card border border-slate-800/90 overflow-hidden shadow-2xl relative flex flex-col">
      {/* Top HUD Control Bar */}
      <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-950/70 flex flex-wrap items-center justify-between gap-4 z-20">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00A7E1]"></span>
          </span>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white font-mono tracking-wider flex items-center gap-2">
              <span>HEADQUARTERS & GLOBAL RELAYS</span>
            </h4>
            <p className="text-[11px] text-slate-400 font-mono">
              Rehmat Plaza, University Road, Sargodha
            </p>
          </div>
        </div>

        {/* Tab switcher: Tactical Vector vs Satellite Google Map */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('vector')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all ${
              activeTab === 'vector'
                ? 'bg-[#00A7E1] text-slate-950 font-bold shadow-md shadow-[#00A7E1]/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Tactical Vector
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('satellite')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all ${
              activeTab === 'satellite'
                ? 'bg-[#00A7E1] text-slate-950 font-bold shadow-md shadow-[#00A7E1]/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Satellite Map
          </button>
        </div>
      </div>

      {/* Map Area */}
      <div 
        ref={containerRef}
        className="w-full h-[380px] sm:h-[450px] relative bg-[#0a0d13] overflow-hidden"
      >
        {activeTab === 'vector' ? (
          <>
            {/* SVG Tactical Vector Map */}
            <svg
              width={W}
              height={H}
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-full block"
              style={{ background: '#0a0d14' }}
            >
              <defs>
                <linearGradient id="vectorGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00A7E1" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#030712" stopOpacity="0.8" />
                </linearGradient>
                <filter id="hqGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              <rect width={W} height={H} fill="#060910" />
              <rect width={W} height={H} fill="url(#vectorGlow)" />

              {/* Graticule Grid */}
              {grat && (
                <path
                  d={grat}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="0.5"
                  strokeOpacity="0.5"
                  vectorEffect="non-scaling-stroke"
                />
              )}

              {/* Landmass Paths */}
              {cList.map(c => {
                const isPak = c.id === "PAK";
                return (
                  <path
                    key={c.id}
                    d={c.pathD}
                    fill={isPak ? "#00A7E125" : "#131b26"}
                    stroke={isPak ? "#00E5FF" : "#1e293b"}
                    strokeWidth={isPak ? "1.2" : "0.5"}
                    vectorEffect="non-scaling-stroke"
                    className="transition-colors duration-200 hover:fill-[#00A7E130]"
                  />
                );
              })}

              {/* Markers with Sargodha HQ highlighted */}
              {markers.map((m, i) => {
                const [mx, my] = merc(m.longitude, m.latitude, S, OX, OY);
                if (mx < -20 || mx > W + 20 || my < -20 || my > H + 20) return null;
                const isHQ = m.isHQ;

                return (
                  <g
                    key={m.label + i}
                    transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)})`}
                    className="cursor-pointer group"
                    onMouseEnter={() => setHM(m)}
                    onMouseLeave={() => setHM(null)}
                  >
                    {isHQ && (
                      <>
                        <circle r="22" fill="#00E5FF" opacity="0.1" className="animate-ping" />
                        <circle r="12" fill="#00E5FF" opacity="0.25" />
                        <circle r="7" fill="#00E5FF" filter="url(#hqGlow)" />
                        <circle r="3" fill="#ffffff" />
                        {/* Static HQ Label */}
                        <text
                          x="16"
                          y="4"
                          fill="#00E5FF"
                          fontSize="11"
                          fontFamily="monospace"
                          fontWeight="bold"
                          className="drop-shadow-md select-none"
                        >
                          ZAVYORA HQ (Sargodha)
                        </text>
                      </>
                    )}

                    {!isHQ && (
                      <>
                        <circle r="9" fill={m.color} opacity="0.15" />
                        <circle r="4" fill={m.color} />
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Hover Tooltip */}
            {hM && (
              <div 
                className="absolute bottom-4 left-6 z-30 p-3.5 rounded-2xl bg-slate-900/95 border border-[#00A7E1]/50 backdrop-blur-xl shadow-2xl flex flex-col gap-1 max-w-sm"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" />
                  <span className="text-xs font-bold text-white font-mono">{hM.label}</span>
                </div>
                <p className="text-[11px] text-slate-300 font-light leading-relaxed">
                  {hM.description}
                </p>
              </div>
            )}
          </>
        ) : (
          /* Real Google Maps Satellite View for Rehmat Plaza University Road Sargodha */
          <iframe
            title="Zavyora Tech HQ Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3380.750567677931!2d72.6711!3d32.0836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392177b949868779%3A0xc3f7a63ce5d9a9!2sUniversity%20Rd%2C%20Sargodha%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            className="w-full h-full border-0 filter invert-[0.9] hue-rotate-[180deg] contrast-125"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>

      {/* Footer Info Banner */}
      <div className="px-6 py-3.5 bg-slate-950/80 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <Navigation className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>Coordinates: 32.0836° N, 72.6711° E • Rehmat Plaza, Sargodha</span>
        </div>

        <a
          href="https://maps.google.com/?q=Rehmat+Plaza+University+Road+Sargodha"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#00A7E1] hover:text-[#00E5FF] transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
