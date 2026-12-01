import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronUp, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';

/**
 * CMS Arc Project Gallery — Full 100vh Sticky Scroll-Driven Experience
 * Features:
 * - Full 100vh pinned showcase card on desktop (lg+) that steps through all 6 projects
 *   one-by-one as the user scrolls before naturally releasing to the next section.
 * - Left Column: Full-height High-Res Preview with smooth cross-fade, watermark, and CTA.
 * - Right Column: Interactive Circular Arc Track synced with page scroll, arrow buttons, and clicks.
 */
export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);
  const dragDistance = useRef(0);
  const runwayRef = useRef(null);
  const arcContainerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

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

  // Scroll-driven sticky runway progress (works seamlessly with Lenis, trackpad, wheel & scrollbar)
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * total);
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  // Synchronize manual selection (arc click, arrow buttons, drag) with the sticky runway scroll position
  const selectProject = (idx) => {
    const clampedIdx = Math.max(0, Math.min(total - 1, idx));
    setActiveIndex(clampedIdx);

    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollableDistance = runwayRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress = (clampedIdx + 0.35) / total;
        window.scrollTo({
          top: runwayTop + targetProgress * scrollableDistance,
          behavior: 'smooth'
        });
      }
    }
  };

  const nextProject = () => selectProject(activeIndex + 1);
  const prevProject = () => selectProject(activeIndex - 1);

  // Keyboard arrow navigation when user is inside the projects runway
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!runwayRef.current) return;
      const rect = runwayRef.current.getBoundingClientRect();
      const inView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      if (!inView) return;

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        prevProject();
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        nextProject();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  // Drag handlers (primarily for mobile/touch or manual arc dragging)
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
  const arcRadius = 440;
  const visibleSlots = [-2, -1, 0, 1, 2];

  return (
    <section id="projects" className="relative z-10 w-full flex flex-col items-center bg-[#02050e]">
      
      {/* Top Section Header */}
      <div className="relative w-full px-[2%] pt-24 pb-12 flex flex-col items-center overflow-x-clip">
        <div className="absolute right-[5%] top-[10%] w-[600px] h-[400px] bg-[#00A7E1]/5 rounded-full blur-[180px] pointer-events-none" />
        <div className="absolute left-[5%] bottom-0 w-[600px] h-[300px] bg-indigo-600/5 rounded-full blur-[180px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>

          <h2 className="font-varino text-[24px] sm:text-[36px] lg:text-[48px] alright-title-gradient uppercase tracking-wide mb-4">
            OUR FEATURED PROJECTS
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light max-w-2xl leading-relaxed">
            Explore our portfolio of high-concurrency cloud infrastructures, agentic AI engines, fintech apps, and enterprise SaaS platforms.
          </p>
        </motion.div>
      </div>

      {/* Sticky 100vh Scroll Runway — Pins until all 6 projects have scrolled through */}
      <div
        ref={runwayRef}
        className="relative w-full lg:h-[460vh]"
      >
        <div className="lg:sticky lg:top-0 w-full lg:h-screen flex items-center justify-center px-[2%] pb-12 lg:py-0 overflow-x-clip">
          {/* Full 100vh Arc Gallery Container */}
          <div className="w-full max-w-7xl min-h-[600px] lg:h-screen lg:rounded-none xl:rounded-[32px] rounded-[28px] glassy-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative shadow-2xl">
            
            {/* GPU-Composited Vertical Scroll Progress Indicator along right edge */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute right-0 top-0 bottom-0 w-[3px] bg-slate-800/70 z-30 pointer-events-none"
            >
              <motion.div
                className="w-full h-full origin-top bg-gradient-to-b from-[#00A7E1] via-[#00E5FF] to-indigo-400 shadow-[0_0_12px_#00E5FF]"
                style={{ scaleY: smoothProgress }}
              />
            </div>

            {/* ==================== LEFT COLUMN: FULL 100VH LARGE PREVIEW ==================== */}
            <div className="lg:col-span-7 min-h-[480px] sm:min-h-[560px] lg:h-full relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:pt-24 lg:pb-12 lg:px-12 border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-slate-950">
              
              {/* Animated Background Preview Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 z-0"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover brightness-[0.75] contrast-125"
                  />
                  {/* Deep Cinematic Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02050e] via-[#02050e]/55 to-[#02050e]/35" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#02050e]/80 via-transparent to-[#02050e]/75" />
                </motion.div>
              </AnimatePresence>

              {/* Top Info Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 w-full">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-white/20 text-[#00A7E1] text-xs font-mono uppercase tracking-widest backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#00A7E1] animate-ping" />
                  <span>PROJECT 0{activeProject.id} / 0{total}</span>
                </div>

                <div className="px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-white/20 text-white font-mono text-xs backdrop-blur-md">
                  {activeProject.stats}
                </div>
              </div>

              {/* Bottom Project Details & Action */}
              <div className="relative z-10 mt-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
                    transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.38 }}
                  >
                    <span className="text-xs sm:text-sm font-mono text-[#00A7E1] tracking-widest uppercase block mb-2 font-semibold">
                      {activeProject.subtitle}
                    </span>

                    <h3 className="font-varino text-2xl sm:text-3xl lg:text-4xl text-white mb-4 tracking-wide leading-tight">
                      {activeProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm lg:text-base text-slate-300 font-light max-w-xl leading-relaxed mb-6">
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

                    {/* Glassy Action CTA + Step Dots */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/projects/${activeProject.id}`}
                        className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full glassy-btn-primary text-white font-semibold text-xs sm:text-sm tracking-wide cursor-pointer hover:shadow-lg hover:shadow-[#00A7E1]/25 transition-all"
                      >
                        <span className="relative z-10">View Project Details</span>
                        <ArrowRight className="w-4 h-4 relative z-10" />
                      </Link>

                      <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                        {projects.map((p, idx) => (
                          <span
                            key={p.id}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === activeIndex
                                ? 'w-6 bg-[#00E5FF]'
                                : idx < activeIndex
                                  ? 'w-1.5 bg-[#00A7E1]/60'
                                  : 'w-1.5 bg-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Watermark in background */}
              <div className="absolute right-6 top-20 font-varino text-7xl sm:text-8xl lg:text-9xl text-white/[0.04] select-none pointer-events-none">
                0{activeProject.id}
              </div>
            </div>

            {/* ==================== RIGHT COLUMN: FULL 100VH CURVED ARC SELECTOR ==================== */}
            <div
              ref={arcContainerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="lg:col-span-5 min-h-[380px] sm:min-h-[440px] lg:h-full relative overflow-hidden flex flex-col justify-center select-none cursor-grab active:cursor-grabbing bg-slate-950/70"
            >
              {/* Subtle Arc Background Guide SVG Track */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-800/80" aria-hidden="true">
                <circle
                  cx="0"
                  cy="50%"
                  r={arcRadius}
                  fill="none"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  className="opacity-40"
                />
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
                type="button"
                onClick={(e) => { e.stopPropagation(); prevProject(); }}
                disabled={activeIndex === 0}
                className="absolute top-6 lg:top-24 right-8 w-11 h-11 rounded-full glassy-btn-secondary flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed transition-all z-20 cursor-pointer shadow-lg"
                aria-label="Previous Project"
              >
                <ChevronUp className="w-5 h-5 relative z-10" />
              </button>

              {/* Down Navigation Control Arrow */}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); nextProject(); }}
                disabled={activeIndex === total - 1}
                className="absolute bottom-6 lg:bottom-10 right-8 w-11 h-11 rounded-full glassy-btn-secondary flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed transition-all z-20 cursor-pointer shadow-lg"
                aria-label="Next Project"
              >
                <ChevronDown className="w-5 h-5 relative z-10" />
              </button>

              {/* Vertical Arc Projects Container with Top & Bottom Fade Mask */}
              <div 
                className="relative w-full h-[360px] sm:h-[420px] lg:h-[620px] flex flex-col justify-center pl-6 sm:pl-10 pr-16"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)'
                }}
              >
                {visibleSlots.map((offset) => {
                  const projectIndex = (activeIndex + offset + total * 10) % total;
                  const project = projects[projectIndex];
                  const isCenter = offset === 0;

                  const angleDeg = offset * 25;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const curveX = (1 - Math.cos(angleRad)) * 88;
                  const curveY = offset * 98;
                  const scale = Math.max(0.72, 1 - Math.abs(offset) * 0.14);
                  const opacity = isCenter ? 1 : Math.max(0.2, 0.72 - Math.abs(offset) * 0.25);

                  return (
                    <motion.button
                      key={`${project.id}-${offset}`}
                      type="button"
                      aria-current={isCenter ? 'step' : undefined}
                      animate={{
                        y: curveY,
                        x: curveX,
                        scale: scale,
                        opacity: opacity,
                      }}
                      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => selectProject(projectIndex)}
                      className={`absolute left-4 sm:left-8 right-16 py-3.5 px-5 rounded-2xl text-left transition-colors cursor-pointer group flex items-center justify-between ${
                        isCenter 
                          ? 'glassy-card border-[#00A7E1]/50 shadow-[0_0_30px_rgba(0,167,225,0.25)]' 
                          : 'hover:bg-slate-900/40'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`font-mono text-xs sm:text-sm font-bold ${
                          isCenter ? 'text-[#00A7E1]' : 'text-slate-600'
                        }`}>
                          0{project.id}
                        </span>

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

                      {isCenter && (
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#00A7E1] shadow-[0_0_10px_#00A7E1]" />
                          <ArrowRight className="w-4 h-4 text-[#00A7E1] animate-pulse" />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
