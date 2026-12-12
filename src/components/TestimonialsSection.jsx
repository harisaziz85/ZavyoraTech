import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Star, Quote, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export default function TestimonialsSection() {
  const { cms } = useCms();
  const testimonials = cms.testimonials || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (testimonials.length > 0 && currentIndex >= testimonials.length) {
      setCurrentIndex(0);
    }
  }, [testimonials.length, currentIndex]);

  // Auto-play timer
  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [currentIndex, isPaused, testimonials.length]);

  const handleNext = () => {
    if (testimonials.length === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    if (testimonials.length === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (dir) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 }
      }
    })
  };

  const currentItem = testimonials[currentIndex] || testimonials[0];
  if (!currentItem) return null;

  return (
    <section 
      id="testimonials" 
      className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Subtle Tech Ambience */}
      <div className="absolute left-[15%] top-[25%] w-[550px] h-[550px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute right-[15%] bottom-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header with Varino Font */}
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

      {/* Interactive Slider Container */}
      <div className="w-full max-w-4xl relative flex flex-col items-center">
        
        {/* Main Active Testimonial Card with Framer Motion slide transitions */}
        <div className="w-full min-h-[380px] sm:min-h-[320px] relative flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentItem.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full p-8 sm:p-12 rounded-[36px] glassy-card border border-slate-800/80 hover:border-[#00A7E1]/40 transition-all duration-300 relative shadow-2xl shadow-black/60 flex flex-col justify-between"
            >
              {/* Top Row: Rating Stars + Quote Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1.5 text-amber-400">
                  {Array.from({ length: currentItem.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 stroke-none" />
                  ))}
                  <span className="text-xs font-semibold text-white ml-2 px-2 py-0.5 rounded-full bg-white/10">
                    5.0 Verified Review
                  </span>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#00A7E1]/10 border border-[#00A7E1]/30 flex items-center justify-center text-[#00A7E1] shadow-lg shadow-[#00A7E1]/15">
                  <Quote className="w-5 h-5" />
                </div>
              </div>

              {/* Quote Body */}
              <p className="text-base sm:text-xl text-slate-100 font-light leading-relaxed mb-8 italic">
                "{currentItem.quote}"
              </p>

              {/* Bottom Row: Author details + Metric achievement pill */}
              <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={currentItem.avatar}
                    alt={currentItem.author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#00A7E1]/50 shadow-md shadow-[#00A7E1]/20 shrink-0"
                    loading="lazy"
                  />
                  <div className="flex flex-col text-left">
                    <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">
                      {currentItem.author}
                    </h4>
                    <span className="text-xs sm:text-sm text-slate-400">
                      {currentItem.role} &bull; <span className="text-slate-200 font-medium">{currentItem.company}</span>
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00E5FF] text-xs font-mono tracking-wider w-fit self-start sm:self-auto">
                  <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
                  {currentItem.metric}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls: Arrows & Pagination Dots */}
        <div className="flex items-center justify-between w-full mt-8 px-2 sm:px-4">
          
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-12 h-12 rounded-full glassy-btn-secondary border border-slate-800/90 text-slate-300 hover:text-white hover:border-[#00A7E1]/50 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 group shadow-lg"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2.5">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? 'w-8 h-2.5 bg-[#00A7E1] shadow-[0_0_12px_rgba(0,167,225,0.8)]'
                    : 'w-2.5 h-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="w-12 h-12 rounded-full glassy-btn-secondary border border-slate-800/90 text-slate-300 hover:text-white hover:border-[#00A7E1]/50 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 group shadow-lg"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
