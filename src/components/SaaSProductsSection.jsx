import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Boxes, ArrowRight, CheckCircle2, Zap, Shield, 
  ExternalLink, Server, Bot, Activity, Layers, Terminal, ChevronRight
} from 'lucide-react';
import { useCms } from '../context/CmsContext';

export default function SaaSProductsSection() {
  const { cms } = useCms();
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = cms.products || [];

  useEffect(() => {
    if (products.length > 0 && selectedProduct >= products.length) {
      setSelectedProduct(0);
    }
  }, [products.length, selectedProduct]);

  const active = products[selectedProduct] || products[0];
  if (!active) return null;

  const activeFeatures = Array.isArray(active.features) ? active.features : [];
  const activeTech = Array.isArray(active.tech) ? active.tech : Array.isArray(active.techStack) ? active.techStack : [];
  const activeImage = active.previewImg || active.image || '';
  const visitHref = active.visitUrl && active.visitUrl.trim() ? active.visitUrl.trim() : `/products/${active.id}`;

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
                  <span>{active.badge}</span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-varino text-2xl sm:text-3xl text-white mb-2 leading-tight">
                  {active.name}
                </h3>
                <p className="text-sm font-semibold text-[#00A7E1] mb-4">
                  {active.tagline}
                </p>
                {/* Problem & Functionality Description */}
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-6">
                  {active.description}
                </p>

                {/* Key Functionality & Requirements */}
                <div className="space-y-2.5 mb-6">
                  {activeFeatures.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#00A7E1] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeTech.map((t, i) => (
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
                  href={visitHref}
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
                    src={activeImage}
                    alt={active.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
