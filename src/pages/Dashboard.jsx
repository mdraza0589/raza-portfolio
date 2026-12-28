import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import SkillsSection from '../components/sections/SkillsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ContactSection from '../components/sections/ContactSection';

export default function Dashboard() {
  return (
    <>
      <HeroSection />
      <ProjectsSection showAll={false} index="01" />
      <SkillsSection index="02" />
      <ExperienceSection index="03" showFullHeader={true} />
      <ContactSection index="04" showHeading={true} />
    </>
  );
}
