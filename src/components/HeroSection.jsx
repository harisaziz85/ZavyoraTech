import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import DotGridBackground from './DotGridBackground';

export default function HeroSection() {
  return (
    <section className="relative z-10 w-full min-h-[calc(100vh-80px)] pt-28 pb-16 px-[2%] flex flex-col items-center justify-center text-center overflow-hidden">
      
      {/* Framer Dot-Grid-BG Interactive 3D Orbital Revolving Dots (Specifically for Hero Section) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <DotGridBackground 
          dotColor="#00A7E1" 
          dotSize={2.4} 
          dotSpacing={32} 
          orbitSpeed={1.6} 
          impactRadius={140} 
          scaleOnHover={2.2} 
          enableRevolve={true} 
        />
      </div>
      {/* "WELCOME TO" in Varino font */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="font-varino text-white text-[16px] sm:text-[20px] xl:text-[28px] tracking-wide mb-2 sm:mb-3"
      >
        WELCOME TO
      </motion.h2>

      {/* Brand Name in Varino font with gradient - Enlarged High Impact */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="font-varino text-[32px] sm:text-[54px] md:text-[68px] lg:text-[80px] xl:text-[90px] tracking-wide alright-title-gradient capitalize mb-6 leading-[1.08] max-w-6xl select-none"
      >
        ZAVYORA TECH
      </motion.h1>

      {/* Fresh, Original High-Tech Value Proposition */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-[14px] sm:text-[16px] xl:text-[18px] text-center text-slate-300 font-light w-11/12 md:w-[75%] xl:w-[68%] mb-10 leading-relaxed"
      >
        Architecting resilient cloud ecosystems, intelligent AI pipelines, and bespoke software platforms. From planet-scale web applications to mission-critical backend systems, we deliver high-velocity digital solutions designed to accelerate growth, reduce technical debt, and give modern enterprises an unfair competitive edge.
      </motion.p>

      {/* Hero CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
      >
        <Link
          to="/contact"
          className="w-full sm:w-auto px-8 py-3.5 rounded-full glassy-btn-primary text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#00A7E1]/25"
        >
          <span className="relative z-10">Start a Project</span>
          <ArrowRight className="w-4 h-4 relative z-10" />
        </Link>

        <Link
          to="/services"
          className="w-full sm:w-auto px-8 py-3.5 rounded-full glassy-btn-secondary text-slate-200 hover:text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span className="relative z-10">Explore Services</span>
        </Link>
      </motion.div>
    </section>
  );
}
