import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, 
  Layers, Terminal, Globe, Calendar, ShieldCheck 
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';
import { useCms } from '../context/CmsContext';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const { cms } = useCms();
  const allProjects = cms.projects || [];
  const project =
    allProjects.find((p) => String(p.id) === String(id)) || allProjects[0];

  if (!project) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <p className="text-slate-400 mb-4">Project not found.</p>
        <Link to="/projects" className="text-[#00E5FF] underline">Back to Work &amp; Products</Link>
      </div>
    );
  }

  const deliverables = Array.isArray(project.deliverables) ? project.deliverables : [];
  const techStack = Array.isArray(project.techStack)
    ? project.techStack
    : Array.isArray(project.tags)
      ? project.tags
      : [];
  const accent = project.accent || '#00A7E1';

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
          style={{ backgroundColor: accent }}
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
          <div><span className="text-slate-500 uppercase mr-1">Client:</span> <span className="text-white font-bold">{project.client || 'Enterprise Partner'}</span></div>
          <div>•</div>
          <div><span className="text-slate-500 uppercase mr-1">Timeline:</span> <span className="text-[#00E5FF] font-bold">{project.timeline || 'Production Delivery'}</span></div>
          <div>•</div>
          <div><span className="text-slate-500 uppercase mr-1">Category:</span> <span className="text-white font-bold">{project.subtitle}</span></div>
        </div>
      </section>

      {/* Main Project Details */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-[2%] py-16 flex flex-col gap-10">
        
        {/* Challenge & Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
              <h2 className="text-2xl font-bold text-white mb-4">Project Overview</h2>
              <p className="text-slate-300 font-light leading-relaxed mb-8">
                {project.overview}
              </p>

              {project.challenge && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">The Architectural Challenge</h3>
                  <p className="text-slate-300 font-light leading-relaxed mb-8">
                    {project.challenge}
                  </p>
                </>
              )}

              {project.solution && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">Our Technical Solution</h3>
                  <p className="text-slate-300 font-light leading-relaxed">
                    {project.solution}
                  </p>
                </>
              )}
            </div>

            {/* Deliverables */}
            {deliverables.length > 0 && (
              <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
                <h2 className="text-xl font-bold text-white mb-6">Key Deliverables</h2>
                <div className="flex flex-col gap-4">
                  {deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
                      <span className="text-sm text-slate-200 font-light leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
                {techStack.map(t => (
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
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      <SectionDivider accent={accent} height={48} />
    </div>
  );
}
