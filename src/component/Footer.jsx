import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#A7B8CC]/12 bg-[#101820]/70 backdrop-blur-[2px] py-10 sm:py-12 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-[#A7B8CC]/10">
          <div>
            <p className="font-display text-lg font-semibold text-[#E8EDF2]">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-xs text-[#8B9BAA]">
              {PROFILE.roleTitle} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#8B9BAA]">
            <NavLink to="/" className="transition-colors hover:text-[#E8EDF2]">
              Home
            </NavLink>
            <NavLink to="/projects" className="transition-colors hover:text-[#E8EDF2]">
              Projects
            </NavLink>
            <NavLink to="/tools" className="transition-colors hover:text-[#E8EDF2]">
              Skills
            </NavLink>
            <NavLink to="/experience" className="transition-colors hover:text-[#E8EDF2]">
              Experience
            </NavLink>
            <NavLink to="/contact" className="transition-colors hover:text-[#E8EDF2]">
              Contact
            </NavLink>
          </div>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[#8B9BAA]">
            © {year} {PROFILE.name}. Built with React.js, Tailwind CSS & Open Graph.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#A7B8CC]/15 text-[#8B9BAA] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#4C9AFF]"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#A7B8CC]/15 text-[#8B9BAA] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#4C9AFF]"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="ml-2 inline-flex h-8 items-center gap-1.5 rounded-md border border-[#A7B8CC]/18 bg-[#192630] px-3 font-mono text-[11px] text-[#A7B8CC] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#E8EDF2]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
