import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import InstallButton from './InstallButton';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', path: '/', sectionId: 'hero' },
  { label: 'Projects', path: '/projects', sectionId: 'projects' },
  { label: 'Skills', path: '/tools', sectionId: 'skills' },
  { label: 'Experience', path: '/experience', sectionId: 'experience' },
  { label: 'Contact', path: '/contact', sectionId: 'contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const isHome = pathname === '/' || pathname === '/dashboard';

  // Track header scroll elevation
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section while scrolling on Home
  useEffect(() => {
    if (!isHome) return;

    const ids = NAV_ITEMS.map((i) => i.sectionId);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scroll while mobile menu is open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
      return;
    }

    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();

    return () => {
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    };
  }, [mobileOpen]);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return false;

    if (window.__lenis) {
      window.__lenis.start();
      window.__lenis.scrollTo(target, { offset: -72, immediate: false });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    return true;
  };

  const handleDesktopNavClick = (e, item) => {
    if (isHome && document.getElementById(item.sectionId)) {
      e.preventDefault();
      scrollToSection(item.sectionId);
    }
  };

  const handleMobileNavClick = (item) => {
    // Release scroll lock BEFORE scrolling so Lenis / native scroll can move immediately
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    setMobileOpen(false);

    if (isHome && document.getElementById(item.sectionId)) {
      setTimeout(() => {
        scrollToSection(item.sectionId);
      }, 60);
    } else {
      navigate(item.path);
    }
  };

  const isItemActive = (item) => {
    if (isHome) {
      return activeSection === item.sectionId;
    }
    if (item.path === '/') return pathname === '/' || pathname === '/dashboard';
    if (item.path === '/tools') return pathname === '/tools' || pathname === '/skills';
    if (item.path === '/experience')
      return pathname === '/experience' || pathname === '/about';
    return pathname === item.path;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-[#A7B8CC]/15 bg-[#101820]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          {/* Brand */}
          <NavLink
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                setMobileOpen(false);
                document.body.style.overflow = '';
                if (window.__lenis) {
                  window.__lenis.start();
                  window.__lenis.scrollTo(0);
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }
            }}
            className="group inline-flex items-center gap-3 focus-visible:outline-none"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#A7B8CC]/25 bg-[#192630] font-mono text-xs font-semibold text-[#4C9AFF] transition-colors group-hover:border-[#4C9AFF]">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight text-[#E8EDF2] truncate max-w-[180px] sm:max-w-none">
              {PROFILE.name}
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={(e) => handleDesktopNavClick(e, item)}
                  className={`relative py-1.5 font-mono text-xs tracking-wide transition-colors ${
                    active ? 'text-[#E8EDF2]' : 'text-[#8B9BAA] hover:text-[#E8EDF2]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#4C9AFF]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden sm:block">
              <InstallButton />
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#A7B8CC]/25 bg-[#192630] px-3.5 py-1.5 font-mono text-[11px] text-[#E8EDF2] transition-colors hover:border-[#4C9AFF]/60 hover:text-[#4C9AFF]"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#A7B8CC]/20 bg-[#192630] text-[#E8EDF2] touch-manipulation md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[65] flex flex-col justify-between overflow-y-auto bg-[#101820]/98 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24 backdrop-blur-md md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#A7B8CC]/12">
              {NAV_ITEMS.map((item, idx) => {
                const active = isItemActive(item);
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * idx, duration: 0.24 }}
                  >
                    <button
                      type="button"
                      onClick={() => handleMobileNavClick(item)}
                      className="flex w-full items-center justify-between py-5 text-left touch-manipulation active:opacity-75"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#4C9AFF]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-2xl font-semibold ${
                            active ? 'text-[#E8EDF2]' : 'text-[#8B9BAA]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 ${active ? 'text-[#4C9AFF]' : 'text-[#8B9BAA]/50'}`}
                      />
                    </button>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-[#A7B8CC]/15 pt-6">
              <InstallButton fullWidth />

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-[#A7B8CC]/25 bg-[#192630] px-4 py-3 text-sm font-semibold text-[#E8EDF2] touch-manipulation"
              >
                <span>Email Me</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex items-center justify-between font-mono text-xs text-[#8B9BAA]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1"
                >
                  LinkedIn
                </a>
                <a href={PROFILE.phoneHref} className="py-1">
                  Call
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
