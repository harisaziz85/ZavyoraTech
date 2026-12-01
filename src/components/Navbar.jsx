import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Home,
  Users,
  Layers,
  Briefcase,
  BookOpen,
  HelpCircle,
  Mail,
  Phone,
  MapPin,
  X,
  Github,
  Linkedin,
  Twitter,
  Instagram,
} from 'lucide-react';
import Logo from './Logo';
import VerticalDotBrand from './VerticalDotBrand';

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const navItems = [
    { name: 'Home', path: '/', icon: Home, desc: 'Overview & Studio Highlights' },
    { name: 'About', path: '/about', icon: Users, desc: 'Who We Are & Our Story' },
    { name: 'Services', path: '/services', icon: Layers, desc: 'Web, Apps, AI & Cloud Labs' },
    { name: 'Work & Products', path: '/projects', icon: Briefcase, desc: 'SaaS Platforms & Case Studies' },
    { name: 'Blogs', path: '/blogs', icon: BookOpen, desc: 'Engineering Insights & Guides' },
    { name: 'FAQs', path: '/faqs', icon: HelpCircle, desc: 'Process, IP & Pricing Answers' },
    { name: 'Contact Us', path: '/contact', icon: Mail, desc: 'Start Your Next Project' },
  ];

  const socials = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'Twitter / X', icon: Twitter, href: 'https://twitter.com' },
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  ];

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Escape key dismissal, body scroll lock, and focus management
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button without jumping scroll
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 60);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleClose = () => {
    setMenuOpen(false);
    setTimeout(() => {
      toggleBtnRef.current?.focus({ preventScroll: true });
    }, 50);
  };

  return (
    <>
      {/* TOP BAR — Clean Toggle Menu Across ALL Screens (Mobile, Tablet & PC) */}
      <motion.header
        initial={prefersReducedMotion ? { opacity: 1 } : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 lg:px-10 py-3.5 backdrop-blur-xl bg-[#030712]/88 border-b border-slate-900/80 shadow-2xl shadow-black/50"
      >
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link to="/" className="flex items-center shrink-0" onClick={() => setMenuOpen(false)}>
            <Logo className="h-7 sm:h-8" />
          </Link>

          {/* Right Controls: Contact CTA + Universal Menu Toggle Button */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="hidden sm:inline-flex group relative items-center gap-2 px-5 lg:px-6 py-2.5 rounded-full glassy-btn-primary text-white font-medium text-xs sm:text-sm tracking-wide cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2 font-semibold">
                Contact Us
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Universal Toggle Bar Button (Mobile, Tablet & Desktop) */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="zavyora-nav-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="group relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full glassy-btn-secondary text-slate-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <span className="relative z-10 flex flex-col justify-center items-center w-5 h-4 gap-[5px]" aria-hidden="true">
                <span
                  className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? 'translate-y-[3.5px] rotate-45 bg-[#00E5FF]' : ''
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? '-translate-y-[3.5px] -rotate-45 w-5 bg-[#00E5FF]' : 'w-3.5 ml-auto group-hover:w-5'
                  }`}
                />
              </span>
              <span className="relative z-10 font-mono text-xs font-semibold uppercase tracking-widest">
                {menuOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* FULL-SCREEN INTERACTIVE LIQUID-GLASS NAVIGATION OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="zavyora-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] h-[100svh] w-full bg-[#02050e]/96 backdrop-blur-2xl flex flex-col overflow-hidden"
            data-lenis-prevent
          >
            {/* Subtle Ambient Cyan Glows */}
            <div className="absolute -left-24 top-1/4 w-[420px] h-[420px] bg-[#00A7E1]/15 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute -right-24 bottom-1/4 w-[420px] h-[420px] bg-indigo-600/12 rounded-full blur-[170px] pointer-events-none" />

            {/* Top Overlay Header Bar */}
            <div className="relative z-20 w-full px-4 sm:px-6 lg:px-10 py-3.5 border-b border-slate-800/70 shrink-0">
              <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" onClick={handleClose} className="flex items-center">
                  <Logo className="h-7 sm:h-8" />
                </Link>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full glassy-btn-secondary text-slate-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <X className="w-4 h-4 text-[#00E5FF] relative z-10" aria-hidden="true" />
                  <span className="relative z-10 font-mono text-xs font-semibold uppercase tracking-widest">
                    Close
                  </span>
                </button>
              </div>
            </div>

            {/* MAIN OVERLAY BODY: Left Vertical Dot Brand + Vertical Luminous Line + Right Menu Items with Icons */}
            <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto flex flex-row items-stretch min-h-0 px-2 sm:px-6 lg:px-10 py-4 sm:py-6">
              
              {/* 1. LEFT STRIP: Bottom-to-Top Dot-Animated "ZAVYORA TECH" */}
              <div className="w-[64px] sm:w-[104px] md:w-[136px] lg:w-[175px] shrink-0 h-full flex items-center justify-center">
                <VerticalDotBrand text="ZAVYORA TECH" />
              </div>

              {/* 2. MIDDLE VERTICAL LUMINOUS DIVIDER LINE */}
              <div className="relative flex items-center justify-center px-2.5 sm:px-5 lg:px-8 shrink-0" aria-hidden="true">
                <motion.div
                  initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  exit={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-[1.5px] sm:w-[2px] h-full origin-bottom bg-gradient-to-b from-transparent via-[#00A7E1] to-transparent shadow-[0_0_16px_rgba(0,229,255,0.65)]"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-24 rounded-full bg-[#00E5FF] shadow-[0_0_20px_#00E5FF]" />
                </motion.div>
              </div>

              {/* 3. RIGHT AREA: All Navigation Icons + Menu Names */}
              <div className="flex-1 min-w-0 h-full flex flex-col justify-between overflow-y-auto py-1 sm:py-3 pr-1 sm:pr-2">
                <nav aria-label="Primary" className="my-auto w-full">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3.5 lg:gap-4 w-full">
                    {navItems.map((item, idx) => {
                      const isActive = location.pathname === item.path;
                      const IconComp = item.icon;

                      return (
                        <motion.li
                          key={item.path}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.045,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={idx === navItems.length - 1 ? 'md:col-span-2' : ''}
                        >
                          <Link
                            to={item.path}
                            onClick={handleClose}
                            aria-current={isActive ? 'page' : undefined}
                            className={`group relative flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 lg:p-5 rounded-2xl transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                              isActive
                                ? 'glassy-card border-[#00E5FF]/60 shadow-[0_0_28px_rgba(0,167,225,0.22)]'
                                : 'bg-slate-900/45 border-slate-800/75 hover:border-[#00A7E1]/50 hover:bg-slate-900/80'
                            }`}
                          >
                            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                              {/* Menu Item Icon Badge */}
                              <div
                                className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                                  isActive
                                    ? 'bg-[#00A7E1]/20 border-[#00E5FF]/60 text-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.3)]'
                                    : 'bg-slate-950/80 border-slate-800 text-slate-300 group-hover:border-[#00A7E1]/50 group-hover:text-[#00E5FF] group-hover:scale-105'
                                }`}
                              >
                                <IconComp className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                              </div>

                              {/* Menu Item Name & Subtle Subtitle */}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] sm:text-xs text-[#00A7E1] font-bold">
                                    0{idx + 1}
                                  </span>
                                  <span
                                    className={`font-varino text-sm sm:text-lg lg:text-xl tracking-wide truncate transition-colors ${
                                      isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                                    }`}
                                  >
                                    {item.name}
                                  </span>
                                </div>
                                <p className="text-[11px] sm:text-xs text-slate-400 truncate mt-0.5 hidden sm:block">
                                  {item.desc}
                                </p>
                              </div>
                            </div>

                            {/* Active Badge / Hover Arrow */}
                            <div className="flex items-center gap-2 shrink-0">
                              {isActive && (
                                <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#00A7E1]/20 border border-[#00E5FF]/40 text-[#00E5FF]">
                                  Active
                                </span>
                              )}
                              <ArrowRight
                                className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ${
                                  isActive
                                    ? 'text-[#00E5FF] translate-x-0.5'
                                    : 'text-slate-600 group-hover:text-[#00E5FF] group-hover:translate-x-1'
                                }`}
                                aria-hidden="true"
                              />
                            </div>
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Bottom Studio Quick Info & Social Icons Strip */}
                <div className="mt-5 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 shrink-0">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px]">
                    <a href="mailto:info@zavyoratech.com" className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors">
                      <Mail className="w-3.5 h-3.5 text-[#00A7E1]" aria-hidden="true" />
                      <span>info@zavyoratech.com</span>
                    </a>
                    <a href="tel:03291525284" className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors">
                      <Phone className="w-3.5 h-3.5 text-[#00A7E1]" aria-hidden="true" />
                      <span>+92 329 1525284</span>
                    </a>
                    <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-[#00A7E1]" aria-hidden="true" />
                      <span>Rehman Plaza, University Road, Sargodha</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {socials.map((soc) => {
                      const SocIcon = soc.icon;
                      return (
                        <a
                          key={soc.name}
                          href={soc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={soc.name}
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#00A7E1]/60 hover:bg-[#00A7E1]/15 transition-all"
                        >
                          <SocIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
