import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <>
      <motion.nav 
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 lg:px-8 py-3.5 backdrop-blur-xl bg-[#030712]/90 border-b border-slate-900/80 shadow-2xl shadow-black/50 transition-all"
      >
        <div className="w-full flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Logo className="h-7 sm:h-8" />
          </Link>

          {/* DESKTOP CENTER: Floating Frosted Pill Menu */}
          <div className="hidden lg:flex items-center p-1.5 rounded-full bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-2xl shadow-black/60">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative px-4 xl:px-5 py-2 rounded-full text-xs xl:text-[13px] font-semibold tracking-wide transition-all duration-200 select-none cursor-pointer ${
                    isActive 
                      ? 'text-white font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Active Indicator Sliding Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 rounded-full bg-[#00A7E1] shadow-[0_0_24px_rgba(0,167,225,0.6)] border border-white/40 overflow-hidden"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    >
                      <div className="absolute top-0 left-0 right-0 h-[48%] bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-full" />
                    </motion.div>
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* RIGHT ACTION: Contact Button & Mobile Hamburger Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex group relative items-center gap-2.5 px-5 lg:px-6 py-2.5 rounded-full glassy-btn-primary text-white font-medium text-xs sm:text-sm tracking-wide cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2 font-semibold">
                Contact Us
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-[#00A7E1] transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#00E5FF]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE / TABLET SLIDE-DOWN DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[65px] z-40 bg-[#02050e]/95 backdrop-blur-2xl border-b border-slate-800 p-6 flex flex-col gap-3 lg:hidden shadow-2xl"
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF]'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-center text-sm uppercase tracking-wider"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
