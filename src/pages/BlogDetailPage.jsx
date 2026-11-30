import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, Clock, Calendar, Share2, 
  CheckCircle2, Sparkles, BookOpen, User, Tag, Terminal, Layers
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

export default function BlogDetailPage() {
  const { id } = useParams();

  const blogDatabase = {
    'ai-agents-production-2025': {
      title: 'Architecting Enterprise Multi-Agent Cognitive Systems for Sub-Second Reasoning',
      category: 'AI & Machine Learning',
      readTime: '6 min read',
      date: 'Nov 26, 2024',
      author: {
        name: 'Haris Aziz',
        role: 'Chief Architect, Zavyora Tech',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
      tags: ['Agentic AI', 'Vector DB', 'Kubernetes', 'FastAPI', 'LangGraph'],
      content: [
        {
          heading: "The Shift from Single-Prompt LLMs to Distributed Agent Graphs",
          paragraphs: [
            "In commercial enterprise environments, single prompt-and-response paradigms fall short when solving multi-variable operational challenges. Production AI requires persistent state machines, programmatic tool calling, and deterministic validation matrices.",
            "At Zavyora Tech, we structure cognitive architectures using LangGraph cyclical graphs where autonomous agents specialize in distinct domains—such as security telemetry auditing, vector semantic retrieval, and business logic execution."
          ]
        },
        {
          heading: "Optimizing Vector Retrieval with Hybrid Reranking",
          paragraphs: [
            "Pure dense vector embeddings frequently introduce semantic hallucination across specialized legal and fintech corpuses. To solve this, our vector infrastructure combines BM25 keyword frequency algorithms with reciprocal rank fusion (RRF) and Cohere cross-encoders.",
            "This achieves sub-15ms vector index lookups while elevating semantic precision to 99.7% across million-document corporate datastores."
          ]
        },
        {
          heading: "Air-Gapped Isolation and Sub-Second Execution",
          paragraphs: [
            "For defense, medical, and banking enterprises, data cannot traverse public LLM APIs. We orchestrate self-hosted model weights with TensorRT-LLM and vLLM inside isolated Kubernetes worker nodes, delivering sub-second token generation with zero external data egress."
          ]
        }
      ]
    },
    'kubernetes-multi-cloud-orchestration': {
      title: 'Zero-Downtime Multi-Cloud Kubernetes Orchestration Across AWS and GCP',
      category: 'Cloud Architecture',
      readTime: '8 min read',
      date: 'Nov 20, 2024',
      author: {
        name: 'Zaryab Khan',
        role: 'DevOps Lead, Zavyora Tech',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
      tags: ['Kubernetes', 'eBPF', 'Terraform', 'Multi-Cloud', 'BGP'],
      content: [
        {
          heading: "Overcoming Cross-Cloud Latency Barriers",
          paragraphs: [
            "Deploying distributed microservices across disparate cloud providers requires solving cross-region VPC peering bottlenecks, inconsistent ingress controllers, and DNS propagation lags.",
            "By deploying eBPF-driven kernel probes with Cilium mesh, we route traffic at the socket layer directly across AWS EKS and GCP GKE clusters without dropping active TCP connections."
          ]
        },
        {
          heading: "Autonomous Failover Without In-Flight Connection Loss",
          paragraphs: [
            "Our automated control plane continuously monitors latency telemetry. If an AWS availability zone suffers packet degradation, traffic seamlessly shifts to Google Cloud pods within 45 milliseconds, preserving active WebSocket sessions for fintech users."
          ]
        }
      ]
    }
  };

  const blog = blogDatabase[id] || blogDatabase['ai-agents-production-2025'];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Blog Hero Header */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-16 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-40"
          style={{ backgroundImage: `url('${blog.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/90 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[340px] bg-[#00A7E1]/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-4xl mx-auto flex items-center justify-start mb-6">
          <Link 
            to="/blogs"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono tracking-wider transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Blogs</span>
          </Link>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3 mb-5">
          <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF] uppercase tracking-wider">
            {blog.category}
          </span>
          <span className="text-xs text-slate-300 flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-[#00A7E1]" /> {blog.readTime}
          </span>
          <span className="text-xs text-slate-300 flex items-center gap-1.5 font-mono">
            <Calendar className="w-3.5 h-3.5 text-slate-500" /> {blog.date}
          </span>
        </div>

        <h1 className="relative z-10 text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight max-w-4xl mb-8 drop-shadow-md">
          {blog.title}
        </h1>

        {/* Author pill */}
        <div className="relative z-10 flex items-center gap-3 p-2 pl-3 pr-5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md">
          <img 
            src={blog.author.avatar} 
            alt={blog.author.name}
            className="w-9 h-9 rounded-full object-cover border border-[#00A7E1]/40" 
          />
          <div className="text-left text-xs">
            <p className="font-semibold text-white">{blog.author.name}</p>
            <p className="text-[10px] text-slate-400">{blog.author.role}</p>
          </div>
        </div>
      </section>

      {/* Main Blog Article Content */}
      <article className="relative z-10 w-full max-w-4xl mx-auto px-[2%] py-16 flex flex-col gap-10">
        
        {/* Featured Image */}
        <div className="rounded-[32px] overflow-hidden border border-slate-800 shadow-2xl h-80 sm:h-[450px]">
          <img 
            src={blog.image} 
            alt={blog.title}
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Paragraphs and Sections */}
        <div className="flex flex-col gap-8">
          {blog.content.map((sec, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base text-slate-300 font-light leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 mr-2">Tags:</span>
          {blog.tags.map(t => (
            <span key={t} className="text-xs px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-mono">
              #{t}
            </span>
          ))}
        </div>

        {/* CTA Footer Card */}
        <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-[#00A7E1]/40 bg-gradient-to-br from-[#00A7E1]/10 to-transparent flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Build High-Concurrency Tech with Zavyora</h3>
            <p className="text-sm text-slate-300 font-light">Schedule a 1-on-1 architecture discovery call with our principal engineers.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider shrink-0 hover:shadow-lg hover:shadow-[#00A7E1]/30 transition-all"
          >
            <span>Book Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      <SectionDivider accent="#00A7E1" height={48} />
    </div>
  );
}
