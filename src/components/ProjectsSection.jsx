import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, ArrowRight, ExternalLink, Sparkles, Layers } from 'lucide-react';

/**
 * CMS Arc Project Gallery (Exact recreation of Framer CMS Arc Project Gallery
 * Reference: https://arcproject.framer.website/ & https://www.framer.com/marketplace/components/cms-project-gallery/)
 * 
 * Features:
 * - Left Column: Synchronized High-Res Preview with smooth directional cross-fade, watermark, and details.
 * - Right Column: Interactive Circular Arc Track with drag, mouse wheel, and arrow navigation.
 * - Glassy finish, dark void aesthetic, Varino headings, and cyan highlights.
 */
export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);
  const dragDistance = useRef(0);
  const arcContainerRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: 'AETHER CLOUD PLATFORM',
      subtitle: 'Enterprise SaaS / Infrastructure',
      overview: 'Autonomous multi-cloud orchestrator providing resilient edge failovers, real-time telemetry pipelines, and automated zero-trust security meshes.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
      stats: '10M+ Daily Events',
      tags: ['Next.js', 'Go', 'Kubernetes', 'GraphQL'],
      link: '#contact'
    },
    {
      id: 2,
      title: 'NEURAFLOW AGENTIC AI',
      subtitle: 'Cognitive AI / Machine Learning',
      overview: 'Enterprise-grade multi-agent reasoning architecture with custom RAG vector databases, low-latency reasoning engines, and automated workflows.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85',
      stats: '99.4% Precision Rate',
      tags: ['PyTorch', 'FastAPI', 'Pinecone', 'React'],
      link: '#contact'
    },
    {
      id: 3,
      title: 'PULSEPAY FINTECH SUITE',
      subtitle: 'Mobile / Cross-Platform Rails',
      overview: 'Next-generation biometric payment terminal and mobile application with sub-second ledger settlement and interactive fraud prevention.',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1400&q=85',
      stats: '<150ms Settlement',
      tags: ['Flutter', 'Node.js', 'Stripe', 'Redis'],
      link: '#contact'
    },
    {
      id: 4,
      title: 'SYNAPSE LABS WORKSPACE',
      subtitle: 'Web Apps / WebAssembly',
      overview: 'Real-time infinite canvas built with WebAssembly for distributed systems architecture, collaborative drafting, and cloud telemetry maps.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=85',
      stats: '60 FPS Canvas Render',
      tags: ['React', 'WebAssembly', 'Tailwind', 'Rust'],
      link: '#contact'
    },
    {
      id: 5,
      title: 'QUANTUM HEALTH VAULT',
      subtitle: 'Digital Health / Cryptography',
      overview: 'HIPAA-compliant decentralized patient records infrastructure utilizing post-quantum cryptography and instant doctor-patient telemetry.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85',
      stats: '100% Zero-Leak SLA',
      tags: ['Next.js', 'Rust', 'PostgreSQL', 'WebSockets'],
      link: '#contact'
    },
    {
      id: 6,
      title: 'HYPERION COMMERCE HUB',
      subtitle: 'Headless E-Commerce / Scale',
      overview: 'Ultra-fast headless commerce platform optimized for 100k peak concurrent checkouts with real-time stock sync and personalized AI feeds.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
      stats: '0.4s Checkout Time',
      tags: ['Shopify Plus', 'React', 'Tailwind', 'Cloudflare'],
      link: '#contact'
    }
  ];

  const total = projects.length;

  const sectionRef = useRef(null);

  const nextProject = () => {
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const prevProject = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  // Keyboard arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') prevProject();
      if (e.key === 'ArrowDown') nextProject();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock scroll on ProjectsSection until all projects have been stepped through!
  useEffect(() => {
    let accumulatedDelta = 0;
    const threshold = 65;

    const handleWindowWheel = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();

      // Check if Projects section is substantially in viewport
      const inView = rect.top <= 80 && rect.bottom >= window.innerHeight - 80;

      if (!inView) return;

      // Scrolling Down
      if (e.deltaY > 0) {
        if (activeIndex < total - 1) {
          e.preventDefault();
          accumulatedDelta += e.deltaY;
          if (accumulatedDelta >= threshold) {
            setActiveIndex((prev) => Math.min(total - 1, prev + 1));
            accumulatedDelta = 0;
          }
        }
        // At last project (06 Hyperion) -> let page scroll normally down to Technologies
      } 
      // Scrolling Up
      else if (e.deltaY < 0) {
        if (activeIndex > 0) {
          e.preventDefault();
          accumulatedDelta += e.deltaY;
          if (accumulatedDelta <= -threshold) {
            setActiveIndex((prev) => Math.max(0, prev - 1));
            accumulatedDelta = 0;
          }
        }
        // At first project (01 Aether) -> let page scroll normally back up to Workflow
      }
    };

    window.addEventListener('wheel', handleWindowWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWindowWheel);
  }, [activeIndex, total]);

  // Direct mouse wheel over the arc container
  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) > 25) {
      if (e.deltaY > 0) nextProject();
      else prevProject();
    }
  };

  // Drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartY.current = e.clientY;
    dragDistance.current = 0;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    dragDistance.current = e.clientY - dragStartY.current;
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragDistance.current < -35) {
      nextProject();
    } else if (dragDistance.current > 35) {
      prevProject();
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    dragStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientY - dragStartY.current;
    if (delta < -30) nextProject();
    if (delta > 30) prevProject();
  };

  const activeProject = projects[activeIndex];

  // Mathematical circular arc calculations
  // Center is at (cx: 0, cy: height / 2) with radius R
  const arcRadius = 420;
  const visibleSlots = [-2, -1, 0, 1, 2];

  return (
    <section ref={sectionRef} id="projects" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center overflow-hidden border-t border-slate-900/80 bg-[#02050e]">
      
      {/* Background Ambience */}
      <div className="absolute right-[5%] top-[10%] w-[600px] h-[500px] bg-[#00A7E1]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute left-[5%] bottom-[10%] w-[600px] h-[500px] bg-indigo-600/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PORTFOLIO SHOWCASE</span>
        </div>

        <h2 className="font-varino text-[24px] sm:text-[36px] lg:text-[48px] alright-title-gradient uppercase tracking-wide mb-4">
          CMS PROJECT GALLERY
        </h2>
        <p className="text-sm sm:text-base text-slate-300 font-light max-w-2xl leading-relaxed">
          Curved interactive portfolio gallery. Drag vertically, use keyboard arrows, or select on the arc track to explore our software deliverables.
        </p>
      </motion.div>

      {/* Main Arc Gallery Container (Framer Arc Layout) */}
      <div className="w-full max-w-7xl h-[640px] sm:h-[720px] rounded-[36px] glassy-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative shadow-2xl">
        
        {/* ==================== LEFT COLUMN: LARGE PREVIEW ==================== */}
        <div className="lg:col-span-7 h-full relative overflow-hidden flex flex-col justify-between p-7 sm:p-12 border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-slate-950">
          
          {/* Animated Background Preview Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-0"
            >
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover brightness-[0.75] contrast-125"
              />
              {/* Deep Cinematic Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#02050e] via-[#02050e]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#02050e]/80 via-transparent to-[#02050e]/80" />
            </motion.div>
          </AnimatePresence>

          {/* Top Info Bar */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-white/20 text-[#00A7E1] text-xs font-mono uppercase tracking-widest backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#00A7E1] animate-ping" />
              <span>PROJECT 0{activeProject.id} / 0{total}</span>
            </div>

            <div className="px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-white/20 text-white font-mono text-xs backdrop-blur-md">
              {activeProject.stats}
            </div>
          </div>

          {/* Bottom Project Details & Action */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-xs sm:text-sm font-mono text-[#00A7E1] tracking-widest uppercase block mb-2 font-semibold">
                  {activeProject.subtitle}
                </span>

                <h3 className="font-varino text-xl sm:text-3xl text-white mb-3 tracking-wide leading-tight">
                  {activeProject.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl leading-relaxed mb-6">
                  {activeProject.overview}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeProject.tags.map((t) => (
                    <span 
                      key={t}
                      className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-mono text-slate-300 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Glassy Action CTA */}
                <a
                  href={activeProject.link}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full glassy-btn-primary text-white font-semibold text-xs sm:text-sm tracking-wide cursor-pointer"
                >
                  <span className="relative z-10">View Project Deliverables</span>
                  <ArrowRight className="w-4 h-4 relative z-10" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Watermark in background */}
          <div className="absolute right-6 top-8 font-varino text-7xl sm:text-8xl text-white/[0.04] select-none pointer-events-none">
            0{activeProject.id}
          </div>
        </div>

        {/* ==================== RIGHT COLUMN: CURVED ARC SELECTOR ==================== */}
        <div
          ref={arcContainerRef}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="lg:col-span-5 h-full relative overflow-hidden flex flex-col justify-center select-none cursor-grab active:cursor-grabbing bg-slate-950/60"
        >
          {/* Subtle Arc Background Guide SVG Track */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-800/80">
            {/* Outer Circular Track Arc */}
            <circle
              cx="0"
              cy="50%"
              r={arcRadius}
              fill="none"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="opacity-40"
            />
            {/* Inner Glowing Segment */}
            <circle
              cx="0"
              cy="50%"
              r={arcRadius}
              fill="none"
              stroke="#00A7E1"
              strokeWidth="2.5"
              strokeDasharray="60 400"
              className="opacity-70 animate-pulse"
            />
          </svg>

          {/* Up Navigation Control Arrow */}
          <button
            onClick={(e) => { e.stopPropagation(); prevProject(); }}
            className="absolute top-6 right-8 w-11 h-11 rounded-full glassy-btn-secondary flex items-center justify-center text-slate-300 hover:text-white transition-all z-20 cursor-pointer shadow-lg"
            aria-label="Previous Project"
          >
            <ChevronUp className="w-5 h-5 relative z-10" />
          </button>

          {/* Down Navigation Control Arrow */}
          <button
            onClick={(e) => { e.stopPropagation(); nextProject(); }}
            className="absolute bottom-6 right-8 w-11 h-11 rounded-full glassy-btn-secondary flex items-center justify-center text-slate-300 hover:text-white transition-all z-20 cursor-pointer shadow-lg"
            aria-label="Next Project"
          >
            <ChevronDown className="w-5 h-5 relative z-10" />
          </button>

          {/* Vertical Arc Projects Container with Top & Bottom Fade Mask */}
          <div 
            className="relative w-full h-[520px] flex flex-col justify-center pl-6 sm:pl-10 pr-16"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)'
            }}
          >
            {visibleSlots.map((offset) => {
              // Calculate circular wrapped index
              const projectIndex = (activeIndex + offset + total * 10) % total;
              const project = projects[projectIndex];
              const isCenter = offset === 0;

              // Arc positioning math (offset angle along vertical curve)
              // Center item is at angle 0 deg (x = arcRadius, y = center)
              const angleDeg = offset * 26; // 26 deg step per project
              const angleRad = (angleDeg * Math.PI) / 180;
              
              // Calculate curve displacement
              // As offset moves away from center, it curves inward (x decreases)
              const curveX = (1 - Math.cos(angleRad)) * 90;
              const curveY = offset * 92; // vertical separation
              const scale = Math.max(0.72, 1 - Math.abs(offset) * 0.14);
              const opacity = isCenter ? 1 : Math.max(0.2, 0.7 - Math.abs(offset) * 0.25);

              return (
                <motion.div
                  key={`${project.id}-${offset}`}
                  animate={{
                    y: curveY,
                    x: curveX,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveIndex(projectIndex)}
                  className={`absolute left-4 sm:left-8 right-16 py-3 px-5 rounded-2xl transition-colors cursor-pointer group flex items-center justify-between ${
                    isCenter 
                      ? 'glassy-card border-[#00A7E1]/50 shadow-[0_0_30px_rgba(0,167,225,0.25)]' 
                      : 'hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Index Number */}
                    <span className={`font-mono text-xs sm:text-sm font-bold ${
                      isCenter ? 'text-[#00A7E1]' : 'text-slate-600'
                    }`}>
                      0{project.id}
                    </span>

                    {/* Project Title in Varino / Sans font */}
                    <div>
                      <h4 className={`font-varino text-xs sm:text-sm tracking-wide transition-all ${
                        isCenter ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        {project.title}
                      </h4>
                      <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                        {project.subtitle.split('/')[0]}
                      </p>
                    </div>
                  </div>

                  {/* Active Indicator Pulse Ring */}
                  {isCenter && (
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00A7E1] shadow-[0_0_10px_#00A7E1]" />
                      <ArrowRight className="w-4 h-4 text-[#00A7E1] animate-pulse" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Hint */}
          <div className="absolute bottom-4 left-8 text-[11px] font-mono text-slate-600 uppercase tracking-widest pointer-events-none">
            DRAG VERTICALLY &bull; SCROLL &bull; ARROWS
          </div>

        </div>

      </div>

    </section>
  );
}
