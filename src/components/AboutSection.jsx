import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cpu, Code2, Users2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    { number: "150+", label: "Projects Completed" },
    { number: "98%", label: "Happy Clients" },
    { number: "15+", label: "Countries Served" },
    { number: "99.8%", label: "Client Retention Rate" },
  ];


  return (
    <section id="about" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center overflow-hidden border-t border-slate-900/80">
      
      {/* Background ambient lighting */}
      <div className="absolute left-[-5%] top-[30%] w-[500px] h-[500px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute right-[-5%] bottom-[20%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Subtitle & Heading in Varino Font */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>WHO WE ARE</span>
        </div>

        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[52px] alright-title-gradient uppercase tracking-wide mb-4">
          ABOUT ZAVYORA TECH
        </h2>
        <p className="text-[14px] sm:text-[16px] text-slate-300 font-light max-w-2xl leading-relaxed">
          Pioneering the intersection of distributed systems, intelligent automation, and transformative digital experiences for enterprise leaders worldwide.
        </p>
      </motion.div>

      {/* 2-Column Split: Left Image + Right Story & Pillars */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
        
        {/* LEFT COLUMN: Modern High-Tech Architecture Image with Gradient Border */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          {/* Outer glow and gradient border */}
          <div className="relative rounded-[36px] bg-gradient-to-tr from-[#00A7E1]/40 via-blue-500/20 to-purple-500/40 p-[2px] shadow-2xl shadow-[#00A7E1]/15 overflow-hidden group">
            
            {/* High Quality Unsplash Royalty-Free Tech Office / Deep Software Architecture Image */}
            <div className="relative w-full h-[400px] sm:h-[480px] rounded-[34px] overflow-hidden bg-slate-950">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Zavyora Tech Development Team"
                className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />

              {/* Subtle Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/40 via-transparent to-transparent" />
            </div>

          </div>
        </motion.div>

        {/* RIGHT COLUMN: Vision, Mission & Core Pillars */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00A7E1] mb-3">
            DRIVING THE NEXT DIGITAL ERA
          </span>

          <h3 className="font-varino text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug mb-5">
            We Don't Just Write Code. <br />
            <span className="text-[#00A7E1]">We Build Competitive Dominance.</span>
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-8">
            <p>
              Founded with a vision to redefine enterprise software, Zavyora Tech bridges elite technical innovation with cutting-edge artificial intelligence. We partner with ambitious startups and Fortune 500 enterprises to replace legacy bottlenecks with lean, resilient, and planet-scale technology ecosystems.
            </p>
            <p>
              From architecting zero-downtime distributed systems and hyper-responsive web applications to orchestrating private AI pipelines, our multi-disciplinary product teams deliver software crafted for maximum throughput, bulletproof reliability, and measurable competitive dominance.
            </p>
          </div>

          {/* Action CTAs: Start Your Project & Explore Services */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full glassy-btn-primary text-white font-semibold text-xs sm:text-sm cursor-pointer shadow-lg shadow-[#00A7E1]/20 hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="relative z-10">Start Your Project</span>
              <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glassy-btn-secondary text-slate-300 hover:text-white font-semibold text-xs sm:text-sm cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="relative z-10">Explore Our Services</span>
            </Link>
          </div>
        </motion.div>

      </div>

      {/* Numerical Metrics Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {highlights.map((stat, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-6 rounded-2xl glassy-card text-center"
          >
            <span className="font-mono text-2xl sm:text-4xl font-extrabold text-white mb-1">
              {stat.number}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-300 font-mono tracking-wider uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>

    </section>
  );
}
