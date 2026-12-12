import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, Clock, Calendar, Share2, 
  CheckCircle2, BookOpen, User, Tag, Terminal, Layers
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';
import { useCms } from '../context/CmsContext';

export default function BlogDetailPage() {
  const { id } = useParams();
  const { cms } = useCms();
  const allBlogs = cms.blogs || [];
  const blog = allBlogs.find((b) => String(b.id) === String(id)) || allBlogs[0];

  if (!blog) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <p className="text-slate-400 mb-4">Article not found.</p>
        <Link to="/blogs" className="text-[#00E5FF] underline">Back to Blogs</Link>
      </div>
    );
  }

  const author = blog.author || { name: 'Zavyora Team', role: 'Editorial', avatar: '/assets/logo.png' };
  const sections = Array.isArray(blog.content) && blog.content.length > 0
    ? blog.content
    : [{ heading: 'Overview', paragraphs: [blog.excerpt || ''] }];
  const tags = Array.isArray(blog.tags) ? blog.tags : [];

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
            src={author.avatar || '/assets/logo.png'} 
            alt={author.name}
            className="w-9 h-9 rounded-full object-cover border border-[#00A7E1]/40" 
          />
          <div className="text-left text-xs">
            <p className="font-semibold text-white">{author.name}</p>
            <p className="text-[10px] text-slate-400">{author.role}</p>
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
          {sections.map((sec, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              {sec.heading && (
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {sec.heading}
                </h2>
              )}
              {(sec.paragraphs || []).map((p, pIdx) => (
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
          {tags.map(t => (
            <span key={t} className="text-xs px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-mono">
              #{t}
            </span>
          ))}
        </div>

        {/* CTA Footer Card */}
        <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-[#00A7E1]/40 bg-gradient-to-br from-[#00A7E1]/10 to-transparent flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Build High-Concurrency Tech with Zavyora</h3>
            <p className="text-sm text-slate-300 font-light">Schedule a 1-on-1 architecture discovery call with our team.</p>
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
