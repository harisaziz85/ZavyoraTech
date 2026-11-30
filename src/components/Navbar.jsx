import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Work & Products', path: '/projects' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 w-full px-[2%] py-4 backdrop-blur-xl bg-[#030712]/85 border-b border-slate-900/80 shadow-2xl shadow-black/50 transition-all"
    >
      <div className="w-full flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <Logo className="h-7 sm:h-8" />
        </Link>

        {/* CENTER: Floating Frosted Pill Menu */}
        <div className="hidden lg:flex items-center p-1.5 rounded-full bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-2xl shadow-black/60">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold tracking-wide transition-all duration-200 select-none cursor-pointer ${
                  isActive 
                    ? 'text-white font-bold' 
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {/* Active Indicator Sliding Pill with Vibrant Cyan Glow + Glass Highlight */}
                {isActive && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 rounded-full bg-[#00A7E1] shadow-[0_0_24px_rgba(0,167,225,0.6)] border border-white/40 overflow-hidden"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  >
                    {/* Glass Lens Highlight */}
                    <div className="absolute top-0 left-0 right-0 h-[48%] bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-full" />
                  </motion.div>
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <Link
          to="/contact"
          className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full glassy-btn-primary text-white font-medium text-xs sm:text-sm tracking-wide cursor-pointer"
        >
          <span className="relative z-10 flex items-center gap-2 font-semibold">
            Contact Us
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </motion.nav>
  );
}
