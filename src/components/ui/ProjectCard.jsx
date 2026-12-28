import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Smartphone, Globe } from 'lucide-react';

/**
 * Interactive project showcase card with subtle 3D tilt, image zoom,
 * crisp mobile-frame presentation for portrait screenshots, and cursor labeling.
 */
export default function ProjectCard({ project, index = 0, onSelect, featuredLayout = false }) {
  const cardRef = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 20, mass: 0.5 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 20, mass: 0.5 });
  const glareX = useTransform(smoothRotateY, [-6, 6], ['20%', '80%']);
  const glareY = useTransform(smoothRotateX, [6, -6], ['20%', '80%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(420px circle at ${x} ${y}, rgba(167, 184, 204, 0.08), transparent 60%)`
  );

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 7);
    rotateY.set((px - 0.5) * 7);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const isPortrait = project.aspect === 'portrait';
  const isMobile = project.category === 'mobile';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className={featuredLayout ? 'h-full' : ''}
    >
      <motion.div
        ref={cardRef}
        data-cursor="View Project"
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#A7B8CC]/15 bg-[#202F3A] transition-colors duration-300 hover:border-[#4C9AFF]/45 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C9AFF]"
      >
        {/* Subtle specular highlight tracking tilt */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glareBackground }}
        />

        {/* Media Stage */}
        <div
          className={`relative w-full overflow-hidden border-b border-[#A7B8CC]/10 bg-[#141F29] ${
            featuredLayout ? 'aspect-[16/10]' : 'aspect-[16/10]'
          }`}
        >
          {isPortrait ? (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(76,154,255,0.09),transparent_70%)] p-4 sm:p-5">
              <div className="relative h-full aspect-[9/16] max-h-full overflow-hidden rounded-[14px] border border-[#A7B8CC]/25 bg-[#0C1319] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
            />
          )}

          {/* Subtle editorial bottom vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101820]/55 to-transparent"
          />

          {/* Category pill */}
          <div className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-[#A7B8CC]/20 bg-[#101820]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E8EDF2] backdrop-blur-sm">
            {isMobile ? (
              <Smartphone className="h-3 w-3 text-[#70C1B3]" />
            ) : (
              <Globe className="h-3 w-3 text-[#4C9AFF]" />
            )}
            <span>{isMobile ? 'Mobile' : 'Web'}</span>
          </div>

          {/* Year stamp */}
          <div className="absolute right-3.5 top-3.5 z-10 rounded-md border border-[#A7B8CC]/15 bg-[#101820]/75 px-2 py-1 font-mono text-[10px] text-[#8B9BAA] backdrop-blur-sm">
            {project.year}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <h3 className="font-display text-lg md:text-xl font-semibold text-[#E8EDF2] tracking-[-0.02em] transition-colors group-hover:text-[#4C9AFF]">
              {project.title}
            </h3>
            <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#A7B8CC]/15 text-[#8B9BAA] transition-all duration-300 group-hover:border-[#4C9AFF]/50 group-hover:bg-[#4C9AFF]/10 group-hover:text-[#4C9AFF]">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="text-sm text-[#8B9BAA] leading-relaxed line-clamp-2 mb-4">
            {project.description}
          </p>

          {/* Footer row */}
          <div className="mt-auto pt-4 border-t border-[#A7B8CC]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-[#A7B8CC]/12 bg-[#192630] px-2 py-0.5 font-mono text-[10px] text-[#A7B8CC]"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 3 && (
                <span className="rounded-sm px-1 py-0.5 font-mono text-[10px] text-[#8B9BAA]">
                  +{project.tags.length - 3}
                </span>
              )}
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open Live"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#70C1B3] transition-colors hover:text-[#E8EDF2]"
              >
                <span>{project.liveLabel || 'Live'}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
