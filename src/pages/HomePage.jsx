import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import TechStackSection from '../components/TechStackSection';
import WorkflowSection from '../components/WorkflowSection';
import HomeBlogsSection from '../components/HomeBlogsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import SaaSProductsSection from '../components/SaaSProductsSection';
import ContactSection from '../components/ContactSection';
import DotmarkBanner from '../components/DotmarkBanner';
import SectionDivider from '../components/SectionDivider';

export default function HomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      <HeroSection />
      <SectionDivider accent="#00A7E1" />
      <AboutSection />
      <SectionDivider accent="#6366F1" />
      <ServicesSection />
      <SectionDivider accent="#00E5FF" />
      <SaaSProductsSection />
      <SectionDivider accent="#00A7E1" />
      <ProjectsSection />
      <SectionDivider accent="#10B981" />
      <TechStackSection />
      <SectionDivider accent="#00E5FF" />
      <WorkflowSection />
      <SectionDivider accent="#00A7E1" />
      <HomeBlogsSection />
      <SectionDivider accent="#00E5FF" />
      <TestimonialsSection />
      <SectionDivider accent="#6366F1" />
      <FAQSection />
      <SectionDivider accent="#00E5FF" />
      <ContactSection />
      <DotmarkBanner />
    </div>
  );
}
