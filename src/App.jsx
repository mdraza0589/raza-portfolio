import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import ScrollToTop from './component/ScrollToTop';
import CustomCursor from './components/cursor/CustomCursor';
import { useLenisScroll } from './hooks/useLenisScroll';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Tools from './pages/Tools';
import Contact from './pages/Contact';

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  useLenisScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen flex flex-col text-[#E8EDF2] overflow-x-clip">
        {/* Fixed stationary architectural background - stays put while content scrolls */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[#101820]"
        >
          {/* Architectural grid */}
          <div className="absolute inset-0 editorial-grid [mask-image:radial-gradient(ellipse_85%_75%_at_50%_40%,#000_25%,transparent_100%)]" />
          {/* Restrained top-right electric blue ambient glow */}
          <div className="absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#4C9AFF]/[0.08] blur-[130px]" />
          {/* Subtle bottom-left teal whisper */}
          <div className="absolute -bottom-32 left-[-10%] h-[440px] w-[440px] rounded-full bg-[#70C1B3]/[0.05] blur-[130px]" />
        </div>

        {/* Ultra-subtle fixed film grain overlay */}
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-[60]"
        />

        {/* Desktop custom cursor */}
        <CustomCursor />

        <ScrollToTop />
        <Navbar />

        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Dashboard />
                  </PageTransition>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <PageTransition>
                    <Dashboard />
                  </PageTransition>
                }
              />
              <Route
                path="/projects"
                element={
                  <PageTransition>
                    <Projects />
                  </PageTransition>
                }
              />
              <Route
                path="/experience"
                element={
                  <PageTransition>
                    <Experience />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <Experience />
                  </PageTransition>
                }
              />
              <Route
                path="/tools"
                element={
                  <PageTransition>
                    <Tools />
                  </PageTransition>
                }
              />
              <Route
                path="/skills"
                element={
                  <PageTransition>
                    <Tools />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <Contact />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
