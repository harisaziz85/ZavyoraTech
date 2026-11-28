import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Star, Quote, Building2 } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote: "Zavyora Tech transformed our legacy infrastructure into a high-concurrency cloud platform. Their team delivered the complete rebuild 3 weeks ahead of schedule with zero production downtime.",
      author: "David Sterling",
      role: "Chief Technology Officer",
      company: "Apex Global FinTech",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      metric: "99.99% Uptime Achieved"
    },
    {
      id: 2,
      quote: "Their expertise in custom AI automation and Next.js full-stack development is unmatched. They built our customer intelligence engine that now handles over 2 million daily events seamlessly.",
      author: "Elena Rostova",
      role: "VP of Product",
      company: "Novus Health Systems",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      metric: "3.2x Revenue Velocity"
    },
    {
      id: 3,
      quote: "From initial architectural discovery to mobile deployment on iOS and Android, Zavyora Tech acted as an elite extension of our core team. The UI/UX design and speed are simply world-class.",
      author: "Marcus Vance",
      role: "Founder & CEO",
      company: "Stratix Logistics",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      metric: "4.9★ App Store Rating"
    }
  ];

  return (
    <section id="testimonials" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center justify-center overflow-hidden border-t border-slate-900/80">
      
      {/* Background Subtle Tech Ambience */}
      <div className="absolute left-[15%] top-[25%] w-[550px] h-[550px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute right-[15%] bottom-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-16 select-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>CLIENT VOICES</span>
        </div>

        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[52px] alright-title-gradient uppercase tracking-wide mb-4">
          CLIENT TESTIMONIALS
        </h2>
        <p className="text-[14px] sm:text-[16px] text-slate-300 font-light max-w-2xl leading-relaxed">
          Trusted by venture-backed startups and market leaders across North America, Europe, and the Middle East.
        </p>
      </motion.div>

      {/* Testimonials 3-Card Grid */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {testimonials.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-7 sm:p-9 rounded-[32px] glassy-card border border-slate-800/80 flex flex-col justify-between relative group hover:border-[#00A7E1]/40 transition-all duration-300"
          >
            {/* Top Star Rating & Quote Mark */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                  ))}
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#00A7E1]/10 border border-[#00A7E1]/30 flex items-center justify-center text-[#00A7E1]">
                  <Quote className="w-4 h-4" />
                </div>
              </div>

              {/* Quote Body */}
              <p className="text-sm sm:text-[15px] text-slate-200 font-light leading-relaxed mb-6 italic">
                "{item.quote}"
              </p>
            </div>

            {/* Bottom Author Profile & Verified Metric */}
            <div className="pt-6 border-t border-slate-800/70 flex flex-col gap-4">
              <div className="flex items-center gap-3.5">
                <img 
                  src={item.avatar} 
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border border-[#00A7E1]/40 shrink-0" 
                  loading="lazy"
                />
                <div className="flex flex-col">
                  <h4 className="text-sm font-semibold text-white tracking-wide">
                    {item.author}
                  </h4>
                  <span className="text-xs text-slate-400">
                    {item.role} &bull; <span className="text-slate-300 font-medium">{item.company}</span>
                  </span>
                </div>
              </div>

              {/* Achievement Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/20 text-[#00E5FF] text-[11px] font-mono tracking-wider w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                {item.metric}
              </div>
            </div>

          </motion.div>
        ))}
      </div>

    </section>
  );
}
