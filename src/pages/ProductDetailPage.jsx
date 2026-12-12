import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Shield, Zap, 
  ExternalLink, Server, Bot, Activity, Layers, Terminal 
} from 'lucide-react';
import SectionDivider from '../components/SectionDivider';
import { useCms } from '../context/CmsContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { cms } = useCms();
  const allProducts = cms.products || [];
  const product =
    allProducts.find((p) => String(p.id).toLowerCase() === String(id || '').toLowerCase()) ||
    allProducts[0];

  if (!product) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <p className="text-slate-400 mb-4">Product not found.</p>
        <Link to="/projects" className="text-[#00E5FF] underline">Back to Work &amp; Products</Link>
      </div>
    );
  }

  const productOverview = product.overview || product.description || '';
  const productImage = product.image || product.previewImg || '';
  const productFeatures = Array.isArray(product.features) ? product.features : [];
  const productTechStack = Array.isArray(product.techStack)
    ? product.techStack
    : Array.isArray(product.tech)
      ? product.tech
      : [];
  const accent = product.accent || '#00A7E1';

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Header */}
      <section className="relative z-10 w-full px-[2%] pt-28 pb-20 flex flex-col items-center text-center overflow-hidden border-b border-cyan-950/40">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 opacity-50"
          style={{ backgroundImage: `url('${productImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/90 pointer-events-none" />
        <div 
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[850px] h-[360px] rounded-full blur-[140px] pointer-events-none opacity-30"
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

        <div 
          className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md border"
          style={{ 
            backgroundColor: `${accent}20`,
            borderColor: `${accent}50`,
            color: accent
          }}
        >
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
          {product.visitUrl && product.visitUrl.trim() ? (
            <a 
              href={product.visitUrl.trim()} 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900/90 border border-slate-800 text-white text-xs font-mono uppercase tracking-wider hover:border-[#00A7E1] transition-all"
            >
              <span>Visit Live Product</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#00E5FF]" />
            </a>
          ) : (
            <a 
              href="#specs" 
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900/90 border border-slate-800 text-white text-xs font-mono uppercase tracking-wider hover:border-[#00A7E1] transition-all"
            >
              <span>Architecture Specs</span>
            </a>
          )}
        </div>
      </section>

      {/* Main Details Body */}
      <div id="specs" className="relative z-10 w-full max-w-7xl mx-auto px-[2%] py-16 flex flex-col gap-10">
        
        {/* Overview, Problem Solved, Requirements & Functionality */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Overview & Problem Statement */}
            <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
                Product Overview & Purpose
              </h2>
              <p className="text-slate-300 font-light leading-relaxed mb-6">
                {productOverview}
              </p>
              
              {product.architecture && (
                <>
                  <h3 className="text-lg font-bold text-white mb-3">Industry Problem Solved</h3>
                  <p className="text-slate-300 font-light leading-relaxed">
                    {product.architecture}
                  </p>
                </>
              )}
            </div>

            {/* Core Functionality & Key Capabilities */}
            {productFeatures.length > 0 && (
              <div className="p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/80">
                <h2 className="text-xl font-bold text-white mb-6">Core Functionality & Key Features</h2>
                <div className="flex flex-col gap-4">
                  {productFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
                      <span className="text-sm text-slate-200 font-light leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Tech Stack & Preview */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-[32px] overflow-hidden border border-slate-800 shadow-2xl">
              <img 
                src={productImage} 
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
                {productTechStack.map((tech) => (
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
                Connect with our team for a dedicated sandbox environment and custom proof-of-concept deployment.
              </p>
              <Link
                to="/contact"
                className="w-full py-3 rounded-xl bg-[#00A7E1] hover:bg-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-2"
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
