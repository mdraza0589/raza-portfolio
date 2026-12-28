import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Briefcase, Check } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE_LIST,
  EDUCATION_LIST,
  CREDENTIALS_LIST,
} from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection({ index = '03', showFullHeader = true }) {
  const timelineWrapRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !timelineWrapRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      );
    }, timelineWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-20 md:py-32 border-b border-[#A7B8CC]/10 bg-transparent"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {showFullHeader && (
          <SectionHeading
            index={index}
            eyebrow="Background & Journey"
            title="About, Experience & Education"
            description="Practical experience building full-stack website and mobile application products across edtech, AI dashboards, and client platforms."
          />
        )}

        {/* About Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 pb-12 mb-12 md:pb-16 md:mb-16 border-b border-[#A7B8CC]/12">
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#4C9AFF] mb-3">
              About Me
            </h3>
            <p className="font-display text-2xl md:text-3xl font-semibold text-[#E8EDF2] leading-snug">
              Focused on clean engineering and reliable product delivery.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {PROFILE.aboutParagraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-sm md:text-base text-[#8B9BAA] leading-[1.78]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-14 md:mb-20">
          <div className="flex items-center gap-2.5 mb-8">
            <Briefcase className="h-4 w-4 text-[#4C9AFF]" />
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E8EDF2]">
              Professional Experience
            </h3>
          </div>

          <div ref={timelineWrapRef} className="relative pl-7 md:pl-10">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-[#A7B8CC]/18"
            />
            {/* GSAP scrubbed progress line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-[#4C9AFF] origin-top"
            />

            <div className="space-y-8">
              {EXPERIENCE_LIST.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    className={`absolute -left-7 md:-left-10 top-6 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full border ${
                      exp.current
                        ? 'border-[#4C9AFF] bg-[#101820]'
                        : 'border-[#A7B8CC]/40 bg-[#101820]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        exp.current ? 'bg-[#4C9AFF]' : 'bg-[#8B9BAA]'
                      }`}
                    />
                  </span>

                  <div className="rounded-xl border border-[#A7B8CC]/15 bg-[#192630] p-4 sm:p-6 md:p-7 transition-colors duration-300 hover:border-[#4C9AFF]/35">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h4 className="font-display text-lg md:text-xl font-semibold text-[#E8EDF2]">
                          {exp.role}
                        </h4>
                        <p className="text-sm font-medium text-[#70C1B3] mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center self-start rounded-sm border border-[#A7B8CC]/15 bg-[#202F3A] px-2.5 py-1 font-mono text-[11px] text-[#A7B8CC] whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-[#8B9BAA] mb-4">{exp.summary}</p>

                    <ul className="space-y-2.5">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 text-sm text-[#E8EDF2]/85 leading-relaxed">
                          <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#4C9AFF]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Education */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-6">
              <GraduationCap className="h-4 w-4 text-[#70C1B3]" />
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E8EDF2]">
                Education
              </h3>
            </div>

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-xl border border-[#A7B8CC]/15 bg-[#192630] p-6 transition-colors hover:border-[#70C1B3]/35"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] text-[#8B9BAA]">
                      {edu.period}
                    </span>
                    <span
                      className={`rounded-sm px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        edu.status === 'Pursuing'
                          ? 'border border-[#4C9AFF]/30 bg-[#4C9AFF]/10 text-[#4C9AFF]'
                          : 'border border-[#70C1B3]/30 bg-[#70C1B3]/10 text-[#70C1B3]'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#E8EDF2]">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-medium text-[#A7B8CC] mt-0.5">
                    {edu.institution}
                  </p>
                  <p className="text-xs md:text-sm text-[#8B9BAA] leading-relaxed mt-3">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="h-4 w-4 text-[#4C9AFF]" />
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E8EDF2]">
                Key Highlights
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CREDENTIALS_LIST.map((cred, idx) => (
                <motion.div
                  key={cred.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="flex flex-col justify-between rounded-lg border border-[#A7B8CC]/14 bg-[#192630] p-4 transition-colors hover:border-[#4C9AFF]/35"
                >
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#E8EDF2] leading-snug">
                      {cred.title}
                    </h4>
                    <p className="text-xs text-[#8B9BAA] mt-1">{cred.issuer}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cred.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-[#202F3A] px-2 py-0.5 font-mono text-[10px] text-[#A7B8CC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
