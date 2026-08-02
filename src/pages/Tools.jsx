import React from 'react';

export default function Tools() {
  const skillCategories = [
    {
      category: 'Frontend Development',
      icon: 'web',
      iconBg: 'bg-[#b0f0d6]',
      iconColor: 'text-[#064e3b]',
      skills: [
        { name: 'React.js & React Native', percentage: 95 },
        { name: 'Tailwind CSS', percentage: 98 },
        { name: 'JavaScript / TypeScript', percentage: 92 },
        { name: 'Redux Toolkit / Context API', percentage: 88 },
      ]
    },
    {
      category: 'Backend Architecture',
      icon: 'database',
      iconBg: 'bg-[#ffdad5]',
      iconColor: 'text-[#6b342d]',
      skills: [
        { name: 'Node.js / Express.js', percentage: 92 },
        { name: 'MongoDB / Mongoose', percentage: 90 },
        { name: 'RESTful & GraphQL APIs', percentage: 95 },
        { name: 'MongoDB', percentage: 82 },
      ]
    },
    {
      category: 'DevOps & Tooling',
      icon: 'terminal',
      iconBg: 'bg-[#dce2f7]',
      iconColor: 'text-[#141b2b]',
      skills: [
        { name: 'Git & GitHub Version Control', percentage: 95 },
        { name: 'Docker & Containerization', percentage: 75 },
        { name: 'AWS & Cloud Deployment', percentage: 72 },
        { name: 'Vercel / Netlify / Render', percentage: 90 },
      ]
    }
  ];

  const aiTools = [
    { name: 'Cursor AI IDE', tag: 'Daily', badgeBg: 'bg-[#003527] text-white' },
    { name: 'ChatGPT / GPT-4o', tag: 'Daily', badgeBg: 'bg-[#003527] text-white' },
    { name: 'GitHub Copilot', tag: 'Daily', badgeBg: 'bg-[#003527] text-white' },
    { name: 'Stitch Design AI', tag: 'Daily', badgeBg: 'bg-[#003527] text-white' },
    { name: 'Claude Sonnet 3.5', tag: 'Daily', badgeBg: 'bg-[#003527] text-white' },
    { name: 'Postman API Studio', tag: 'Frequent', badgeBg: 'bg-[#575e70] text-white' },
  ];

  return (
    <main className="pt-20 md:pt-28 pb-12 md:pb-16 max-w-[1120px] mx-auto px-4 md:px-8">
      {/* Header Section */}
      <section className="mb-8 md:mb-12 animate-fade-in-up stagger-1">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center">
          <div className="w-full md:w-1/2">
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#003527] mb-3 leading-tight">
              Mastering the <span className="text-[#151c27]">Digital Craft</span>
            </h1>
            <p className="text-xs md:text-sm text-[#575e70] max-w-xl leading-relaxed">
              A curated collection of technologies I leverage to build scalable, high-performance web applications. From architectural patterns to modern AI-driven development tools.
            </p>
          </div>
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative max-w-[400px] w-full rounded-2xl overflow-hidden ">
              <img
                className="w-full h-full object-cover"
                alt="Developer Tools Graphic"
                src="assets/tools-image.png"
                onError={(e) => {
                  e.currentTarget.src = "assets/projects/profile22.jpg";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12 animate-fade-in-up stagger-2">
        {skillCategories.map((cat, idx) => (
          <section key={idx} className="bg-white p-5 md:p-6 rounded-xl card-shadow border border-[#bfc9c3]/30">
            <div className="flex items-center gap-3 mb-5">
              <span className={`material-symbols-outlined ${cat.iconBg} ${cat.iconColor} p-2 rounded-lg text-lg md:text-xl`}>
                {cat.icon}
              </span>
              <h2 className="text-base md:text-lg font-bold text-[#151c27]">{cat.category}</h2>
            </div>
            <div className="space-y-4">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx}>
                  <div className="flex justify-between mb-1 text-xs md:text-sm font-medium">
                    <span className="text-[#151c27]">{skill.name}</span>
                    <span className="text-[#575e70] font-semibold">{skill.percentage}%</span>
                  </div>
                  <div className="w-full bg-[#e2e8f8] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#064e3b] h-full rounded-full transition-all duration-1000"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* AI Tools & Workflows */}
      <section className="bg-white p-5 md:p-6 rounded-xl card-shadow border border-[#bfc9c3]/30 animate-fade-in-up stagger-3">
        <div className="flex items-center gap-3 mb-5">
          <span className="material-symbols-outlined bg-[#d9dff5] text-[#5c6274] p-2 rounded-lg text-lg md:text-xl">
            smart_toy
          </span>
          <div>
            <h2 className="text-base md:text-lg font-bold text-[#151c27]">AI & Developer Productivity Suite</h2>
            <p className="text-xs text-[#575e70]">Tools leveraged for accelerated prototyping and clean production code</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {aiTools.map((tool, index) => (
            <div
              key={index}
              className="flex flex-col justify-between p-3 bg-[#f0f3ff] rounded-lg border border-[#bfc9c3]/40 text-center"
            >
              <span className="text-xs font-semibold text-[#151c27] mb-2">{tool.name}</span>
              <span className={`${tool.badgeBg} text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider self-center`}>
                {tool.tag}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
