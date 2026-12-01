import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Globe, Smartphone, Brain, Palette, TrendingUp, Boxes, 
  ArrowRight, CheckCircle2, Sparkles 
} from 'lucide-react';

export default function ServicesSection() {
  const runwayRef = useRef(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const services = [
    {
      id: "web-dev",
      number: "01",
      name: "Web Development",
      headline: "High-Performance Next.js & React Web Platforms",
      overview: "Developing sub-second web applications, enterprise headless frontends, and scalable cloud APIs tailored to handle high concurrency with zero downtime.",
      icon: Globe,
      color: "#00A7E1",
      tagline: "Modern Web Architecture",
      points: [
        "Next.js & React Full-Stack Architecture",
        "Sub-second Core Web Vitals Optimization",
        "Distributed Scalable Microservices & APIs"
      ]
    },
    {
      id: "app-dev",
      number: "02",
      name: "App Development",
      headline: "Fluid Native-Performance iOS & Android Apps",
      overview: "Building seamless cross-platform mobile ecosystems with Flutter and React Native, featuring smooth micro-animations, offline-first sync, and native device integration.",
      icon: Smartphone,
      color: "#6366F1",
      tagline: "Cross-Platform Mobile",
      points: [
        "Flutter & React Native Unified Codebases",
        "Offline-First Realtime Data Synchronization",
        "Native Hardware & Biometrics Integration"
      ]
    },
    {
      id: "ai",
      number: "03",
      name: "Artificial Intelligence (AI)",
      headline: "Autonomous LLMs, Multi-Agent Workflows & RAG",
      overview: "Deploying enterprise-grade custom LLMs, intelligent automated pipelines, and high-velocity vector search systems that transform operations into automated intelligence.",
      icon: Brain,
      color: "#EC66B7",
      tagline: "Enterprise AI Infrastructure",
      points: [
        "Custom LLMs & Enterprise Fine-Tuning",
        "Production-Grade RAG & Vector Search Pipelines",
        "Autonomous Multi-Agent Workflow Orchestration"
      ]
    },
    {
      id: "uiux",
      number: "04",
      name: "UI/UX Design",
      headline: "Human-Centric Digital Interfaces & Design Systems",
      overview: "Crafting intuitive visual experiences and comprehensive Figma design systems that turn complex user journeys into delightful, high-converting digital products.",
      icon: Palette,
      color: "#F59E0B",
      tagline: "User Experience Design",
      points: [
        "End-to-End User Research & Wireframing",
        "Comprehensive Figma Scalable Design Systems",
        "High-Fidelity Interactive Motion Prototypes"
      ]
    },
    {
      id: "marketing",
      number: "05",
      name: "Digital Marketing",
      headline: "Data-Driven Technical SEO & Growth Acquisition",
      overview: "Accelerating brand compounding through algorithmic technical SEO, conversion rate optimization (CRO), and targeted acquisition funnels built to deliver measurable ROI.",
      icon: TrendingUp,
      color: "#10B981",
      tagline: "Algorithmic Growth Compounding",
      points: [
        "Technical & Programmatic SEO Domination",
        "Conversion Rate Optimization (CRO) Sprints",
        "Full-Funnel Paid Acquisition & Analytics"
      ]
    },
    {
      id: "saas",
      number: "06",
      name: "SaaS Design & Labs",
      headline: "Multi-Tenant B2B Cloud SaaS Architecture",
      overview: "From rapid MVP prototyping to multi-tenant cloud platforms, automated billing engines, and frictionless onboarding flows designed to scale seamlessly.",
      icon: Boxes,
      color: "#00A7E1",
      tagline: "Venture-Scale B2B SaaS",
      points: [
        "Multi-Tenant Database Architecture & Isolation",
        "Automated Metered Stripe Billing Engines",
        "Self-Serve Frictionless Workspace Portals"
      ]
    }
  ];

  // Track exact scroll progress through the sticky runway (100% compatible with Lenis, trackpads, scrollbar & touch)
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"]
  });

  // Smooth spring-damped progress bar value for GPU-composited scaleY indicator
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Only drive steps via scroll when sticky runway is active (desktop/tablet lg+)
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * services.length);
    if (nextIdx !== currentIdx) {
      setCurrentIdx(nextIdx);
    }
  });

  // Clicking a service smoothly scrolls to its exact slot inside the runway on desktop
  const handleSelectService = (idx) => {
    setCurrentIdx(idx);
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollableDistance = runwayRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress = (idx + 0.35) / services.length;
        window.scrollTo({
          top: runwayTop + targetProgress * scrollableDistance,
          behavior: 'smooth'
        });
      }
    }
  };

  const current = services[currentIdx];
  const ActiveIcon = current.icon;

  return (
    <section
      ref={runwayRef}
      id="services"
      className="relative z-10 w-full lg:h-[420vh]"
    >
      {/* Sticky Pinned Viewport Container on Desktop (lg+); natural flow on Mobile */}
      <div className="lg:sticky lg:top-0 w-full min-h-screen lg:h-screen px-[2%] py-16 lg:py-0 flex flex-col justify-center items-center overflow-x-clip">
        {/* Ambient Glows */}
        <div className="absolute left-[5%] top-[25%] w-[450px] h-[450px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
        <div className="absolute right-[5%] bottom-[20%] w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

        {/* Section Header */}
        <div className="relative z-10 flex flex-col items-center text-center mb-10 lg:mb-12 select-none">
          <h2 className="font-varino text-[24px] sm:text-[34px] lg:text-[46px] alright-title-gradient uppercase tracking-wide mb-2">
            WHAT WE OFFER
          </h2>
          <div className="flex items-center gap-2 text-xs font-mono text-[#00A7E1] tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00A7E1] animate-ping" />
            <span>
              Scroll to explore services ({current.number} / 0{services.length})
            </span>
          </div>
        </div>

        {/* Split Screen Container */}
        <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Scroll-Synced Vertical Progress Rail + Interactive Service List */}
          <div className="lg:col-span-5 relative flex items-stretch gap-4 sm:gap-5">
            {/* GPU-Composited Vertical Scroll Progress Track (Visible on Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block relative w-[3px] rounded-full bg-slate-800/80 overflow-hidden shrink-0 my-3"
            >
              <motion.div
                className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#00A7E1] via-[#00E5FF] to-indigo-400 shadow-[0_0_12px_#00E5FF]"
                style={{ scaleY: smoothProgress }}
              />
            </div>

            <div className="flex-1 flex flex-col">
              {services.map((item, idx) => {
                const isActive = currentIdx === idx;
                const isPassed = idx < currentIdx;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => handleSelectService(idx)}
                    className={`relative w-full text-left py-4 sm:py-5 border-b transition-all duration-300 cursor-pointer select-none flex items-center justify-between group ${
                      isActive
                        ? 'border-[#00A7E1]'
                        : isPassed
                          ? 'border-slate-700/80'
                          : 'border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {/* Active Luminous Bottom Highlight Bar */}
                    {isActive && (
                      <motion.div
                        layoutId="activeServiceLine"
                        className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-gradient-to-r from-[#00A7E1] via-[#00E5FF] to-transparent shadow-[0_0_12px_rgba(0,229,255,0.65)]"
                        transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}

                    {/* Service Number & Name */}
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-xs sm:text-sm transition-colors duration-300 ${
                        isActive
                          ? 'text-[#00E5FF] font-bold'
                          : isPassed
                            ? 'text-[#00A7E1]/65'
                            : 'text-slate-600 group-hover:text-slate-400'
                      }`}>
                        {item.number}
                      </span>
                      <h3 className={`font-varino text-sm sm:text-base tracking-wide transition-all duration-300 ${
                        isActive
                          ? 'text-white translate-x-2'
                          : isPassed
                            ? 'text-slate-300'
                            : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        {item.name}
                      </h3>
                    </div>

                    {/* Active Indicator Dot */}
                    <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-[#00E5FF] scale-110 shadow-[0_0_14px_#00E5FF]'
                        : isPassed
                          ? 'bg-[#00A7E1]/40 scale-90'
                          : 'bg-transparent'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Synchronized Service Showcase Card */}
          <div className="lg:col-span-7 w-full min-h-[380px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -22, scale: 0.98 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="w-full p-7 sm:p-9 rounded-[32px] glassy-card relative overflow-hidden"
              >
                {/* Background Watermark Number */}
                <div className="absolute right-6 top-3 font-mono text-7xl font-black text-white/[0.04] select-none pointer-events-none">
                  {current.number}
                </div>

                {/* Icon & Tag pill */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center border border-white/15 bg-white/[0.05] shrink-0"
                    style={{ color: current.color }}
                  >
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{current.tagline}</span>
                  </div>
                </div>

                {/* Headline in Varino Font */}
                <h3 className="font-varino text-lg sm:text-xl font-bold text-white mb-3 leading-snug">
                  {current.headline}
                </h3>

                {/* Concise Overview */}
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-6">
                  {current.overview}
                </p>

                {/* Clean Checklist */}
                <div className="space-y-2.5 mb-7">
                  {current.points.map((pt, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00A7E1] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                {/* Step Progress Dots + Contact CTA */}
                <div className="pt-5 border-t border-slate-800/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400 mr-1">
                      SERVICE {current.number} / 0{services.length}
                    </span>
                    <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                      {services.map((s, i) => (
                        <span
                          key={s.id}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === currentIdx
                              ? 'w-5 bg-[#00E5FF]'
                              : i < currentIdx
                                ? 'w-1.5 bg-[#00A7E1]/60'
                                : 'w-1.5 bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#00A7E1] hover:text-cyan-300 transition-colors"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
