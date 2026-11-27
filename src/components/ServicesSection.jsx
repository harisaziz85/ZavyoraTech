import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, Smartphone, Brain, Palette, TrendingUp, Boxes, 
  ArrowRight, CheckCircle2, Sparkles 
} from 'lucide-react';

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [currentIdx, setCurrentIdx] = useState(0);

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

  // Intercept wheel events when the section reaches top of screen
  // Lock scroll until all 6 skills are stepped through!
  useEffect(() => {
    let isLocked = false;
    let accumulatedDelta = 0;
    const threshold = 70; // Wheel sensitivity threshold

    const handleWheel = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();

      // Check if section is pinned in viewport view
      const inView = rect.top <= 10 && rect.bottom >= window.innerHeight - 10;

      if (!inView) {
        isLocked = false;
        return;
      }

      // Scrolling Down
      if (e.deltaY > 0) {
        if (currentIdx < services.length - 1) {
          e.preventDefault();
          accumulatedDelta += e.deltaY;
          if (accumulatedDelta >= threshold) {
            setCurrentIdx((prev) => Math.min(services.length - 1, prev + 1));
            accumulatedDelta = 0;
          }
        } else {
          // Reached last skill (06 SaaS) - now allow normal page scroll down to next section
          isLocked = false;
        }
      } 
      // Scrolling Up
      else if (e.deltaY < 0) {
        if (currentIdx > 0) {
          e.preventDefault();
          accumulatedDelta += e.deltaY;
          if (accumulatedDelta <= -threshold) {
            setCurrentIdx((prev) => Math.max(0, prev - 1));
            accumulatedDelta = 0;
          }
        } else {
          // At first skill (01 Web Dev) - allow normal page scroll back up to hero
          isLocked = false;
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentIdx, services.length]);

  const current = services[currentIdx];

  return (
    <section 
      ref={sectionRef} 
      id="services" 
      className="relative z-10 w-full min-h-screen px-[2%] py-16 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute left-[5%] top-[25%] w-[450px] h-[450px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute right-[5%] bottom-[20%] w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[170px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-10 select-none">
        <h2 className="font-varino text-[24px] sm:text-[34px] lg:text-[46px] alright-title-gradient uppercase tracking-wide mb-2">
          WHAT WE OFFER
        </h2>
        <div className="flex items-center gap-2 text-xs font-mono text-[#00A7E1] tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-[#00A7E1] animate-ping" />
          <span>Scroll down to navigate services ({currentIdx + 1}/{services.length})</span>
        </div>
      </div>

      {/* Split Screen Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        
        {/* LEFT COLUMN: Clean Minimal List with bottom border only (NO CARDS) */}
        <div className="lg:col-span-5 flex flex-col">
          {services.map((item, idx) => {
            const isActive = currentIdx === idx;
            return (
              <div
                key={item.id}
                onClick={() => setCurrentIdx(idx)}
                className={`relative py-4 sm:py-5 border-b transition-all duration-300 cursor-pointer select-none flex items-center justify-between ${
                  isActive 
                    ? 'border-[#00A7E1]' 
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Service Number & Name */}
                <div className="flex items-center gap-4">
                  <span className={`font-mono text-xs sm:text-sm transition-colors duration-300 ${
                    isActive ? 'text-[#00A7E1] font-bold' : 'text-slate-600'
                  }`}>
                    {item.number}
                  </span>
                  <h3 className={`font-varino text-sm sm:text-base tracking-wide transition-all duration-300 ${
                    isActive ? 'text-white translate-x-2' : 'text-slate-400 hover:text-slate-200'
                  }`}>
                    {item.name}
                  </h3>
                </div>

                {/* Active Indicator Dot */}
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive ? 'bg-[#00A7E1] shadow-[0_0_12px_#00A7E1]' : 'bg-transparent'
                }`} />
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Clean, Concise Service Showcase Card */}
        <div className="lg:col-span-7 w-full min-h-[380px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full p-7 sm:p-9 rounded-[32px] glassy-card relative overflow-hidden"
            >
              {/* Background Watermark Number */}
              <div className="absolute right-6 top-3 font-mono text-7xl font-black text-white/[0.04] select-none pointer-events-none">
                {current.number}
              </div>

              {/* Tag pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{current.tagline}</span>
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
                  <div key={i} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#00A7E1] shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Contact CTA Link */}
              <div className="pt-5 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">
                  SERVICE {current.number} / 06
                </span>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#00A7E1] hover:text-cyan-300 transition-colors"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
