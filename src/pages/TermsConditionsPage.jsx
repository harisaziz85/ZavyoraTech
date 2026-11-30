import React from 'react';
import { motion } from 'framer-motion';
import { FileCode, CheckCircle2, AlertCircle, Scale, Shield, ArrowRight, Sparkles, Terminal } from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

export default function TermsConditionsPage() {
  const terms = [
    {
      icon: Scale,
      title: "1. Agreement to Terms",
      content: "By accessing or engaging with Zavyora Tech's websites, digital assets, cloud products, or custom software development services, you enter into a legally binding agreement governed by these Terms & Conditions. If you disagree with any portion of these provisions, you must terminate use immediately."
    },
    {
      icon: FileCode,
      title: "2. Intellectual Property & Code Deliverables",
      content: "Unless explicitly stated otherwise in a separate Master Services Agreement (MSA) or Statement of Work (SOW), all pre-existing architectural libraries, internal tooling, proprietary algorithms, and brand collateral remain the exclusive intellectual property of Zavyora Tech. Client-specific custom deliverables and source code will be assigned upon full settlement of contracted compensation."
    },
    {
      icon: Shield,
      title: "3. Service Provisioning & Performance Warranty",
      content: "Zavyora Tech undertakes software engineering, artificial intelligence model integration, and cloud architecture engagements following current industry best practices. We deliver our work with defined warranty milestones, providing scheduled bug mitigation and performance optimization within the scope designated in client agreements."
    },
    {
      icon: Terminal,
      title: "4. Permitted Use & Prohibited Conduct",
      content: "You agree not to decompile, reverse-engineer, inject hostile payloads, launch distributed denial-of-service (DDoS) vectors, or utilize our proprietary cloud infrastructure for unlawful operations, data harvesting, or infringing upon third-party rights."
    },
    {
      icon: AlertCircle,
      title: "5. Limitation of Liability",
      content: "In no scenario shall Zavyora Tech, its principals, engineers, or affiliates be liable for indirect, incidental, punitive, or consequential losses (including system downtime, business interruption, or lost profits) arising from third-party vendor downtime, unauthorized cloud disruptions, or unforeseen edge network outages beyond reasonable commercial control."
    },
    {
      icon: CheckCircle2,
      title: "6. Jurisdiction & Dispute Resolution",
      content: "These Terms and any dispute originating from client engagements are governed by commercial arbitration frameworks and applicable laws. In the event of disputes, both parties agree to first seek good-faith technical negotiation before pursuing formal legal arbitration. For contract clarifications, reach legal@zavyoratech.com."
    }
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Header Banner */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-20 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-40"
          style={{ backgroundImage: `url('/assets/hero_about.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/80 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#00A7E1]/20 rounded-full blur-[140px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF] text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md shadow-lg shadow-[#00A7E1]/10"
        >
          <Scale className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>LEGAL FRAMEWORK</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10 font-varino text-[32px] sm:text-[48px] lg:text-[64px] alright-title-gradient uppercase tracking-wide mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
        >
          TERMS & CONDITIONS
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-2xl leading-relaxed drop-shadow-md"
        >
          Operating terms governing software development partnerships, platform licensing, and architectural consulting services with Zavyora Tech.
        </motion.p>

        <div className="relative z-10 mt-4 text-xs font-mono text-[#00E5FF]/80">
          Effective Date: November 2024 • Version 2.4
        </div>
      </section>

      {/* Main Content Articles */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-[2%] py-16 flex flex-col gap-8">
        {terms.map((term, idx) => {
          const Icon = term.icon;
          return (
            <motion.div
              key={term.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80 hover:border-[#00A7E1]/40 transition-all duration-300 relative overflow-hidden group shadow-xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00A7E1]/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-[#00A7E1]/10 transition-all" />

              <div className="flex items-start gap-5 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#00A7E1]/15 border border-[#00A7E1]/40 flex items-center justify-center shrink-0 shadow-lg shadow-[#00A7E1]/10 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6 text-[#00E5FF]" />
                </div>

                <div className="flex flex-col">
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#00E5FF] transition-colors">
                    {term.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    {term.content}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <SectionDivider accent="#00A7E1" height={48} />
    </div>
  );
}
