import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, MapPin, Smartphone, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import SpotlightSurface from '../ui/SpotlightSurface';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const navigate = useNavigate();
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const textColRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered editorial entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-stagger',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, clearProps: 'transform' }
      ).fromTo(
        '.hero-portrait-reveal',
        { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.95, ease: 'power4.out' },
        '-=0.55'
      );

      // Subtle scroll parallax
      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (textColRef.current) {
        gsap.to(textColRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToProjects = () => {
    const section = document.getElementById('projects');
    if (section) {
      if (window.__lenis) {
        window.__lenis.scrollTo(section, { offset: -80 });
      } else {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/projects');
    }
  };

  const handleScrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      if (window.__lenis) {
        window.__lenis.scrollTo(section, { offset: -80 });
      } else {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/contact');
    }
  };

  return (
    <SpotlightSurface
      as="section"
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 md:pt-24 pb-8 border-b border-[#A7B8CC]/10 bg-transparent"
    >

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Composition */}
          <div ref={textColRef} className="lg:col-span-7 xl:col-span-8">
            {/* Availability & Location meta row */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 mb-7">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8B9BAA]">
                <MapPin className="h-3.5 w-3.5 text-[#8B9BAA]" />
                {PROFILE.location}
              </span>
            </div>

            {/* Name */}
            <h1 className="hero-stagger font-display text-[clamp(2.35rem,9vw,5.4rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-[#E8EDF2] break-words">
              Mohammad
              <br />
              Raza<span className="text-[#4C9AFF]">.</span>
            </h1>

            {/* Rotating Role Line */}
            <div className="hero-stagger mt-4 sm:mt-5 flex items-center gap-2.5 min-h-[3.2rem] sm:min-h-[2.75rem]">
              <span className="font-mono text-sm text-[#4C9AFF] shrink-0">-</span>
              <div className="relative overflow-hidden min-h-[2.6rem] sm:min-h-[2.25rem] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={PROFILE.rotatingRoles[roleIndex]}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-[1.05rem] sm:text-xl md:text-[1.45rem] font-medium text-[#A7B8CC] leading-snug"
                  >
                    {PROFILE.rotatingRoles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Introduction */}
            <p className="hero-stagger mt-5 sm:mt-6 max-w-xl text-sm sm:text-base md:text-[1.02rem] text-[#8B9BAA] leading-[1.7]">
              {PROFILE.intro}
            </p>

            {/* Primary CTAs */}
            <div className="hero-stagger mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5">
              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleScrollToProjects}
                  data-cursor="Explore"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-md bg-[#4C9AFF] px-6 py-3 text-sm font-semibold text-[#101820] transition-all duration-300 hover:bg-[#66AAFF]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleScrollToContact}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-[#A7B8CC]/25 bg-[#192630]/80 px-6 py-3 text-sm font-medium text-[#E8EDF2] transition-colors duration-300 hover:border-[#4C9AFF]/60 hover:bg-[#202F3A]"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8B9BAA]" />
                </button>
              </MagneticButton>
            </div>

            {/* Deployment Highlights */}
            <div className="hero-stagger mt-7 flex flex-wrap gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#70C1B3]/25 bg-[#192630]/80 px-3 py-1.5 font-mono text-[11px] text-[#E8EDF2]">
                <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#70C1B3]" />
                <span>{PROFILE.heroDeliveryHighlights[0]}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-md border border-[#4C9AFF]/25 bg-[#192630]/80 px-3 py-1.5 font-mono text-[11px] text-[#E8EDF2]">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#4C9AFF]" />
                <span>{PROFILE.heroDeliveryHighlights[1]}</span>
              </div>
            </div>

            {/* Tech Highlights */}
            <div className="hero-stagger mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#A7B8CC]/12">
              <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2">
                {PROFILE.heroTech.map((tech, idx) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs text-[#8B9BAA]"
                  >
                    {idx > 0 && <span className="h-1 w-1 rounded-full bg-[#A7B8CC]/30" />}
                    <span className="hover:text-[#E8EDF2] transition-colors">{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Portrait Frame */}
          <div ref={portraitWrapRef} className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end px-2 sm:px-0">
            <div className="relative w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[360px]">
              {/* Hairline offset architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-2 sm:-right-3 sm:-bottom-3 h-full w-full rounded-xl border border-[#A7B8CC]/15"
              />

              <div className="hero-portrait-reveal relative overflow-hidden rounded-xl border border-[#A7B8CC]/20 bg-[#192630] shadow-card">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.src = PROFILE.portraitAlt;
                    }}
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#A7B8CC]/12 bg-[#192630] px-4 py-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B9BAA]">
                      Currently Building
                    </p>
                    <p className="text-xs font-medium text-[#E8EDF2] mt-0.5">
                      Creditors Academy & LMS Athena
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#70C1B3]">2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 pt-12 flex items-center justify-between">
        <button
          type="button"
          onClick={handleScrollToProjects}
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B9BAA] transition-colors hover:text-[#E8EDF2]"
        >
          <span className="relative h-8 w-px overflow-hidden bg-[#A7B8CC]/25">
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-3 bg-[#4C9AFF]"
              animate={{ y: [-12, 32] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
          <span>Scroll to explore</span>
        </button>

        <div className="hidden sm:flex items-center gap-5 font-mono text-[11px] text-[#8B9BAA]">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#4C9AFF]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#4C9AFF]"
          >
            Email
          </a>
        </div>
      </div>
    </SpotlightSurface>
  );
}
