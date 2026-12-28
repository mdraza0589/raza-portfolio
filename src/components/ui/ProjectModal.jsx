import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Smartphone, Globe } from 'lucide-react';

/**
 * Accessible project case-study modal with Escape/Arrow keyboard controls
 * and Lenis scroll locking while open.
 */
export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__lenis) {
      window.__lenis.stop();
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) {
        window.__lenis.start();
      }
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-[#090E13]/85 p-0 sm:p-4 md:p-8 backdrop-blur-sm"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92svh] sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl border border-[#A7B8CC]/20 bg-[#192630] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#A7B8CC]/12 bg-[#192630]/95 px-4 py-3 sm:px-5 sm:py-4 backdrop-blur-sm md:px-7">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#A7B8CC]/15 bg-[#101820] px-2 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#A7B8CC] truncate">
                  {project.category === 'mobile' ? (
                    <Smartphone className="h-3 w-3 text-[#70C1B3]" />
                  ) : (
                    <Globe className="h-3 w-3 text-[#4C9AFF]" />
                  )}
                  {project.categoryLabel}
                </span>
                <span className="font-mono text-xs text-[#8B9BAA]">{project.year}</span>
              </div>

              <div className="flex items-center gap-2">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#A7B8CC]/15 text-[#8B9BAA] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#E8EDF2]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#A7B8CC]/15 text-[#8B9BAA] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#E8EDF2]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#A7B8CC]/20 text-[#E8EDF2] transition-colors hover:border-[#4C9AFF] hover:bg-[#4C9AFF]/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Screenshot Stage */}
            <div className="w-full border-b border-[#A7B8CC]/12 bg-[#101820]">
              {project.aspect === 'portrait' ? (
                <div className="flex justify-center py-6 sm:py-8 px-4">
                  <div className="max-h-[300px] sm:max-h-[420px] aspect-[9/16] overflow-hidden rounded-[18px] border border-[#A7B8CC]/25 bg-[#0C1319] shadow-2xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              ) : (
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl md:text-3xl font-semibold text-[#E8EDF2]"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-[#8B9BAA] leading-relaxed max-w-2xl">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#4C9AFF] px-4 py-2.5 text-xs font-semibold text-[#101820] transition-opacity hover:opacity-90"
                    >
                      <span>{project.liveLabel ? `Open ${project.liveLabel}` : 'Visit Live Site'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Contribution + Stack */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 border-t border-[#A7B8CC]/12">
                <div className="md:col-span-7">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4C9AFF] mb-2">
                    My Contribution
                  </h4>
                  <p className="text-sm text-[#E8EDF2]/90 leading-relaxed">
                    {project.contribution}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#70C1B3] mb-2.5">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-[#A7B8CC]/15 bg-[#202F3A] px-2.5 py-1 font-mono text-[11px] text-[#E8EDF2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
