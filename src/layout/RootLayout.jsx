import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MouseTrail from '../components/MouseTrail';
import WelcomeAudio from '../components/WelcomeAudio';
import LoadingScreen from '../components/LoadingScreen';

export default function RootLayout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.8,
      infinite: false,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll and synchronize full per-route SEO metadata (title, description, Open Graph, canonical)
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const metaByPath = {
      '/': {
        title: 'Zavyora Tech — Software Engineering, AI & Cloud Architecture Studio',
        description: 'Zavyora Tech is a full-stack software engineering, artificial intelligence, and cloud architecture studio in Sargodha, Pakistan serving global clients with Next.js web platforms, Flutter apps, multi-agent AI, and custom SaaS.',
      },
      '/about': {
        title: 'About Us — Zavyora Tech Software Studio',
        description: 'Learn about Zavyora Tech: 150+ projects delivered across 15+ countries, 98% client satisfaction, 100% IP ownership, and senior engineering leadership in Sargodha, Pakistan.',
      },
      '/services': {
        title: 'Services — Web, Mobile, AI, UI/UX, SEO & SaaS | Zavyora Tech',
        description: 'Explore Zavyora Tech engineering services: Next.js & React web development, Flutter & React Native mobile apps, custom multi-agent AI & RAG, Figma UI/UX systems, technical SEO, and B2B SaaS architecture.',
      },
      '/projects': {
        title: 'Work & Proprietary SaaS Products — Zavyora Tech',
        description: 'Browse Zavyora Tech proprietary SaaS platforms (AetherFlow OS, NeuraCortex AI, VaultPay Ledger, OmniSync Studio) and enterprise client case studies.',
      },
      '/blogs': {
        title: 'Engineering Blogs & AI Architecture Insights — Zavyora Tech',
        description: 'Technical articles from Zavyora Tech covering multi-agent AI systems, zero-downtime Kubernetes failover, fintech ledgers, and WebAssembly.',
      },
      '/faqs': {
        title: 'Frequently Asked Questions — Zavyora Tech',
        description: 'Answers to common questions about Zavyora Tech engagement models, 100% source code and IP ownership, Agile sprints, security, and post-launch SLA support.',
      },
      '/contact': {
        title: 'Contact Us — Start a Project with Zavyora Tech',
        description: 'Contact Zavyora Tech at Rehman Plaza, University Road, Sargodha, email info@zavyoratech.com, or call +92 329 1525284 for an architectural review within 24 hours.',
      },
      '/privacy-policy': {
        title: 'Privacy Policy — Zavyora Tech',
        description: 'Privacy Policy detailing how Zavyora Tech protects client confidentiality, NDA compliance, and personal data.',
      },
      '/terms-and-conditions': {
        title: 'Terms & Conditions — Zavyora Tech',
        description: 'Terms and Conditions governing software development engagements, deliverables, and 100% intellectual property transfer at Zavyora Tech.',
      },
    };

    const meta = metaByPath[pathname] || metaByPath['/'];
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `https://zavyoratech.com${cleanPath}`;

    document.title = meta.title;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 flex flex-col justify-between overflow-x-clip selection:bg-[#00A7E1] selection:text-black font-sans">
      
      {/* Smooth Ambient Cyan & Indigo Glow Gradients (No Grid Lines) */}
      <div className="absolute top-[-5%] left-[15%] w-[700px] h-[700px] bg-gradient-to-br from-[#00A7E1]/12 to-cyan-500/0 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-[35%] right-[5%] w-[650px] h-[650px] bg-gradient-to-bl from-blue-600/10 to-indigo-800/0 rounded-full blur-[220px] pointer-events-none" />
      <div className="absolute top-[70%] left-[10%] w-[600px] h-[600px] bg-gradient-to-tr from-[#00A7E1]/8 to-transparent rounded-full blur-[210px] pointer-events-none" />

      {/* Global High-Tech Cybernetic Preloader */}
      <LoadingScreen />

      {/* Global Framer Mouse Trail Cursor */}
      <MouseTrail 
        trailColor="#00A7E1" 
        trailColorEnd="#00E5FF" 
        trailLength={24} 
        lineWidth={4} 
        smoothing={0.35} 
        fadeDuration={0.8} 
      />

      {/* Fixed Navigation Header */}
      <Navbar />

      {/* Main Page View with Routed Content */}
      <main className="flex-1 w-full pt-16">
        <Outlet />
      </main>

      {/* First-time Visitor Welcome Voice Greeting */}
      <WelcomeAudio />

      {/* Global Professional Footer */}
      <Footer />
    </div>
  );
}
