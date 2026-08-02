import React from 'react';

export default function Experience() {
  const experiences = [
    {
      role: 'Software Developer',
      company: 'Creditors Academy & LMS Athena',
      period: '2025 - Present',
      points: [
        'Lead developer for LMS Athena, managing end-to-end development of interactive learning modules and student management systems.',
        'Optimized database queries and backend performance at Creditors Academy, resulting in a 30% reduction in platform latency.',
        'Implemented secure authentication flows and payment integrations to streamline user onboarding.'
      ]
    },
    {
      role: 'MERN Stack Developer',
      company: 'Metawish AI, Indore',
      period: '2025 - 2025',
      points: [
        'Developed responsive web applications using React.js and Node.js, focusing on AI-driven dashboard visualizations.',
        'Collaborated with UI/UX teams to translate complex data structures into intuitive user interfaces.',
        'Maintained RESTful APIs and integrated third-party AI services for enhanced automation features.'
      ]
    }
  ];

  const education = [
    {
      degree: 'B.Tech',
      institution: 'IES College of Technology, Bhopal',
      period: '2021 - 2025',
      description: 'Focused on Software Development, Data Structures, Web Technologies, and Cloud Computing frameworks.'
    }
  ];

  return (
    <main className="pt-20 md:pt-28 pb-12 md:pb-16 max-w-[1120px] mx-auto px-4 md:px-8">
      {/* Header Section */}
      <section className="mb-8 md:mb-12 animate-fade-in-up stagger-1">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center">
          <div className="w-full md:w-2/3">
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#003527] mb-3 leading-tight">
              Professional Journey
            </h1>
            <p className="text-xs md:text-sm text-[#575e70] max-w-2xl leading-relaxed">
              A chronological deep-dive into my career as a Software Developer, specializing in full-stack engineering and educational technology ecosystems.
            </p>
          </div>
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative group max-w-[400px] w-full">
              <img
                alt="Mohammad Raza"
                className="w-full h-auto object-cover"
                src="/assets/professional-image.png"
                onError={(e) => {
                  e.currentTarget.src = "/assets/projects/profile22.jpg";
                }}
              />
              <div className="absolute -bottom-3 -right-3 bg-[#064e3b] text-white p-2.5 rounded-lg shadow-lg text-center">
                <p className="text-[9px] uppercase tracking-wider font-semibold text-[#80bea6]">Experience</p>
                <p className="text-xs font-bold">2+ Years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="mb-10 md:mb-14 animate-fade-in-up stagger-2">
        <div className="flex items-center space-x-3 mb-6">
          <span className="material-symbols-outlined text-[#003527] text-2xl">work</span>
          <h2 className="text-lg md:text-2xl font-bold text-[#151c27]">Work Experience</h2>
        </div>

        <div className="relative pl-6 md:pl-8 border-l-2 border-[#bfc9c3]/50 space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative group">
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-[#064e3b] border-2 border-white shadow-sm transition-transform group-hover:scale-125"></div>
              <div className="bg-white p-5 md:p-6 rounded-xl border border-[#bfc9c3]/30 card-shadow">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-1">
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-[#151c27]">{exp.role}</h3>
                    <p className="text-xs md:text-sm font-semibold text-[#003527]">{exp.company}</p>
                  </div>
                  <span className="inline-block px-3 py-1 bg-[#e2e8f8] rounded-full text-[10px] md:text-xs font-semibold text-[#404758] self-start">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 mt-2">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start">
                      <span className="material-symbols-outlined text-[#064e3b] mr-2 mt-0.5 text-base">check_circle</span>
                      <p className="text-xs md:text-sm text-[#575e70] leading-relaxed">{pt}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="animate-fade-in-up stagger-3">
        <div className="flex items-center space-x-3 mb-6">
          <span className="material-symbols-outlined text-[#003527] text-2xl">school</span>
          <h2 className="text-lg md:text-2xl font-bold text-[#151c27]">Education</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {education.map((edu, idx) => (
            <div key={idx} className="md:col-span-3 bg-white p-5 md:p-6 rounded-xl border border-[#bfc9c3]/30 card-shadow flex items-start gap-4">
              <div className="p-3 bg-[#b0f0d6] rounded-xl text-[#064e3b]">
                <span className="material-symbols-outlined text-2xl md:text-3xl">history_edu</span>
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-[#151c27]">{edu.degree}</h3>
                <p className="text-xs md:text-sm font-semibold text-[#003527] mb-1">{edu.institution}</p>
                <p className="text-xs md:text-sm text-[#575e70] mb-3 leading-relaxed">{edu.description}</p>
                <span className="px-3 py-1 bg-[#f0f3ff] text-[#575e70] rounded text-[10px] md:text-xs font-medium">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
