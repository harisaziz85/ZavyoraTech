import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, 
  Layers, Terminal, Globe, Calendar, Sparkles, ShieldCheck 
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

export default function ProjectDetailPage() {
  const { id } = useParams();

  const projectsDatabase = {
    '1': {
      title: 'AETHER CLOUD PLATFORM',
      subtitle: 'Enterprise SaaS / Infrastructure',
      client: 'CloudScale Global Inc.',
      timeline: '6 Months Deployment',
      overview: 'Autonomous multi-cloud orchestrator providing resilient edge failovers, real-time telemetry pipelines, and automated zero-trust security meshes across global distributed data centers.',
      challenge: 'The client faced frequent availability zone disruptions and high egress costs when shifting multi-region workloads between AWS and Google Cloud Platform.',
      solution: 'We engineered an autonomous eBPF-driven routing fabric with sub-second failover detection, automated BGP routing, and an intuitive Next.js control plane interface.',
      metrics: [
        { label: "Daily Event Stream", val: "10M+" },
        { label: "Failover Latency", val: "<45ms" },
        { label: "Cloud Egress Reduction", val: "42%" },
        { label: "Uptime SLA", val: "99.999%" }
      ],
      deliverables: [
        "Distributed eBPF microservice mesh with mTLS encryption",
        "Multi-cloud traffic failover daemon running on Go",
        "Real-time Grafana telemetry dashboard and OpenTelemetry tracer",
        "Terraform infrastructure-as-code modules for AWS and GCP"
      ],
      techStack: ['Next.js', 'Go', 'Kubernetes', 'GraphQL', 'Terraform', 'eBPF', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85',
      accent: '#00A7E1'
    },
    '2': {
      title: 'NEURAFLOW AGENTIC AI',
      subtitle: 'Cognitive AI / Machine Learning',
      client: 'Synthetix Intelligence',
      timeline: '4 Months R&D',
      overview: 'Enterprise-grade multi-agent reasoning architecture with custom RAG vector databases, low-latency reasoning engines, and automated workflows for Fortune 500 decision pipelines.',
      challenge: 'Legal and financial analysts were spending 80+ hours weekly manually cross-verifying contracts and risk disclosures with high risk of human error.',
      solution: 'We designed a multi-agent cognitive graph with hybrid vector reranking, BM25 keyword matching, and human-in-the-loop review overrides.',
      metrics: [
        { label: "Precision Rate", val: "99.4%" },
        { label: "Vector Search Index", val: "<15ms" },
        { label: "Time Saved Weekly", val: "85%" },
        { label: "Supported Document Types", val: "250+" }
      ],
      deliverables: [
        "LangGraph multi-agent cognitive orchestration pipeline",
        "Isolated vector database with hybrid BM25 and Cohere reranker",
        "Enterprise RBAC authorization layer with SOC-2 audit trails",
        "Full-featured React web console with citation navigation"
      ],
      techStack: ['PyTorch', 'FastAPI', 'Pinecone', 'React', 'LangGraph', 'Docker', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
      accent: '#6366F1'
    },
    '3': {
      title: 'PULSEPAY FINTECH SUITE',
      subtitle: 'Mobile / Cross-Platform Rails',
      client: 'Veloce Banking Group',
      timeline: '8 Months End-to-End',
      overview: 'Next-generation biometric payment terminal and cross-platform mobile application with sub-second ledger settlement and interactive fraud prevention.',
      challenge: 'Traditional payment rails suffered high transaction decline rates and slow settlement times during peak shopping holidays.',
      solution: 'We architected an event-sourced distributed CQRS transaction ledger with real-time biometric verification and offline-first SQLite synchronization.',
      metrics: [
        { label: "Settlement Speed", val: "<150ms" },
        { label: "Fraud Detection", val: "99.98%" },
        { label: "Peak TPS Handled", val: "12,000" },
        { label: "App Store Rating", val: "4.9 / 5.0" }
      ],
      deliverables: [
        "Cross-platform Flutter mobile app for iOS & Android",
        "Sub-second event-driven ledger on Apache Kafka and Node.js",
        "PCI-DSS compliant biometric payment gateway integration",
        "Admin risk management console with real-time transaction telemetry"
      ],
      techStack: ['Flutter', 'Node.js', 'Stripe', 'Redis', 'PostgreSQL', 'Kafka', 'Docker'],
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=85',
      accent: '#10B981'
    }
  };

  const project = projectsDatabase[id] || projectsDatabase['1'];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Project Hero Header */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-16 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-40"
          style={{ backgroundImage: `url('${project.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/90 pointer-events-none" />
        <div 
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[340px] rounded-full blur-[140px] pointer-events-none opacity-30"
          style={{ backgroundColor: project.accent }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-start mb-6">
          <Link 
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono tracking-wider transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Work & Products</span>
          </Link>
        </div>

        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF] text-xs font-mono uppercase tracking-widest mb-4 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CASE STUDY SHOWCASE</span>
        </div>

        <h1 className="relative z-10 font-varino text-[28px] sm:text-[42px] lg:text-[54px] alright-title-gradient uppercase tracking-wide mb-4 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          {project.title}
        </h1>

        <p className="relative z-10 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-2xl leading-relaxed drop-shadow-md mb-8">
          {project.subtitle}
        </p>

        {/* Project Meta Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-300 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
          <div><span className="text-slate-500 uppercase mr-1">Client:</span> <span className="text-white font-bold">{project.client}</span></div>
          <div>•</div>
          <div><span className="text-slate-500 uppercase mr-1">Timeline:</span> <span className="text-[#00E5FF] font-bold">{project.timeline}</span></div>
          <div>•</div>
          <div><span className="text-slate-500 uppercase mr-1">Category:</span> <span className="text-white font-bold">{project.subtitle}</span></div>
        </div>
      </section>

      {/* Main Project Details */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-[2%] py-16 flex flex-col gap-12">
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {project.metrics.map(m => (
            <div key={m.label} className="p-6 rounded-3xl glassy-card border border-slate-800/80 flex flex-col">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">{m.label}</span>
              <span className="text-3xl sm:text-4xl font-bold text-white mb-1" style={{ color: project.accent }}>
                {m.val}
              </span>
            </div>
          ))}
        </div>

        {/* Challenge & Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
              <h2 className="text-2xl font-bold text-white mb-4">Project Overview</h2>
              <p className="text-slate-300 font-light leading-relaxed mb-8">
                {project.overview}
              </p>

              <h3 className="text-xl font-bold text-white mb-3">The Architectural Challenge</h3>
              <p className="text-slate-300 font-light leading-relaxed mb-8">
                {project.challenge}
              </p>

              <h3 className="text-xl font-bold text-white mb-3">Our Engineering Solution</h3>
              <p className="text-slate-300 font-light leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Deliverables */}
            <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
              <h2 className="text-xl font-bold text-white mb-6">Key Engineering Deliverables</h2>
              <div className="flex flex-col gap-4">
                {project.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: project.accent }} />
                    <span className="text-sm text-slate-200 font-light leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image Preview & Tech Stack */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="rounded-[32px] overflow-hidden border border-slate-800 shadow-2xl">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-72 object-cover" 
              />
            </div>

            <div className="p-8 rounded-[32px] glassy-card border border-slate-800/80">
              <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00E5FF]" />
                Technology Stack Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map(t => (
                  <span key={t} className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-8 rounded-[32px] glassy-card border border-[#00A7E1]/40 bg-gradient-to-br from-[#00A7E1]/10 to-transparent flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white">Have a Similar System in Mind?</h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                We can architect, build, and deploy an enterprise-grade platform tailored specifically to your organization's roadmap.
              </p>
              <Link
                to="/contact"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-2 hover:shadow-lg hover:shadow-[#00A7E1]/20"
              >
                <span>Initiate Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      <SectionDivider accent={project.accent} height={48} />
    </div>
  );
}
