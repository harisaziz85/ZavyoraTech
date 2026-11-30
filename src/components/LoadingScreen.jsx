import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

/**
 * Modern High-Tech Cybernetic Preloader Screen
 * Appears seamlessly on first site visit / fresh reload, showing tech readiness,
 * and dismisses with a smooth futuristic curtain sweep.
 */
export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if session has already displayed preloader (or show brief high-tech pulse)
    const hasLoaded = sessionStorage.getItem('zavyora_preloader_seen');
    const targetDuration = hasLoaded ? 800 : 1800;

    const intervalTime = 25;
    const step = 100 / (targetDuration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem('zavyora_preloader_seen', 'true');
          }, 200);
          return 100;
        }
        return Math.min(100, Math.round(prev + step));
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -20,
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[99999] bg-[#02050e] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Cybernetic Ambient Glow Behind Logo */}
          <div className="absolute w-[500px] h-[500px] bg-[#00A7E1]/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
          
          <motion.div 
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Logo */}
            <div className="mb-8">
              <Logo className="h-10 sm:h-12" />
            </div>

            {/* Glowing Digital HUD Progress Bar */}
            <div className="w-64 sm:w-80 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 relative mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00A7E1] via-[#00E5FF] to-white rounded-full shadow-[0_0_15px_rgba(0,229,255,0.8)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            {/* Progress Percentage & Status */}
            <div className="flex items-center justify-between w-64 sm:w-80 text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-ping" />
                Loading Zavyora Tech...
              </span>
              <span className="text-[#00E5FF] font-bold">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
