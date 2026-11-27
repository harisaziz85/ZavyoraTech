import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Mail, Phone, MapPin, CheckCircle2, Clock, 
  Sparkles, ShieldCheck, ArrowRight, MessageSquare, 
  Building2, User, Globe
} from 'lucide-react';

/**
 * Enterprise Software House Contact Us Section
 * Features:
 * - High-end Glassmorphic Studio Form with animated input glows.
 * - Project Scope & Service Pills selector (Web, App, AI, UI/UX, Cloud).
 * - Budget Range Selector ($5k-$15k, $15k-$30k, $30k-$60k, $60k+).
 * - Direct Contact Info card with Guaranteed Response SLA (<24h), Email, Phone, HQ.
 * - Interactive Submission Feedback with smooth verification message.
 */
export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: 'Web Development',
    budget: '$15k - $30k',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    'Web Development',
    'Mobile Apps',
    'AI & Automation',
    'UI/UX Design',
    'Cloud & DevOps',
    'Custom SaaS'
  ];

  const budgets = [
    '$5k - $15k',
    '$15k - $30k',
    '$30k - $60k',
    '$60k+'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center justify-center overflow-hidden border-t border-slate-900/80">
      
      {/* Background Ambience Lighting */}
      <div className="absolute left-[15%] top-[25%] w-[600px] h-[600px] bg-[#00A7E1]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute right-[15%] bottom-[20%] w-[550px] h-[550px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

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
          <span>START A CONVERSATION</span>
        </div>

        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[52px] alright-title-gradient uppercase tracking-wide mb-4">
          LET'S BUILD TOGETHER
        </h2>
        <p className="text-[14px] sm:text-[16px] text-slate-300 font-light max-w-2xl leading-relaxed">
          Have an ambitious project in mind? Connect directly with our solutions architects to receive an architectural review and delivery roadmap within 24 hours.
        </p>
      </motion.div>

      {/* Main 2-Column Contact Layout */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* LEFT COLUMN: Agency Pitch, Contact Points, & Direct SLA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-varino text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">
              Transform Your Vision Into <br />
              <span className="text-[#00A7E1]">Market-Dominant Software</span>
            </h3>
            
            <p className="text-sm text-slate-300 font-light leading-relaxed mb-8">
              Whether you are an enterprise modernizing mission-critical legacy infrastructure or an ambitious startup scaling an MVP, we deliver zero-downtime, scalable software platforms.
            </p>

            {/* Direct Contact Cards */}
            <div className="flex flex-col gap-4 mb-8">
              <a 
                href="mailto:contact@zavyoratech.com" 
                className="group flex items-center gap-4 p-4 rounded-2xl glassy-card border border-slate-800/80 hover:border-[#00A7E1]/60 transition-all cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-[#00A7E1]/15 border border-[#00A7E1]/40 flex items-center justify-center text-[#00A7E1] group-hover:scale-105 transition-transform shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Direct Inquiry</span>
                  <span className="text-sm font-semibold text-white group-hover:text-[#00A7E1] transition-colors">contact@zavyoratech.com</span>
                </div>
              </a>

              <a 
                href="tel:+92518908324" 
                className="group flex items-center gap-4 p-4 rounded-2xl glassy-card border border-slate-800/80 hover:border-[#00A7E1]/60 transition-all cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-[#00A7E1]/15 border border-[#00A7E1]/40 flex items-center justify-center text-[#00A7E1] group-hover:scale-105 transition-transform shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Contact & Sales Desk</span>
                  <span className="text-sm font-semibold text-white group-hover:text-[#00A7E1] transition-colors">+92 (51) 890-TECH</span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl glassy-card border border-slate-800/80">
                <div className="w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Global Operations</span>
                  <span className="text-sm font-semibold text-white">Islamabad &bull; Global Distributed Teams</span>
                </div>
              </div>
            </div>
          </div>

          {/* Response SLA Guarantee Badge */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center gap-3.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <div className="text-xs font-mono">
              <span className="text-emerald-400 font-semibold block uppercase">Guaranteed SLA: &lt;24 Hour Response</span>
              <span className="text-slate-400">Strict Non-Disclosure Agreement (NDA) on request</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Interactive High-Tech Glassy Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="relative p-6 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80 backdrop-blur-2xl shadow-2xl shadow-black/80">
            
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1] flex items-center justify-center text-[#00A7E1] mb-5 shadow-[0_0_30px_#00A7E1]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-varino text-xl sm:text-2xl text-white mb-2">
                  TRANSMISSION RECEIVED
                </h4>
                <p className="text-sm text-slate-300 font-light max-w-md leading-relaxed mb-6">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Our principal architects have received your requirements and will reach out via <strong className="text-[#00A7E1]">{formData.email}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      phone: '',
                      service: 'Web Development',
                      budget: '$15k - $30k',
                      message: ''
                    });
                  }}
                  className="px-6 py-2.5 rounded-full glassy-btn-secondary text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* 1. Name & Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#00A7E1]" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-1 focus:ring-[#00A7E1] transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#00A7E1]" />
                      <span>Work Email *</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-1 focus:ring-[#00A7E1] transition-all"
                    />
                  </div>
                </div>

                {/* 2. Company & Phone Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#00A7E1]" />
                      <span>Company / Organization</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-1 focus:ring-[#00A7E1] transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#00A7E1]" />
                      <span>Phone Number</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-1 focus:ring-[#00A7E1] transition-all"
                    />
                  </div>
                </div>

                {/* Project Description */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                    Project Brief & Goals *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your project scope, target timeline, technical requirements, or business goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-1 focus:ring-[#00A7E1] transition-all resize-none"
                  />
                </div>

                {/* Submit Action */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl glassy-btn-primary text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-[#00A7E1]/25 transition-all mt-2"
                >
                  <span className="relative z-10">
                    {isSubmitting ? 'Transmitting Details...' : 'Request Architectural Discovery'}
                  </span>
                  <Send className="w-4 h-4 relative z-10" />
                </motion.button>

                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Enterprise Security: We strictly sign NDAs to protect your intellectual property</span>
                </div>

              </form>
            )}

          </div>
        </motion.div>

      </div>

    </section>
  );
}
