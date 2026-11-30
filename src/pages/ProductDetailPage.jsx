import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Shield, Zap, 
  ExternalLink, Server, Bot, Activity, Layers, Terminal, Sparkles 
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

export default function ProductDetailPage() {
  const { id } = useParams();

  const productsDatabase = {
    'aetherflow': {
      name: "AetherFlow OS",
      badge: "ENTERPRISE SAAS",
      tagline: "Autonomous Multi-Cloud Kubernetes Orchestrator",
      overview: "AetherFlow OS is a centralized cloud telemetry and automated failover control plane designed for high-concurrency microservice architectures. It delivers zero-trust security meshes, sub-second edge deployment pipelines, and intelligent multi-region database sharding across AWS, GCP, and Azure.",
      architecture: "Engineered in high-performance Go, eBPF kernel probes, and gRPC streaming pipelines. AetherFlow detects network latency regressions at the microsecond level and initiates automated BGP failover without disconnecting live WebSockets or in-flight HTTP/2 streams.",
      metrics: [
        { label: "Sustained Throughput", val: "10M+ req/sec", sub: "Load tested at planet scale" },
        { label: "P99 Edge Latency", val: "<12ms", sub: "Global anycast routing" },
        { label: "High Availability SLA", val: "99.999%", sub: "Guaranteed enterprise uptime" },
        { label: "Annual Cloud Savings", val: "38%", sub: "Automated pod harvesting" }
      ],
      features: [
        "Multi-cloud automated traffic failover across AWS, Google Cloud, and Azure",
        "Zero-trust mTLS microservice mesh with real-time distributed audit logs",
        "One-click blue-green canary deployment rollouts with automated rollbacks",
        "Dynamic cost optimization & automatic resource pod harvesting",
        "Centralized Prometheus and OpenTelemetry distributed trace indexing"
      ],
      techStack: ["Go", "Kubernetes", "Next.js", "gRPC", "eBPF", "Grafana", "Docker", "Terraform"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
      accent: "#00A7E1"
    },
    'neuracortex': {
      name: "NeuraCortex AI",
      badge: "AGENTIC AI PLATFORM",
      tagline: "Enterprise Multi-Agent Cognitive Automation Engine",
      overview: "NeuraCortex AI is an autonomous reasoning infrastructure built for financial institutions, legal firms, and global healthcare enterprises. It orchestrates collaborative LLM agent graphs with real-time verification and citation tracking.",
      architecture: "Constructed upon isolated LangGraph reasoning nodes, distributed Pinecone vector embeddings, and PyTorch fine-tuned model clusters. Supports strict air-gapped on-premise deployments.",
      metrics: [
        { label: "Reasoning Accuracy", val: "99.7%", sub: "Benchmarked against legal corpus" },
        { label: "Vector Search Index", val: "<15ms", sub: "Million-document hybrid RAG" },
        { label: "Operational Hours Saved", val: "85%", sub: "Report synthesis automation" },
        { label: "Compliance Standard", val: "SOC-2 Type II", sub: "HIPAA & GDPR aligned" }
      ],
      features: [
        "Enterprise RAG vector pipeline with hybrid reranking and BM25 synthesis",
        "Multi-agent collaborative reasoning graph with human-in-the-loop overrides",
        "Air-gapped on-premise model weights deployment option",
        "Real-time citation tracking linking generated outputs directly to source files"
      ],
      techStack: ["Python", "PyTorch", "FastAPI", "Pinecone", "LangGraph", "Docker", "React", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85",
      accent: "#6366F1"
    },
    'vaultpay': {
      name: "VaultPay Ledger",
      badge: "FINTECH CORE INFRA",
      tagline: "High-Throughput Sub-Second Payment & Billing Terminal",
      overview: "VaultPay Ledger is a distributed multi-currency ledger and programmatic metered billing engine designed for cross-border subscription commerce, banking rails, and DeFi liquidity clearing.",
      architecture: "Utilizes event-sourced CQRS ledger design backed by Apache Kafka, Redis cluster caching, and CockroachDB distributed SQL. Guarantees zero duplicate transactions and sub-second settling.",
      metrics: [
        { label: "Settlement Speed", val: "<150ms", sub: "Global multi-currency rails" },
        { label: "Fraud Mitigation Rate", val: "99.98%", sub: "Real-time AI behavioral screening" },
        { label: "Zero Discrepancy", val: "100%", sub: "Double-entry bookkeeping math" },
        { label: "Daily Volume Tested", val: "$50M+", sub: "Stress tested concurrency" }
      ],
      features: [
        "Event-sourced immutable double-entry transaction database",
        "Autonomous multi-tax calculation across 140+ international jurisdictions",
        "Plug-and-play SDKs for iOS, Android, React, Node.js, and Python",
        "Real-time fraud screening ML models analyzing cardholder behavior"
      ],
      techStack: ["Node.js", "Flutter", "PostgreSQL", "Kafka", "Redis", "Stripe API", "AWS KMS"],
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=85",
      accent: "#10B981"
    },
    'omnisync': {
      name: "OmniSync Studio",
      badge: "COLLABORATIVE CANVAS",
      tagline: "Real-Time 120 FPS Infinite Canvas for System Architects",
      overview: "OmniSync Studio is an infinite collaborative design canvas for software teams, systems engineers, and cloud architects to draft microservice topologies, database ERDs, and network architectures.",
      architecture: "Built with Rust compiled to WebAssembly threads running WebGL/WebGPU shaders, synchronized via conflict-free replicated data types (CRDTs) over low-latency binary WebSockets.",
      metrics: [
        { label: "Frame Rate", val: "120 FPS", sub: "Hardware accelerated canvas" },
        { label: "Canvas Element Capacity", val: "500k+", sub: "Zero UI stuttering" },
        { label: "Sync Latency", val: "<8ms", sub: "P2P WebRTC data channels" },
        { label: "Export Capabilities", val: "Terraform / SVG", sub: "Direct infrastructure code" }
      ],
      features: [
        "Hardware-accelerated infinite canvas with zero lag across complex diagrams",
        "Real-time multiplayer cursor synchronization with CRDT conflict resolution",
        "Export architectural diagrams directly into executable Terraform & Docker files",
        "End-to-end encrypted room channels with granular RBAC permissions"
      ],
      techStack: ["Rust", "WebAssembly", "WebGL", "TypeScript", "React", "WebSockets", "CRDT"],
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=85",
      accent: "#00E5FF"
    }
  };

  const product = productsDatabase[id?.toLowerCase()] || productsDatabase['aetherflow'];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Header */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-20 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-50"
          style={{ backgroundImage: `url('${product.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/90 pointer-events-none" />
        <div 
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[850px] h-[360px] rounded-full blur-[140px] pointer-events-none opacity-30"
          style={{ backgroundColor: product.accent }}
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

        <div 
          className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md border"
          style={{ 
            backgroundColor: `${product.accent}20`,
            borderColor: `${product.accent}50`,
            color: product.accent
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{product.badge}</span>
        </div>

        <h1 className="relative z-10 font-varino text-[32px] sm:text-[46px] lg:text-[60px] alright-title-gradient uppercase tracking-wide mb-4 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          {product.name}
        </h1>

        <p className="relative z-10 text-base sm:text-xl text-slate-200 font-light max-w-3xl leading-relaxed drop-shadow-md mb-8">
          {product.tagline}
        </p>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#00A7E1]/30 hover:scale-105 transition-all"
          >
            <span>Request Enterprise Access</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a 
            href="#specs" 
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900/90 border border-slate-800 text-white text-xs font-mono uppercase tracking-wider hover:border-[#00A7E1] transition-all"
          >
            <span>Architecture Specs</span>
          </a>
        </div>
      </section>

      {/* Main Details Body */}
      <div id="specs" className="relative z-10 w-full max-w-7xl mx-auto px-[2%] py-16 flex flex-col gap-14">
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {product.metrics.map((m) => (
            <div key={m.label} className="p-6 rounded-3xl glassy-card border border-slate-800/80 flex flex-col">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">{m.label}</span>
              <span className="text-3xl sm:text-4xl font-bold text-white mb-1.5" style={{ color: product.accent }}>
                {m.val}
              </span>
              <span className="text-xs text-slate-400 font-light">{m.sub}</span>
            </div>
          ))}
        </div>

        {/* Overview & Architecture Deep-Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: product.accent }} />
                Executive Overview
              </h2>
              <p className="text-slate-300 font-light leading-relaxed mb-6">
                {product.overview}
              </p>
              <h3 className="text-lg font-bold text-white mb-3">Core Technical Architecture</h3>
              <p className="text-slate-300 font-light leading-relaxed">
                {product.architecture}
              </p>
            </div>

            {/* Key Capabilities */}
            <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
              <h2 className="text-xl font-bold text-white mb-6">Key Engineering Capabilities</h2>
              <div className="flex flex-col gap-4">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: product.accent }} />
                    <span className="text-sm text-slate-200 font-light leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Tech Stack & Preview */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-[32px] overflow-hidden border border-slate-800 shadow-2xl">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-64 object-cover" 
              />
            </div>

            <div className="p-8 rounded-[32px] glassy-card border border-slate-800/80">
              <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00E5FF]" />
                Technical Stack & Tooling
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct CTA Card */}
            <div className="p-8 rounded-[32px] glassy-card border border-[#00A7E1]/40 bg-gradient-to-br from-[#00A7E1]/10 to-transparent flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white">Deploy {product.name} in Your Infrastructure</h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Connect with our core platform engineering team for a dedicated sandbox environment and custom proof-of-concept deployment.
              </p>
              <Link
                to="/contact"
                className="w-full py-3 rounded-xl bg-[#00A7E1] hover:bg-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-2"
              >
                <span>Contact Engineering Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      <SectionDivider accent={product.accent} height={48} />
    </div>
  );
}
