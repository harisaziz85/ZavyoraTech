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

  // Reset scroll and synchronize document title + canonical URL on route changes
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const titles = {
      '/': 'Zavyora Tech — Software Engineering, AI & Cloud Architecture Studio',
      '/about': 'About Us — Zavyora Tech',
      '/services': 'Services & Capabilities — Zavyora Tech',
      '/projects': 'Work & Proprietary SaaS Products — Zavyora Tech',
      '/blogs': 'Engineering Blogs & Insights — Zavyora Tech',
      '/faqs': 'Frequently Asked Questions — Zavyora Tech',
      '/contact': 'Contact Us — Zavyora Tech',
      '/privacy-policy': 'Privacy Policy — Zavyora Tech',
      '/terms-and-conditions': 'Terms & Conditions — Zavyora Tech',
    };
    document.title = titles[pathname] || 'Zavyora Tech — Software Engineering Studio';

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    canonical.setAttribute('href', `https://zavyoratech.com${cleanPath}`);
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
