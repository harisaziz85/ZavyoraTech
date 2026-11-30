import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MouseTrail from '../components/MouseTrail';
import DotGridBackground from '../components/DotGridBackground';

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

  // Smoothly or immediately reset scroll to top when route changes
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 flex flex-col justify-between overflow-x-hidden selection:bg-[#00A7E1] selection:text-black font-sans">
      
      {/* Framer Dot-Grid-BG Interactive 3D Orbital Revolving Dots (framer.com/m/Dot-Grid-BG-GVxaLr.js) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <DotGridBackground 
          dotColor="#00A7E1" 
          dotSize={2.4} 
          dotSpacing={32} 
          orbitSpeed={1.5} 
          impactRadius={130} 
          scaleOnHover={2.0} 
          enableRevolve={true} 
        />
      </div>

      {/* Background Subtle Tech Grid & Ambient Glows */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none" />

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

      {/* Global Professional Footer */}
      <Footer />
    </div>
  );
}
