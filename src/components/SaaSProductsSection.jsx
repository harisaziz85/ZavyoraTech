import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Boxes, Sparkles, ArrowRight, CheckCircle2, Zap, Shield, 
  ExternalLink, Server, Bot, Activity, Layers, Terminal, ChevronRight
} from 'lucide-react';

export default function SaaSProductsSection() {
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = [
    {
      id: "aetherflow",
      name: "AetherFlow OS",
      badge: "ENTERPRISE SAAS",
      tagline: "Autonomous Multi-Cloud Kubernetes Orchestrator",
      description: "A centralized cloud telemetry and automated failover control plane. Features zero-trust security mesh, sub-second edge deployment pipelines, and intelligent multi-region database sharding.",
      metrics: [
        { label: "Sustained Throughput", val: "10M+ req/sec" },
        { label: "P99 Edge Latency", val: "<12ms" },
        { label: "High Availability SLA", val: "99.999%" }
      ],
      features: [
        "Multi-cloud automated traffic failover across AWS & GCP",
        "Zero-trust mTLS microservice mesh with real-time audit logs",
        "One-click blue-green canary deployment rollouts",
        "Automated cost optimization & unused pod harvesting"
      ],
      tech: ["Go", "Kubernetes", "Next.js", "gRPC", "eBPF", "Grafana"],
      previewImg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      accent: "#00A7E1"
    },
    {
      id: "neuracortex",
      name: "NeuraCortex AI",
      badge: "AGENTIC AI PLATFORM",
      tagline: "Enterprise Multi-Agent Cognitive Automation Engine",
      description: "Autonomous reasoning infrastructure for financial, legal, and operational institutions. Deploys custom RAG vector databases, real-time citation tracking, and secure isolated self-hosted LLM clusters.",
      metrics: [
        { label: "Reasoning Accuracy", val: "99.7%" },
        { label: "Vector Search Index", val: "<15ms" },
        { label: "Manual Hours Saved", val: "85%" }
      ],
      features: [
        "Enterprise RAG vector pipeline with hybrid reranking",
        "Multi-agent collaborative reasoning graph with human-in-the-loop",
        "Air-gapped on-premise model weights deployment option",
        "Strict SOC-2 Type II and HIPAA compliant data boundary"
      ],
      tech: ["Python", "PyTorch", "FastAPI", "Pinecone", "LangGraph", "Docker"],
      previewImg: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      accent: "#6366F1"
    },
    {
      id: "vaultpay",
      name: "VaultPay Ledger",
      badge: "FINTECH CORE INFRA",
      tagline: "High-Throughput Sub-Second Payment & Billing Terminal",
      description: "Distributed multi-currency ledger and programmatic metered billing engine. Built for global subscription platforms requiring real-time fraud mitigation and automated tax reconciliation.",
      metrics: [
        { label: "Settlement Speed", val: "<120ms" },
        { label: "Fraud Detection", val: "99.94%" },
        { label: "Global Currencies", val: "135+" }
      ],
      features: [
        "Real-time double-entry immutable ledger accounting",
        "Dynamic Stripe, Adyen & crypto rails routing with automated fallback",
        "AI-powered predictive chargeback and fraud mitigation",
        "Automated automated VAT/sales tax calculation across 48 jurisdictions"
      ],
      tech: ["Rust", "Node.js", "PostgreSQL", "Redis", "Stripe", "Kafka"],
      previewImg: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
      accent: "#00E5FF"
    },
    {
      id: "omnisync",
      name: "OmniSync Studio",
      badge: "COLLABORATIVE WORKSPACE",
      tagline: "Real-Time 60FPS Infinite Architecture Canvas",
      description: "High-performance collaborative visual diagramming tool built on WebAssembly and WebGL. Enables engineering teams to architect distributed systems, map telemetry, and simulate load in real time.",
      metrics: [
        { label: "Rendering Rate", val: "60 FPS" },
        { label: "Concurrent Nodes", val: "50,000+" },
        { label: "Sync Roundtrip", val: "<18ms" }
      ],
      features: [
        "Zero-latency multi-user presence cursor sync with WebSockets",
        "Live architectural topology simulator with packet loss modeling",
        "Export to Terraform, Kubernetes manifests & AWS CDK in one click",
        "Offline-first local CRDT database synchronization"
      ],
      tech: ["WebAssembly", "WebGL", "React", "Rust", "WebSockets", "Tailwind"],
      previewImg: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
      accent: "#10B981"
    }
  ];

  const active = products[selectedProduct];

  return (
    <section id="saas-products" className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-28 flex flex-col items-center bg-[#02050e] overflow-hidden">
      
      {/* Background Ambient Lighting */}
      <div className="absolute left-[5%] top-[20%] w-[550px] h-[550px] bg-[#00A7E1]/10 rounded-full blur-[190px] pointer-events-none" />
      <div className="absolute right-[5%] bottom-[20%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header with Varino font */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-16 select-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
          <Boxes className="w-3.5 h-3.5" />
          <span>PROPRIETARY SAAS ECOSYSTEM</span>
        </div>

        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[52px] alright-title-gradient uppercase tracking-wide mb-4">
          OUR SAAS PRODUCTS
        </h2>
        <p className="text-[14px] sm:text-[16px] text-slate-300 font-light max-w-2xl leading-relaxed">
          Battle-tested, enterprise-grade cloud software platforms designed and engineered in-house by Zavyora Tech.
        </p>
      </motion.div>

      {/* Product Selector Tabs */}
      <div className="w-full max-w-6xl flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
        {products.map((p, idx) => {
          const isSelected = selectedProduct === idx;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedProduct(idx)}
              className={`relative px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-[#00A7E1] to-[#008ec2] text-white shadow-lg shadow-[#00A7E1]/30 border border-white/30 scale-105'
                  : 'bg-slate-900/70 border border-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-slate-600'}`} />
              <span>{p.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Product Showcase Card */}
      <div className="w-full max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
            className="p-8 sm:p-12 rounded-[36px] glassy-card border border-slate-800/80 relative overflow-hidden shadow-2xl shadow-black/70 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Ambient accent inside card */}
            <div 
              className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-[140px] pointer-events-none opacity-20"
              style={{ backgroundColor: active.accent }}
            />

            {/* LEFT COLUMN: Details, Metrics, Features */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Badge Tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A7E1]/15 border border-[#00A7E1]/30 text-[#00E5FF] text-[11px] font-mono tracking-wider mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{active.badge}</span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-varino text-2xl sm:text-3xl text-white mb-2 leading-tight">
                  {active.name}
                </h3>
                <p className="text-sm font-semibold text-[#00A7E1] mb-4">
                  {active.tagline}
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-6">
                  {active.description}
                </p>

                {/* 3 Live Metric Counters */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 mb-6">
                  {active.metrics.map((m, i) => (
                    <div key={i} className="flex flex-col text-center">
                      <span className="font-varino text-sm sm:text-base font-bold text-white tracking-wide">
                        {m.val}
                      </span>
                      <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono mt-0.5">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Key Features Bullet List */}
                <div className="space-y-2.5 mb-6">
                  {active.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#00A7E1] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {active.tech.map((t, i) => (
                    <span 
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons: View Details & Visit Product */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-800/80">
                <Link
                  to={`/products/${active.id}`}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full glassy-btn-primary text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#00A7E1]/25 hover:scale-105 transition-all"
                >
                  <span className="relative z-10">View Details</span>
                  <ArrowRight className="w-4 h-4 relative z-10" />
                </Link>

                <a
                  href={`/products/${active.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full glassy-btn-secondary text-slate-200 hover:text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer hover:border-[#00A7E1]/60 transition-all"
                >
                  <span className="relative z-10">Visit Product</span>
                  <ExternalLink className="w-4 h-4 relative z-10 text-[#00E5FF]" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive High-Tech Live Visual Preview */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl p-1 bg-gradient-to-tr from-[#00A7E1]/40 via-purple-500/20 to-cyan-400/40 shadow-2xl overflow-hidden group">
                <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden bg-slate-950">
                  <img
                    src={active.previewImg}
                    alt={active.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* High-tech floating status pill inside preview */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-white font-mono">LIVE CLOUD PROD</span>
                    </div>
                    <span className="text-[#00E5FF] font-mono text-[11px]">API v2.4 Active</span>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
