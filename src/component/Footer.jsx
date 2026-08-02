import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#ffffff] border-t border-[#bfc9c3]/50 py-8 md:py-12 mb-14 md:mb-0">
      <div className="max-w-[1120px] mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div>
          <div className="font-headline text-base md:text-lg font-bold text-[#151c27]">
            Mohammad Raza
          </div>
          <p className="text-[#404758] text-xs mt-1">
            © {currentYear} Mohammad Raza. Architecting Scalable Digital Solutions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6 text-xs text-[#575e70]">
          <NavLink to="/" className="hover:text-[#003527] transition-colors">Home</NavLink>
          <NavLink to="/projects" className="hover:text-[#003527] transition-colors">Projects</NavLink>
          <NavLink to="/experience" className="hover:text-[#003527] transition-colors">Experience</NavLink>
          <NavLink to="/tools" className="hover:text-[#003527] transition-colors">Tools</NavLink>
          <NavLink to="/contact" className="hover:text-[#003527] transition-colors">Contact</NavLink>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#003527] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#003527] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
