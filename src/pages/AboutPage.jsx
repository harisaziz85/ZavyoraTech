import React from 'react';
import { Sparkles } from 'lucide-react';
import AboutSection from '../components/AboutSection';
import WorkflowSection from '../components/WorkflowSection';
import TestimonialsSection from '../components/TestimonialsSection';
import InteractiveDotText from '../components/InteractiveDotText';

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Page Header with Visible Tech Background Image & Metallic Title */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-20 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        {/* Real Software House Team / Developers Working Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-60"
          style={{ backgroundImage: `url('/assets/hero_about.jpg')` }}
        />
        {/* Balanced Vignette so the engineering squad is clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/45 to-[#030712]/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[#001026]/30 pointer-events-none" />
        {/* Ambient Cyan Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[850px] h-[360px] bg-[#00A7E1]/25 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF] text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md shadow-lg shadow-[#00A7E1]/10">
          <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>COMPANY ARCHITECTURE</span>
        </div>

        {/* Original Big Bold Varino Metallic Heading */}
        <h1 className="relative z-10 font-varino text-[34px] sm:text-[52px] lg:text-[68px] xl:text-[76px] alright-title-gradient uppercase tracking-wide mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          ABOUT US
        </h1>

        <p className="relative z-10 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-3xl leading-relaxed drop-shadow-md">
          Pioneering the next era of high-throughput software systems, domain-specific AI automation, and enterprise web & mobile architectures.
        </p>
      </section>

      {/* Main Core About Content & Metrics */}
      <AboutSection />

      {/* Engineering Delivery Rhythm */}
      <WorkflowSection />

      {/* Client Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
