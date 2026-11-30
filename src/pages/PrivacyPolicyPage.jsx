import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, Server, Globe, Sparkles } from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: ShieldCheck,
      title: "1. Overview & Commitment",
      content: "At Zavyora Tech, data privacy and algorithmic integrity are foundational principles. This Privacy Policy outlines how we collect, process, secure, and govern corporate and personal information when you access our digital websites, cloud platforms, and enterprise software engineering services."
    },
    {
      icon: Eye,
      title: "2. Information We Collect",
      content: "We collect information necessary to deliver high-performance software engineering solutions. This includes corporate contact details (name, business email, phone number, company name), project requirements submitted via inquiries, and automated technical telemetry (IP address, browser user-agent, session analytics) utilized strictly for performance optimization and cybersecurity."
    },
    {
      icon: Server,
      title: "3. Use of Data & Processing Boundaries",
      content: "Your data is strictly processed to: (a) facilitate architectural discovery and commercial proposals, (b) deliver client software builds and cloud deployments, (c) maintain platform reliability and prevent malicious intrusion, and (d) comply with statutory legal requirements. We do NOT monetize, broker, or sell client data to third parties under any circumstances."
    },
    {
      icon: Lock,
      title: "4. Enterprise-Grade Security & Encryption",
      content: "All data transiting Zavyora Tech platforms is guarded by TLS 1.3 cryptographic protocols with modern cipher suites. Stored information is encrypted at rest using AES-256 standards. Our cloud infrastructure adheres strictly to Zero-Trust architecture, ephemeral credential rotations, and isolated role-based access control (RBAC)."
    },
    {
      icon: Globe,
      title: "5. Cookies & Telemetry Policy",
      content: "We utilize essential first-party cookies and session storage mechanisms purely for site navigation, session state persistence, and performance telemetry. You can govern or disable cookies through your browser preferences without impairing basic access to our informational resources."
    },
    {
      icon: FileText,
      title: "6. Your Data Rights & Contact",
      content: "Depending on your jurisdiction (such as GDPR, CCPA, or localized enterprise regulations), you have rights to inspect, rectify, export, or request the deletion of your personal records. For inquiries or data subject access requests, reach our compliance office at privacy@zavyoratech.com or call +92 329 1525284."
    }
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Header Banner */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-20 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-40"
          style={{ backgroundImage: `url('/assets/hero_services.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/80 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#00A7E1]/20 rounded-full blur-[140px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF] text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md shadow-lg shadow-[#00A7E1]/10"
        >
          <Lock className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>LEGAL & COMPLIANCE</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10 font-varino text-[32px] sm:text-[48px] lg:text-[64px] alright-title-gradient uppercase tracking-wide mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
        >
          PRIVACY POLICY
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-2xl leading-relaxed drop-shadow-md"
        >
          How Zavyora Tech protects, governs, and respects your privacy across our digital infrastructure, client engagements, and software products.
        </motion.p>
        
        <div className="relative z-10 mt-4 text-xs font-mono text-[#00E5FF]/80">
          Last Updated: November 2024 • Version 2.4
        </div>
      </section>

      {/* Main Content Articles */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-[2%] py-16 flex flex-col gap-8">
        {sections.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <motion.div
              key={sec.title}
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
                    {sec.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    {sec.content}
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
