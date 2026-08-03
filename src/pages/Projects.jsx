import React, { useState } from 'react';

const projectsData = [
  // WEB APPLICATIONS
  {
    id: 'unicx-web',
    title: 'Unicx',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'React-based platform with optimized performance, intelligent workflow automation, and real-time analytics.',
    tags: ['React.js', 'Node.js', 'Tailwind'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/unicx.png',
    fallbackImg: '/assets/projects/unicx.png',
    link: 'https://www.unicx.in',
  },
  {
    id: 'vedaro-web',
    title: 'Vedaro',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'User-friendly web UI with modern front-end design for Jewellery business management and catalog showcase.',
    tags: ['React.js', 'Tailwind', 'Express', 'MongoDB'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/vedaro.png',
    fallbackImg: '/assets/projects/vedaro.png',
    link: 'https://vedaro.in/',
  },
  {
    id: 'basilstar-web',
    title: 'Basilstar',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'Professional Stock Market Website providing real-time ticker insights, interactive charting, and portfolio tracking.',
    tags: ['React.js', 'Tailwind', 'Redux'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/basilstar.png',
    fallbackImg: '/assets/projects/basilstar.png',
    link: 'https://www.basilstar.com/',
  },
  {
    id: 'metawish-web',
    title: 'Metawish AI',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'Full-stack AI platform featuring generative tools, reusable UI components, and automated workflow integration.',
    tags: ['React.js', 'OpenAI', 'Node.js'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/metawish.png',
    fallbackImg: '/assets/projects/metawish.png',
    link: 'https://metawish.ai/',
  },
  {
    id: 'kisan-seva-web',
    title: 'Kisan Seva App',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'Provides crop details, government agricultural schemes, market rates, and farming information for agricultural empowerment.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/crop.png',
    fallbackImg: '/assets/projects/crop.png',
    link: 'https://new-kisan-app.vercel.app/user/main/main.html',
  },
  {
    id: 'easeshope-web',
    title: 'EaseShope',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'E-commerce platform with user authentication, product catalog, cart management, checkout, and admin dashboard routes.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/e-commerce.png',
    fallbackImg: '/assets/projects/e-commerce.png',
    link: 'https://shopease-mern.vercel.app/',
  },
  {
    id: 'athena-lms-web',
    title: 'LMS Athena',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'Learning Management System for educational institutions, featuring course management, student dashboards, and live modules.',
    tags: ['React.js', 'Node.js', 'AWS', 'MongoDB'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/lmsathena.png',
    fallbackImg: '/assets/projects/lmsathena.png',
    link: 'https://lmsathena.com/',
  },
  {
    id: 'buildora-web',
    title: 'Buildora',
    category: 'web',
    categoryLabel: 'Web Application',
    description: 'Interactive browser-based Image Editor and video editor with canvas filters, layer controls, and export tools.',
    tags: ['React.js', 'Canvas API', 'Tailwind'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/buildora.png',
    fallbackImg: '/assets/projects/buildora.png',
    link: 'https://buildora.lmsathena.com/',
  },

  // MOBILE APPLICATIONS 

  {
    id: 'youlite-mobile',
    title: 'Youlite',
    category: 'mobile',
    categoryLabel: 'Mobile Application ',
    description: 'Created a mobile application for managing and exploring lighting products in an e-commerce environment.',
    tags: ['React Native', 'Node.js', 'E-Commerce API', 'Redux'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/youlite.png',
    fallbackImg: '/assets/projects/youlite.png',
    link: ''
  },

  {
    id: 'basilstar-mobile',
    title: 'Basilstar Mobile',
    category: 'mobile',
    categoryLabel: 'Mobile Application ',
    description: 'Developed a stock market application with real-time market insights and an interactive user interface.',
    tags: ['React Native', 'Redux', 'Node.js'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/basilstar.png',
    fallbackImg: '/assets/projects/basilstar.png',
    link: '',
  },
  {
    id: 'athena-k12-mobile',
    title: 'Athena K12',
    category: 'mobile',
    categoryLabel: 'Mobile Application ',
    description: 'Developed a cross-platform Learning Management System (LMS) mobile application using React Native, featuring authentication, course management, dashboards, and API integration.',
    tags: ['React Native', 'Node.js', 'Redux', 'REST API'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/k12.jpg',
    fallbackImg: '/assets/projects/k12.jpg',
    link: '',
  },
  {
    id: 'vedaro-mobile',
    title: 'Vedaro Mobile',
    category: 'mobile',
    categoryLabel: 'Mobile Application ',
    description: 'Built a staff management application for a jewellery business to streamline internal operations and attendance.',
    tags: ['React Native', 'Express', 'MongoDB', 'Tailwind'],
    colSpan: 'md:col-span-6',
    image: '/assets/projects/vedaro.png',
    fallbackImg: '/assets/projects/vedaro.png',
    link: ''
  },

];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'mobile', label: 'Mobile Applications ' },
    { id: 'web', label: 'Web Applications' },
  ];

  return (
    <main className="pt-20 md:pt-28 pb-12 md:pb-16 max-w-[1120px] mx-auto px-4 md:px-8">
      {/* Hero Header */}
      <section className="mb-8 md:mb-12 animate-fade-in-up stagger-1">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center">
          <div className="flex-1">
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#151c27] mb-3 leading-tight">
              Selected Works & <br className="hidden sm:inline" />
              <span className="text-[#064e3b]">Digital Solutions</span>
            </h1>
            <p className="text-xs md:text-sm text-[#404944] max-w-2xl leading-relaxed">
              A curated showcase of my engineering projects categorized into high-performance Web Applications and cross-platform Mobile Applications built with React Native.
            </p>
          </div>
          <div className="w-full md:w-1/3 max-w-[400px]">
            <img
              alt="Projects Illustration"
              className="w-full h-full object-cover"
              src="/assets/project-image.png"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80";
              }}
            />
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <div className="flex flex-nowrap overflow-x-auto gap-2 md:gap-3 mb-8 animate-fade-in-up stagger-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold border transition-colors ${activeFilter === cat.id
              ? 'bg-[#064e3b] text-white border-[#064e3b] shadow-sm'
              : 'bg-white text-[#151c27] border-[#bfc9c3] hover:bg-[#f0f3ff]'
              }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 animate-fade-in-up stagger-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`group bg-white rounded-xl overflow-hidden card-shadow border border-[#bfc9c3]/30 flex flex-col justify-between ${project.colSpan}`}
          >
            <div className="flex flex-row-reverse md:flex-row h-full">
              <div className="p-3 md:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base md:text-xl font-bold text-[#151c27]">{project.title}</h3>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-[#e7eefe] text-[#003527]">
                      {project.category === 'mobile' ? 'Mobile' : 'Web'}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-[#575e70] mb-2 md:mb-3 leading-relaxed line-clamp-2 md:line-clamp-none">
                    {project.description}
                  </p>
                  {project.link && (
                    <div className="text-[10px] md:text-xs text-[#064e3b] font-mono mb-2 md:mb-4 opacity-75 pointer-events-none truncate flex items-center gap-1 select-none">
                      <span>{project.link}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 bg-[#f0f3ff] text-[#575e70] text-[10px] md:text-xs font-medium rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-1/2 md:w-2/5 min-h-[110px] md:min-h-[220px] overflow-hidden bg-[#e7eefe] relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = project.fallbackImg;
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
