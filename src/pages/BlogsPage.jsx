import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Clock, Calendar, ArrowRight, User, Tag, 
  Search, Sparkles, TrendingUp, Cpu, Cloud, Smartphone, 
  Layers, Shield, ExternalLink, ChevronRight
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'AI & Machine Learning',
    'Cloud Architecture',
    'SaaS Engineering',
    'Mobile & Cross-Platform',
    'Cybersecurity & Web3'
  ];

  const featuredPost = {
    id: 'ai-agents-production-2025',
    title: 'Architecting Enterprise Multi-Agent Cognitive Systems for Sub-Second Reasoning',
    excerpt: 'How we engineer distributed LangGraph reasoning clusters, air-gapped vector pipelines, and hybrid reranking matrices capable of serving Fortune 500 decision automation at 10k req/sec.',
    category: 'AI & Machine Learning',
    readTime: '6 min read',
    date: 'Nov 26, 2024',
    author: {
      name: 'Haris Aziz',
      role: 'Chief Architect, Zavyora Tech',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80',
    tags: ['Agentic AI', 'Vector DB', 'Kubernetes', 'FastAPI']
  };

  const blogPosts = [
    {
      id: 'kubernetes-multi-cloud-orchestration',
      title: 'Zero-Downtime Multi-Cloud Kubernetes Orchestration Across AWS and GCP',
      excerpt: 'Detailed teardown of eBPF-driven service mesh, automated BGP routing, and cross-provider failover without dropping active WebSocket connections.',
      category: 'Cloud Architecture',
      readTime: '8 min read',
      date: 'Nov 20, 2024',
      author: {
        name: 'Zaryab Khan',
        role: 'DevOps Lead',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
      tags: ['Kubernetes', 'eBPF', 'Terraform', 'Multi-Cloud']
    },
    {
      id: 'fintech-subsecond-ledger-architecture',
      title: 'Designing High-Throughput Distributed Ledgers with Sub-Second Settling',
      excerpt: 'Explaining our event-driven CQRS ledger architecture handling multi-currency global transactions with zero reconciliation drift.',
      category: 'SaaS Engineering',
      readTime: '7 min read',
      date: 'Nov 14, 2024',
      author: {
        name: 'Ali Raza',
        role: 'Fintech Systems Engineer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
      tags: ['Fintech', 'Go', 'PostgreSQL', 'Kafka']
    },
    {
      id: 'nextjs-15-enterprise-performance',
      title: 'Next.js 15 Partial Prerendering and Server Actions at Enterprise Scale',
      excerpt: 'Optimizing LCP and INP across million-page digital commerce storefronts using edge streaming, micro-caching, and dynamic segment boundaries.',
      category: 'SaaS Engineering',
      readTime: '5 min read',
      date: 'Nov 08, 2024',
      author: {
        name: 'Hamza Sheikh',
        role: 'Frontend Principal',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      tags: ['Next.js', 'React 19', 'Performance', 'Vercel']
    },
    {
      id: 'flutter-offline-first-mobile-sync',
      title: 'Offline-First Mobile Architecture: SQLite Vector Sync with CRDT Protocols',
      excerpt: 'Solving asynchronous conflict resolution in mobile applications deployed in bandwidth-constrained and enterprise remote field setups.',
      category: 'Mobile & Cross-Platform',
      readTime: '6 min read',
      date: 'Oct 30, 2024',
      author: {
        name: 'Usman Farooq',
        role: 'Mobile Solutions Lead',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      tags: ['Flutter', 'CRDT', 'SQLite', 'Mobile']
    },
    {
      id: 'zerotrust-soc2-compliance-automation',
      title: 'Automated SOC-2 Type II Compliance for Cloud-Native SaaS Deployments',
      excerpt: 'Continuous compliance pipelines using Open Policy Agent (OPA), AWS CloudTrail streaming, and automated ephemeral credential rotation.',
      category: 'Cybersecurity & Web3',
      readTime: '9 min read',
      date: 'Oct 22, 2024',
      author: {
        name: 'Zaryab Khan',
        role: 'DevOps & Security',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      tags: ['Zero Trust', 'SOC-2', 'OPA', 'Security']
    },
    {
      id: 'webassembly-rust-canvas-acceleration',
      title: 'Accelerating Browser CAD and 3D Canvases with Rust and WebAssembly',
      excerpt: 'Achieving locked 120 FPS WebGL rendering of complex architectural models by shifting computational geometry to Rust compiled WASM threads.',
      category: 'SaaS Engineering',
      readTime: '7 min read',
      date: 'Oct 15, 2024',
      author: {
        name: 'Ali Raza',
        role: 'Core Systems Engineer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      tags: ['Rust', 'WebAssembly', 'WebGL', 'Three.js']
    }
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full flex flex-col items-center">
      {/* Page Hero Header */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-20 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        {/* Ambient Dark Tech Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-60"
          style={{ backgroundImage: `url('/assets/hero_blogs.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-[#030712]/85 pointer-events-none" />
        <div className="absolute inset-0 bg-[#001026]/40 pointer-events-none" />
        
        {/* Ambient Cyan Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[850px] h-[360px] bg-[#00A7E1]/25 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1]/50 text-[#00E5FF] text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md shadow-lg shadow-[#00A7E1]/10">
          <BookOpen className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>TECH INSIGHTS & ENGINEERING</span>
        </div>

        {/* Varino Metallic Title */}
        <h1 className="relative z-10 font-varino text-[32px] sm:text-[48px] lg:text-[64px] xl:text-[72px] alright-title-gradient uppercase tracking-wide mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          ZAVYORA BLOGS
        </h1>

        <p className="relative z-10 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-3xl leading-relaxed drop-shadow-md">
          Deep dives into modern agentic AI architectures, cloud-native Kubernetes orchestrations, fintech infrastructure, and high-performance engineering from the Zavyora Tech team.
        </p>

        {/* Search Bar */}
        <div className="relative z-10 mt-8 w-full max-w-xl">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search engineering articles, topics, tech stack..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-slate-900/90 border border-slate-800 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#00A7E1] focus:ring-2 focus:ring-[#00A7E1]/20 transition-all shadow-xl backdrop-blur-md"
            />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-[2%] py-16">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 ${
                  isSelected 
                    ? 'bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold shadow-lg shadow-[#00A7E1]/25 scale-105'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800/80'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Editorial Post (when no search or "All" is active) */}
        {selectedCategory === 'All' && !searchQuery && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 rounded-[32px] p-8 sm:p-10 glassy-card border border-[#00A7E1]/30 hover:border-[#00A7E1]/60 transition-all duration-300 relative overflow-hidden group shadow-2xl shadow-black/80"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A7E1]/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#00A7E1]/20 transition-all" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#00A7E1]/20 border border-[#00A7E1]/40 text-[#00E5FF] uppercase tracking-wider">
                      FEATURED ARTICLE
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                      <Clock className="w-3.5 h-3.5 text-[#00A7E1]" /> {featuredPost.readTime}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" /> {featuredPost.date}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug group-hover:text-[#00E5FF] transition-colors mb-4">
                    {featuredPost.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-300 font-mono">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <img 
                      src={featuredPost.author.avatar} 
                      alt={featuredPost.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#00A7E1]/40" 
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{featuredPost.author.name}</p>
                      <p className="text-xs text-slate-400">{featuredPost.author.role}</p>
                    </div>
                  </div>

                  <Link 
                    to={`/blogs/${featuredPost.id}`} 
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#00A7E1]/30 hover:scale-105 transition-all"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 h-[280px] sm:h-[340px] rounded-2xl overflow-hidden relative border border-slate-800 shadow-xl">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02050e]/90 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        )}

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPosts.map((post, idx) => (
              <motion.article 
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group rounded-3xl glassy-card border border-slate-800/80 hover:border-[#00A7E1]/50 flex flex-col justify-between overflow-hidden hover:shadow-2xl hover:shadow-[#00A7E1]/10 transition-all duration-300"
              >
                <div>
                  {/* Article Thumbnail */}
                  <div className="h-52 w-full overflow-hidden relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02050e] via-transparent to-transparent opacity-80" />
                    
                    {/* Category Tag */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#02050e]/90 backdrop-blur-md border border-[#00A7E1]/40 text-[#00E5FF]">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#00A7E1]" /> {post.readTime}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" /> {post.date}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug group-hover:text-[#00E5FF] transition-colors mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-sm text-slate-300 font-light leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/50 text-slate-400 font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer with Author & Read link */}
                <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-700" 
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-white leading-tight">{post.author.name}</p>
                      <p className="text-[10px] text-slate-400 leading-tight">{post.author.role}</p>
                    </div>
                  </div>

                  <Link 
                    to={`/blogs/${post.id}`} 
                    className="p-2 rounded-full bg-slate-800/80 group-hover:bg-[#00A7E1] text-slate-300 group-hover:text-slate-950 transition-all duration-200"
                    title="Read article"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* If no search results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center">
            <Search className="w-12 h-12 text-slate-600 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No engineering articles found</h3>
            <p className="text-sm text-slate-400 max-w-md">
              We couldn't find any articles matching "{searchQuery}". Try searching for another topic like "Kubernetes", "AI", or "Fintech".
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#00A7E1]/20 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-mono uppercase tracking-wider hover:bg-[#00A7E1]/30 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Luminous Section Divider */}
      <SectionDivider accent="#00A7E1" height={48} />
    </div>
  );
}
