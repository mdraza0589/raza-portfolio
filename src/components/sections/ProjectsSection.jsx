import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_LIST } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';
import ProjectModal from '../ui/ProjectModal';

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web Applications' },
  { id: 'mobile', label: 'Mobile Apps' },
];

export default function ProjectsSection({ showAll = false, index = '01' }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    const base = showAll
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.featured);
    if (activeFilter === 'all') return base;
    return base.filter((p) => p.category === activeFilter);
  }, [activeFilter, showAll]);

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return -1;
    return visibleProjects.findIndex((p) => p.id === selectedProject.id);
  }, [selectedProject, visibleProjects]);

  const handlePrev = () => {
    if (visibleProjects.length < 2 || selectedIndex === -1) return;
    const prevIdx = (selectedIndex - 1 + visibleProjects.length) % visibleProjects.length;
    setSelectedProject(visibleProjects[prevIdx]);
  };

  const handleNext = () => {
    if (visibleProjects.length < 2 || selectedIndex === -1) return;
    const nextIdx = (selectedIndex + 1) % visibleProjects.length;
    setSelectedProject(visibleProjects[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-20 md:py-32 border-b border-[#A7B8CC]/10 bg-transparent"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index={index}
          eyebrow={showAll ? 'Complete Archive' : 'Selected Work'}
          title={showAll ? 'Web & Mobile Projects' : 'Selected Projects'}
          description="Production web applications and cross-platform React Native apps built with clean frontend architecture, reliable APIs, and practical user flows."
          action={
            !showAll && (
              <Link
                to="/projects"
                data-cursor="Archive"
                className="group inline-flex items-center gap-2 rounded-md border border-[#A7B8CC]/20 bg-[#192630] px-4 py-2.5 font-mono text-xs text-[#E8EDF2] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#4C9AFF]"
              >
                <span>View All ({PROJECTS_LIST.length})</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )
          }
        />

        {/* Animated Category Filters */}
        <div className="mb-10 flex items-center gap-6 overflow-x-auto border-b border-[#A7B8CC]/12 pb-px scrollbar-none">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            const count = (
              showAll ? PROJECTS_LIST : PROJECTS_LIST.filter((p) => p.featured)
            ).filter((p) => filter.id === 'all' || p.category === filter.id).length;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`relative pb-3.5 font-mono text-xs tracking-wide whitespace-nowrap transition-colors ${
                  isActive ? 'text-[#E8EDF2]' : 'text-[#8B9BAA] hover:text-[#E8EDF2]'
                }`}
              >
                <span>{filter.label}</span>
                <span className="ml-1.5 text-[10px] text-[#8B9BAA]/80">({count})</span>
                {isActive && (
                  <motion.span
                    layoutId={showAll ? 'archiveFilterLine' : 'homeFilterLine'}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#4C9AFF]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom link on home */}
        {!showAll && (
          <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#A7B8CC]/10 pt-8">
            <p className="font-mono text-xs text-[#8B9BAA]">
              Showing {visibleProjects.length} featured works from {PROJECTS_LIST.length} total projects in the archive.
            </p>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs font-medium text-[#4C9AFF] hover:text-[#E8EDF2] transition-colors"
            >
              <span>Explore complete archive</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Case-study detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={visibleProjects.length > 1 ? handlePrev : undefined}
        onNext={visibleProjects.length > 1 ? handleNext : undefined}
      />
    </section>
  );
}
