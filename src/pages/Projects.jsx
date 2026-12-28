import React from 'react';
import ProjectsSection from '../components/sections/ProjectsSection';

export default function Projects() {
  return (
    <div className="pt-12 md:pt-16">
      <ProjectsSection showAll={true} index="01" />
    </div>
  );
}
