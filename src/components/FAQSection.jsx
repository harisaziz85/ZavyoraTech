import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Plus, Minus, HelpCircle, Sparkles, MessageSquare, 
  ArrowRight, ShieldCheck, Zap, Code2, Users2 
} from 'lucide-react';

/**
 * Enterprise Software House FAQ Section
 * Features:
 * - High-tech dark aesthetic with electric cyan highlights (#00A7E1).
 * - Category filter pills for easy categorization.
 * - Smooth Framer Motion accordion expandable items with active glass border glow.
 * - Software house specific questions (Engagement models, IP ownership, Tech Stack, Timelines, Security).
 * - Direct "Still have questions? Chat with our team" CTA banner.
 */
export default function FAQSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedId, setExpandedId] = useState(0); // Open first item by default

  const categories = [
    { id: 'all', label: 'All Queries' },
    { id: 'engagement', label: 'Engagement & Pricing' },
    { id: 'architecture', label: 'Tech Stack & Systems' },
    { id: 'delivery', label: 'Delivery & Security' },
  ];

  const faqs = [
    {
      id: 0,
      category: 'engagement',
      question: "What engagement models do you offer for software development?",
      answer: "We provide three flexible engagement models tailored to your project requirements: 1) Dedicated Project Squads (full cross-functional teams integrated into your workflow), 2) Fixed-Scope Milestones (ideal for well-defined MVPs and platforms with agreed deliverables and timeline), and 3) Time & Materials / Staff Augmentation (scaling your in-house capabilities with senior niche developers on a monthly sprint basis).",
      tag: "Engagement"
    },
    {
      id: 1,
      category: 'architecture',
      question: "Who owns the Intellectual Property (IP) and source code?",
      answer: "You retain 100% full ownership of all source code, IP rights, architecture blueprints, design files, and database schemas created during the project. Upon project handover and milestone settlements, all repositories, cloud deployments, and credentials are fully transferred to your organization with zero vendor lock-in.",
      tag: "Legal & IP"
    },
    {
      id: 2,
      category: 'architecture',
      question: "Can you take over or modernize our existing legacy codebase?",
      answer: "Yes, absolutely. Our technical audit team conducts a comprehensive technical discovery including code quality benchmarks, security vulnerability assessments, and performance profiling. We can either incrementally refactor legacy architectures into microservices / modern Next.js/React frontends, or perform zero-downtime database and API migrations.",
      tag: "Modernization"
    },
    {
      id: 3,
      category: 'delivery',
      question: "What is your typical project delivery lifecycle and sprint rhythm?",
      answer: "We operate on strict 2-week Agile sprint cycles. Every sprint includes sprint planning, daily asynchronous or live standups, continuous CI/CD staging deployments for your review, and end-of-sprint retrospective demos. You get direct access to our project leads via private Slack/Discord channels and Jira/Linear boards for full transparency.",
      tag: "Agile Process"
    },
    {
      id: 4,
      category: 'delivery',
      question: "How do you ensure enterprise-grade security and data privacy?",
      answer: "Security is baked into our development lifecycle from Day 1. We enforce OWASP Top 10 security standards, automated static code analysis (SAST), end-to-end data encryption (AES-256 and TLS 1.3), role-based access control (RBAC), and SOC-2 / GDPR compliant infrastructure setups across AWS and GCP environments.",
      tag: "Security & QA"
    },
    {
      id: 5,
      category: 'engagement',
      question: "How quickly can you kick off a new software project?",
      answer: "For dedicated project teams or fixed-scope projects, we typically complete technical discovery, resource allocation, and sprint zero kickoff within 5 to 10 business days. For urgent staff augmentation, we can onboard vetted senior specialists into your stack in as little as 48 to 72 hours.",
      tag: "Kickoff"
    },
    {
      id: 6,
      category: 'architecture',
      question: "How do you handle post-launch maintenance and 24/7 SLA support?",
      answer: "We offer tiered post-launch warranty and SLA maintenance packages covering 24/7 uptime monitoring, serverless cloud scaling, emergency patch deployment, periodic security audits, and continuous feature roadmapping with guaranteed response times.",
      tag: "Support & SLA"
    }
  ];

  const filteredFaqs = activeTab === 'all' 
    ? faqs 
    : faqs.filter(f => f.category === activeTab);

  const toggleAccordion = (id) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center justify-center overflow-hidden border-t border-slate-900/80">
      
      {/* Background Ambient Lighting */}
      <div className="absolute left-[10%] top-[25%] w-[500px] h-[500px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[20%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header with Varino Font */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-12 select-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>GOT QUESTIONS?</span>
        </div>

        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[52px] alright-title-gradient uppercase tracking-wide mb-4">
          FREQUENTLY ASKED
        </h2>
        <p className="text-[14px] sm:text-[16px] text-slate-300 font-light max-w-2xl leading-relaxed">
          Everything you need to know about partnering with Zavyora Tech, our software development processes, IP ownership, and project delivery timelines.
        </p>
      </motion.div>

      {/* Category Pills Navigation Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-2.5 mb-12 z-10"
      >
        {categories.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-200 cursor-pointer select-none ${
                isActive
                  ? 'text-white font-bold'
                  : 'text-slate-300 hover:text-white bg-slate-900/60 border border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeFaqTab"
                  className="absolute inset-0 rounded-full bg-[#00A7E1] shadow-[0_0_20px_rgba(0,167,225,0.6)] border border-white/40 overflow-hidden"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-[48%] bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-full" />
                </motion.div>
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Accordion FAQ Container */}
      <div className="w-full max-w-4xl flex flex-col gap-4 mb-16">
        {filteredFaqs.map((faq, idx) => {
          const isExpanded = expandedId === faq.id;

          return (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                isExpanded 
                  ? 'bg-slate-900/80 border-[#00A7E1]/50 shadow-[0_0_25px_rgba(0,167,225,0.15)]' 
                  : 'bg-slate-900/40 border-slate-800/70 hover:border-slate-700/80'
              }`}
            >
              {/* Accordion Header / Question Button */}
              <button
                type="button"
                onClick={() => toggleAccordion(faq.id)}
                className="w-full p-6 sm:p-7 flex items-center justify-between text-left cursor-pointer gap-4 transition-colors select-none"
              >
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <span className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                    isExpanded ? 'bg-[#00A7E1] shadow-[0_0_10px_#00A7E1]' : 'bg-slate-600'
                  }`} />
                  <span className={`text-[15px] sm:text-[17px] font-semibold tracking-wide transition-colors ${
                    isExpanded ? 'text-white' : 'text-slate-200 group-hover:text-white'
                  }`}>
                    {faq.question}
                  </span>
                </div>

                {/* Animated Expand / Collapse Icon */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                  isExpanded 
                    ? 'bg-[#00A7E1] text-white border-cyan-300 shadow-[0_0_15px_rgba(0,167,225,0.5)] rotate-180' 
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}>
                  {isExpanded ? (
                    <Minus className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  )}
                </div>
              </button>

              {/* Accordion Body with Smooth AnimatePresence Height Transition */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-1 border-t border-slate-800/50">
                      <p className="text-sm sm:text-[15px] text-slate-300 font-light leading-relaxed mb-4">
                        {faq.answer}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#00A7E1]/10 text-[#00A7E1] border border-[#00A7E1]/20">
                          {faq.tag}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>

      {/* Bottom Contact Help Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl p-6 sm:p-8 rounded-3xl glassy-card border border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#00A7E1]/15 border border-[#00A7E1]/40 flex items-center justify-center text-[#00A7E1] shrink-0 shadow-[0_0_20px_rgba(0,167,225,0.3)]">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-white mb-0.5">
              Have a tailored technical inquiry?
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Speak directly with our technical advisors to discuss custom scoping and pricing.
            </p>
          </div>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glassy-btn-primary text-white font-medium text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="relative z-10">Contact Us</span>
          <ArrowRight className="w-4 h-4 relative z-10" />
        </Link>
      </motion.div>

    </section>
  );
}
