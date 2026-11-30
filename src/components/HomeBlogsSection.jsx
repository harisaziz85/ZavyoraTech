import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Clock, Calendar, ArrowRight, ChevronLeft, ChevronRight, Sparkles 
} from 'lucide-react';

export default function HomeBlogsSection() {
  const scrollContainerRef = useRef(null);

  const blogPosts = [
    {
      id: 'ai-agents-production-2025',
      title: 'Architecting Enterprise Multi-Agent Cognitive Systems for Sub-Second Reasoning',
      excerpt: 'How we engineer distributed LangGraph reasoning clusters, air-gapped vector pipelines, and hybrid reranking matrices.',
      category: 'AI & Machine Learning',
      readTime: '6 min read',
      date: 'Nov 26, 2024',
      author: {
        name: 'Haris Aziz',
        role: 'Chief Architect',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      tag: 'Agentic AI'
    },
    {
      id: 'kubernetes-multi-cloud-orchestration',
      title: 'Zero-Downtime Multi-Cloud Kubernetes Orchestration Across AWS and GCP',
      excerpt: 'Detailed teardown of eBPF-driven service mesh, automated BGP routing, and cross-provider failover pipelines.',
      category: 'Cloud Architecture',
      readTime: '8 min read',
      date: 'Nov 20, 2024',
      author: {
        name: 'Zaryab Khan',
        role: 'DevOps Lead',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
      tag: 'eBPF Mesh'
    },
    {
      id: 'fintech-subsecond-ledger-architecture',
      title: 'Designing High-Throughput Distributed Ledgers with Sub-Second Settling',
      excerpt: 'Explaining our event-driven CQRS ledger architecture handling multi-currency global transactions with zero drift.',
      category: 'SaaS Engineering',
      readTime: '7 min read',
      date: 'Nov 14, 2024',
      author: {
        name: 'Ali Raza',
        role: 'Fintech Systems Lead',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
      tag: 'Fintech'
    },
    {
      id: 'nextjs-15-enterprise-performance',
      title: 'Next.js 15 Partial Prerendering and Server Actions at Enterprise Scale',
      excerpt: 'Optimizing LCP and INP across million-page digital commerce storefronts using edge streaming and dynamic boundaries.',
      category: 'SaaS Engineering',
      readTime: '5 min read',
      date: 'Nov 08, 2024',
      author: {
        name: 'Hamza Sheikh',
        role: 'Frontend Principal',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      tag: 'Next.js 15'
    },
    {
      id: 'flutter-offline-first-mobile-sync',
      title: 'Offline-First Mobile Architecture: SQLite Vector Sync with CRDT Protocols',
      excerpt: 'Solving asynchronous conflict resolution in mobile applications deployed in bandwidth-constrained setups.',
      category: 'Mobile & Apps',
      readTime: '6 min read',
      date: 'Oct 30, 2024',
      author: {
        name: 'Usman Farooq',
        role: 'Mobile Solutions Lead',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80'
      },
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      tag: 'Flutter'
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  return (
    <section id="blogs-section" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center overflow-hidden bg-[#02050e]">
      {/* Background Subtle Glows */}
      <div className="absolute right-[10%] top-[20%] w-[500px] h-[400px] bg-[#00A7E1]/8 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute left-[10%] bottom-[10%] w-[500px] h-[400px] bg-indigo-600/8 rounded-full blur-[170px] pointer-events-none" />

      {/* Top Header Row with Title and Actions */}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3 w-fit">
            <BookOpen className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>KNOWLEDGE HUB</span>
          </div>

          <h2 className="font-varino text-[24px] sm:text-[34px] lg:text-[44px] alright-title-gradient uppercase tracking-wide mb-3">
            TECH INSIGHTS & BLOGS
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light max-w-xl leading-relaxed">
            Architectural breakdowns, engineering benchmarks, and deep-dives from the builders behind Zavyora Tech.
          </p>
        </motion.div>

        {/* View All Blogs & Slider Controls */}
        <div className="flex items-center gap-3 self-start md:self-end">
          {/* Scroll Navigation Arrows */}
          <div className="hidden sm:flex items-center gap-2 mr-2">
            <button
              onClick={scrollLeft}
              aria-label="Scroll blogs left"
              className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-[#00A7E1] hover:bg-slate-800 transition-all cursor-pointer shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollRight}
              aria-label="Scroll blogs right"
              className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-[#00A7E1] hover:bg-slate-800 transition-all cursor-pointer shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dedicated View All Button */}
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#00A7E1]/30 hover:scale-105 transition-all"
          >
            <span>View All Blogs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Horizontal Scrollable Slider Carousel */}
      <div className="w-full max-w-7xl mx-auto relative">
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-6 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {blogPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="w-[310px] sm:w-[360px] md:w-[380px] shrink-0 snap-start rounded-[28px] glassy-card border border-slate-800/80 hover:border-[#00A7E1]/50 flex flex-col justify-between overflow-hidden hover:shadow-2xl hover:shadow-[#00A7E1]/15 transition-all duration-300 group"
            >
              <div>
                {/* Thumbnail */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02050e] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#02050e]/90 backdrop-blur-md border border-[#00A7E1]/40 text-[#00E5FF]">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-3 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#00A7E1]" /> {post.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" /> {post.date}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-[#00E5FF] transition-colors mb-2.5 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <span className="inline-block text-[10px] px-2.5 py-0.5 rounded bg-slate-800/70 border border-slate-700/60 text-slate-300 font-mono">
                    #{post.tag}
                  </span>
                </div>
              </div>

              {/* Footer Author & Link */}
              <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-7 h-7 rounded-full object-cover border border-slate-700"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-white leading-tight">{post.author.name}</p>
                    <p className="text-[10px] text-slate-400 leading-tight">{post.author.role}</p>
                  </div>
                </div>

                <Link
                  to={`/blogs/${post.id}`}
                  className="p-2 rounded-full bg-slate-800/80 group-hover:bg-[#00A7E1] text-slate-300 group-hover:text-slate-950 transition-all duration-200"
                  title="Read full article"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
