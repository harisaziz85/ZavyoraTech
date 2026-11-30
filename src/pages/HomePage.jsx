import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import TechStackSection from '../components/TechStackSection';
import WorkflowSection from '../components/WorkflowSection';
import FAQSection from '../components/FAQSection';
import TestimonialsSection from '../components/TestimonialsSection';
import SaaSProductsSection from '../components/SaaSProductsSection';
import ContactSection from '../components/ContactSection';
import DotmarkBanner from '../components/DotmarkBanner';

export default function HomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SaaSProductsSection />
      <ProjectsSection />
      <TechStackSection />
      <WorkflowSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <DotmarkBanner />
    </div>
  );
}
