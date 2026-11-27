import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import TechStackSection from '../components/TechStackSection';
import WorkflowSection from '../components/WorkflowSection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';
import DotmarkBanner from '../components/DotmarkBanner';

export default function HomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <TechStackSection />
      <WorkflowSection />
      <FAQSection />
      <ContactSection />
      <DotmarkBanner />
    </div>
  );
}
