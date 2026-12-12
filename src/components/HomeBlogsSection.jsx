import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Clock, Calendar, ArrowRight, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useCms } from '../context/CmsContext';

export default function HomeBlogsSection() {
  const scrollContainerRef = useRef(null);
  const { cms } = useCms();
  const blogPosts = (cms.blogs || []).slice(0, 8);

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
                    #{(Array.isArray(post.tags) && post.tags[0]) || post.tag || post.category || 'Tech'}
                  </span>
                </div>
              </div>

              {/* Footer Author & Link */}
              <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={post.author?.avatar || '/assets/logo.png'}
                    alt={post.author?.name || 'Zavyora Team'}
                    className="w-7 h-7 rounded-full object-cover border border-slate-700"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-white leading-tight">{post.author?.name || 'Zavyora Team'}</p>
                    <p className="text-[10px] text-slate-400 leading-tight">{post.author?.role || 'Editorial'}</p>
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
