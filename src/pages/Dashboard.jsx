import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SITE } from '../../data/SiteData';

export default function Dashboard() {
  const navigate = useNavigate();
  const defaultMessage = encodeURIComponent(
    "Hello Raza,\nI visited your portfolio and I want to connect with you."
  );

  return (
    <main className="pt-20 md:pt-28 pb-12 md:pb-16 max-w-[1120px] mx-auto px-4 md:px-8">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center animate-fade-in-up stagger-1">
        <div className="md:col-span-7 space-y-4 md:space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#b0f0d6] text-[#0b513d] px-3 py-1 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 bg-[#002117] rounded-full animate-pulse"></span>
            <span>Available for new projects</span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-[#151c27] leading-tight tracking-tight">
            Hi, I'm Raza. <br className="hidden sm:inline" />
            <span className="text-[#064e3b]">Architecting Scalable Digital Solutions.</span>
          </h1>

          <p className="text-sm md:text-base text-[#575e70] max-w-xl leading-relaxed">
            A dedicated Full Stack Developer specializing in the MERN stack. I transform complex business requirements into elegant, high-performance web applications with a focus on clean code and user-centric design.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${defaultMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#064e3b] text-white px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold hover:-translate-y-0.5 transition-transform shadow-md inline-flex items-center justify-center"
            >
              Get in Touch
            </a>
            <button
              onClick={() => navigate('/projects')}
              className="bg-white border border-[#bfc9c3] text-[#151c27] px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold hover:bg-[#f0f3ff] transition-colors"
            >
              View Projects
            </button>
          </div>
        </div>

        <div className="md:col-span-5 relative mt-6 md:mt-0 flex justify-center">
          <div className="relative z-10 rounded-full overflow-hidden border-4 border-white shadow-xl w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72">
            <img
              alt="Mohammad Raza Profile"
              className="w-full h-full object-cover"
              src="/assets/projects/profile22.jpg"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
              }}
            />
          </div>
          <div className="absolute -top-3 -right-3 w-24 h-24 bg-[#95d3ba] rounded-full opacity-20 -z-0"></div>
          <div className="absolute -bottom-4 -left-4 w-36 h-36 bg-[#dce2f7] rounded-full opacity-30 -z-0"></div>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 animate-fade-in-up stagger-2">
        <div className="bg-white p-4 md:p-6 rounded-xl card-shadow border border-[#bfc9c3]/30 text-center">
          <div className="text-[#064e3b] font-display text-xl md:text-3xl font-bold mb-1">04+</div>
          <div className="text-[10px] md:text-xs font-semibold text-[#575e70] uppercase tracking-wider">Production Apps</div>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl card-shadow border border-[#bfc9c3]/30 text-center">
          <div className="text-[#064e3b] font-display text-xl md:text-3xl font-bold mb-1">MERN</div>
          <div className="text-[10px] md:text-xs font-semibold text-[#575e70] uppercase tracking-wider">Core Stack</div>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl card-shadow border border-[#bfc9c3]/30 text-center">
          <div className="text-[#064e3b] font-display text-xl md:text-3xl font-bold mb-1">100%</div>
          <div className="text-[10px] md:text-xs font-semibold text-[#575e70] uppercase tracking-wider">Client Success</div>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl card-shadow border border-[#bfc9c3]/30 text-center">
          <div className="text-[#064e3b] font-display text-xl md:text-3xl font-bold mb-1">24/7</div>
          <div className="text-[10px] md:text-xs font-semibold text-[#575e70] uppercase tracking-wider">Agile Delivery</div>
        </div>
      </section>

      {/* Recent Projects Preview */}
      <section className="mt-10 md:mt-14 animate-fade-in-up stagger-3">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#151c27]">Recent Projects</h2>
            <p className="text-xs md:text-sm text-[#575e70] mt-1">A selection of my latest work and technical explorations.</p>
          </div>
          <Link
            to="/projects"
            className="flex items-center text-[#064e3b] text-xs md:text-sm font-semibold hover:underline"
          >
            <span>View all</span>
            <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Project Card 1 */}
          <div className="group bg-white rounded-xl overflow-hidden card-shadow border border-[#bfc9c3]/30">
            <div className="aspect-video relative overflow-hidden bg-[#e7eefe]">
              <img
                src="/assets/projects/unicx.png"
                alt="Unicx CX Platform"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#064e3b]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => navigate('/projects')}
                  className="bg-white text-[#151c27] px-4 py-2 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1.5"
                >
                  <span>View All</span>
                  <span className="material-symbols-outlined text-xs">visibility</span>
                </button>
              </div>
            </div>
            <div className="p-4 md:p-6">
              <div className="flex gap-1.5 mb-2">
                <span className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded">React</span>
                <span className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded">Node.js</span>
                <span className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded">MongoDB</span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#151c27] mb-1">Unicx CX Platform</h3>
              <p className="text-xs md:text-sm text-[#575e70]">Customer experience platform automating complex workflows through real-time analytics.</p>
            </div>
          </div>

          {/* Project Card 2 */}
          <div className="group bg-white rounded-xl overflow-hidden card-shadow border border-[#bfc9c3]/30">
            <div className="aspect-video relative overflow-hidden bg-[#e7eefe]">
              <img
                src="/assets/projects/e-commerce.png"
                alt="E-Commerce Ecosystem"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#064e3b]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => navigate('/projects')}
                  className="bg-white text-[#151c27] px-4 py-2 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1.5"
                >
                  <span>View All</span>
                  <span className="material-symbols-outlined text-xs">visibility</span>
                </button>
              </div>
            </div>
            <div className="p-4 md:p-6">
              <div className="flex gap-1.5 mb-2">
                <span className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded">react Native</span>
                <span className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded">Tailwind</span>
                <span className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded">MongoDB</span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#151c27] mb-1">E-Commerce Ecosystem</h3>
              <p className="text-xs md:text-sm text-[#575e70]">Full-stack commerce solution featuring headless CMS integration and stripe payments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Timeline Grid */}
      <section className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in-up stagger-4">
        <div className="bg-white p-5 md:p-6 rounded-xl border border-[#bfc9c3]/30 card-shadow">
          <h2 className="text-lg md:text-xl font-bold text-[#151c27] mb-4">Technical Expertise</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs md:text-sm mb-1 font-medium">
                <span className="text-[#151c27]">Frontend Architecture (React.js)</span>
                <span className="text-[#064e3b] font-semibold">95%</span>
              </div>
              <div className="w-full bg-[#e7eefe] rounded-full h-1.5 overflow-hidden">
                <div className="bg-[#064e3b] h-full rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs md:text-sm mb-1 font-medium">
                <span className="text-[#151c27]">Backend & APIs (Node/Express)</span>
                <span className="text-[#064e3b] font-semibold">90%</span>
              </div>
              <div className="w-full bg-[#e7eefe] rounded-full h-1.5 overflow-hidden">
                <div className="bg-[#064e3b] h-full rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs md:text-sm mb-1 font-medium">
                <span className="text-[#151c27]">Database Design (MongoDB/SQL)</span>
                <span className="text-[#064e3b] font-semibold">85%</span>
              </div>
              <div className="w-full bg-[#e7eefe] rounded-full h-1.5 overflow-hidden">
                <div className="bg-[#064e3b] h-full rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs md:text-sm mb-1 font-medium">
                <span className="text-[#151c27]">DevOps & Cloud (AWS/Docker)</span>
                <span className="text-[#064e3b] font-semibold">75%</span>
              </div>
              <div className="w-full bg-[#e7eefe] rounded-full h-1.5 overflow-hidden">
                <div className="bg-[#064e3b] h-full rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-xl border border-[#bfc9c3]/30 card-shadow">
          <h2 className="text-lg md:text-xl font-bold text-[#151c27] mb-4">Quick Timeline</h2>
          <div className="relative pl-6 border-l-2 border-[#bfc9c3]/50 space-y-6">
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-4 h-4 bg-white border-2 border-[#064e3b] rounded-full timeline-dot"></div>
              <span className="text-[10px] md:text-xs font-semibold text-[#0b513d] bg-[#b0f0d6] px-2 py-0.5 rounded">2025 - Present</span>
              <h4 className="text-sm md:text-base font-bold text-[#151c27] mt-1">Software Developer</h4>
              <p className="text-xs md:text-sm text-[#575e70]">Creditors Academy & LMS Athena - Leading development of SaaS & edtech platforms.</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-4 h-4 bg-white border-2 border-[#bfc9c3] rounded-full"></div>
              <span className="text-[10px] md:text-xs font-semibold text-[#575e70] bg-[#e7eefe] px-2 py-0.5 rounded">2025 - 2025</span>
              <h4 className="text-sm md:text-base font-bold text-[#151c27] mt-1">MERN Stack Developer</h4>
              <p className="text-xs md:text-sm text-[#575e70]">Metawish AI, Indore - Building responsive AI dashboards & web apps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="mt-10 md:mt-14 bg-[#151c27] rounded-2xl p-6 md:p-10 text-center text-white shadow-xl">
        <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold mb-2">Let's build something exceptional together</h2>
        <p className="text-xs md:text-sm text-[#c0c6db] mb-6 max-w-lg mx-auto">
          Currently open to freelance opportunities and full-time software engineering roles.
        </p>
        <div className="flex justify-center gap-3">
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=${defaultMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#b0f0d6] text-[#002117] px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold hover:scale-105 transition-transform"
          >
            Get in Touch
          </a>
          <button
            onClick={() => navigate('/projects')}
            className="border border-[#707974] text-white px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            View Projects
          </button>
        </div>
      </section>
    </main>
  );
}
