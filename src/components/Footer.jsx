import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Mail, Phone, MapPin, ArrowRight, Github, Linkedin, 
  Twitter, Instagram, Send, ShieldCheck, CheckCircle2, 
  Terminal, Globe, Sparkles 
} from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Zavyora', path: '/about' },
    { name: 'Services & Capabilities', path: '/services' },
    { name: 'Featured Projects', path: '/projects' },
    { name: 'Frequently Asked', path: '/faqs' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Web Development (Next.js)', path: '/services' },
    { name: 'Cross-Platform Mobile Apps', path: '/services' },
    { name: 'Generative AI & LLMs', path: '/services' },
    { name: 'UI/UX Design Systems', path: '/services' },
    { name: 'Digital Growth & SEO', path: '/services' },
    { name: 'Enterprise SaaS Labs', path: '/services' },
  ];

  const socials = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com', hoverColor: '#0077B5' },
    { name: 'Twitter / X', icon: Twitter, href: 'https://twitter.com', hoverColor: '#1DA1F2' },
    { name: 'GitHub', icon: Github, href: 'https://github.com', hoverColor: '#FFFFFF' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com', hoverColor: '#E4405F' },
  ];

  return (
    <footer id="site-footer" className="relative z-10 w-full bg-[#02050e] border-t border-slate-900/90 pt-20 pb-10 px-[2%] overflow-hidden">
      
      {/* Background Subtle Ambients */}
      <div className="absolute left-[20%] top-[-100px] w-[500px] h-[300px] bg-[#00A7E1]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute right-[15%] bottom-[50px] w-[600px] h-[300px] bg-indigo-600/5 rounded-full blur-[170px] pointer-events-none" />

      {/* Top CTA Banner inside Footer */}
      <div className="w-full max-w-7xl mx-auto mb-16 p-8 sm:p-12 rounded-[36px] glassy-card relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#00A7E1]/15 to-transparent pointer-events-none" />
        
        <div className="flex flex-col text-center lg:text-left z-10">
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-mono text-[#00A7E1] tracking-widest uppercase mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#00A7E1] animate-ping" />
            READY TO ELEVATE YOUR TECH?
          </div>
          <h3 className="font-varino text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
            Let's Architect Something Extraordinary.
          </h3>
          <p className="text-sm sm:text-base text-slate-300 font-light mt-2.5 max-w-xl">
            Book a discovery consultation and accelerate your digital transformation roadmap.
          </p>
        </div>

        <div className="flex flex-row flex-wrap sm:flex-nowrap items-center gap-4 z-10 w-full sm:w-auto shrink-0 justify-center lg:justify-end">
          <Link
            to="/contact"
            className="px-8 py-4 rounded-full glassy-btn-primary text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-[#00A7E1]/20"
          >
            <span className="relative z-10">Start a Project</span>
            <ArrowRight className="w-4 h-4 relative z-10" />
          </Link>
          <a
            href="tel:+923000000000"
            className="px-7 py-4 rounded-full glassy-btn-secondary text-slate-200 hover:text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[#00A7E1] relative z-10" />
            <span className="relative z-10">Schedule Call</span>
          </a>
        </div>
      </div>

      {/* Main 4-Column Footer Navigation */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-slate-900">
        
        {/* Column 1: Brand Info & Socials (Span 4) */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="mb-5">
            <Logo className="h-10" />
          </div>
          
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-6 max-w-sm">
            Zavyora Tech is a premier software company specializing in high-throughput cloud platforms, autonomous AI systems, and cross-platform native digital solutions.
          </p>

          {/* Contact Details */}
          <div className="flex flex-col gap-3.5 mb-6 text-sm text-slate-200 font-mono">
            <a href="mailto:info@zavyoratech.com" className="flex items-center gap-3 hover:text-[#00A7E1] transition-colors">
              <Mail className="w-4 h-4 text-[#00A7E1] shrink-0" />
              <span>info@zavyoratech.com</span>
            </a>
            <a href="tel:+9251000000" className="flex items-center gap-3 hover:text-[#00A7E1] transition-colors">
              <Phone className="w-4 h-4 text-[#00A7E1] shrink-0" />
              <span>+92 (51) 890-TECH</span>
            </a>
            <div className="flex items-center gap-3 text-slate-300">
              <MapPin className="w-4 h-4 text-[#00A7E1] shrink-0" />
              <span>Islamabad &bull; Global Remote Services</span>
            </div>
          </div>

          {/* Social Icons with Smooth Glow */}
          <div className="flex items-center gap-3">
            {socials.map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#00A7E1]/50 hover:bg-[#00A7E1]/10 transition-all cursor-pointer shadow-sm"
                  aria-label={soc.name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Navigation Links (Span 2) */}
        <div className="lg:col-span-2 flex flex-col">
          <h4 className="font-varino text-sm tracking-[0.2em] uppercase text-white font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A7E1]" />
            NAVIGATION
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm sm:text-base">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-slate-300 hover:text-[#00A7E1] transition-colors flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-[#00A7E1] transition-colors" />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Core Capabilities (Span 3) */}
        <div className="lg:col-span-3 flex flex-col">
          <h4 className="font-varino text-sm tracking-[0.2em] uppercase text-white font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A7E1]" />
            CAPABILITIES
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm sm:text-base">
            {serviceLinks.map((svc) => (
              <li key={svc.name}>
                <Link
                  to={svc.path}
                  className="text-slate-300 hover:text-[#00A7E1] transition-colors flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-[#00A7E1] transition-colors" />
                  <span>{svc.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter & System Status (Span 3) */}
        <div className="lg:col-span-3 flex flex-col">
          <h4 className="font-varino text-sm tracking-[0.2em] uppercase text-white font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A7E1]" />
            TECH RADAR
          </h4>
          <p className="text-sm text-slate-300 font-light mb-4 leading-relaxed">
            Subscribe to our quarterly tech insights on AI breakthroughs, cloud patterns, and software architecture.
          </p>

          {subscribed ? (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Subscribed to tech radar!</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your.work@company.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#00A7E1]" />
                <span>Join Radar</span>
              </button>
            </form>
          )}

          {/* Live System Uptime Indicator */}
          <div className="mt-6 p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-slate-200">SYSTEMS OPERATIONAL</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">99.99%</span>
          </div>
        </div>

      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="w-full max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <span>&copy; {new Date().getFullYear()} ZavyoraTech Systems Inc. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-200 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-200 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-200 transition-colors">Security Disclosures</a>
        </div>
      </div>

    </footer>
  );
}
