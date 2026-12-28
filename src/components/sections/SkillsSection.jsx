import React from 'react';
import { motion } from 'motion/react';
import {
  SiReact,
  SiExpo,
  SiRedux,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiGit,
  SiGithub,
  SiPostman,
  SiNetlify,
  SiVercel,
  SiGoogleplay,
  SiAppstore,
  SiFigma,
} from 'react-icons/si';
import {
  Server,
  ShieldCheck,
  Database,
  Code2,
  Sparkles,
  Search,
  Layers,
  Workflow,
  Binary,
  MessageSquare,
  Globe,
  Smartphone,
} from 'lucide-react';
import { SKILL_CATEGORIES, DELIVERY_SERVICES } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import SpotlightSurface from '../ui/SpotlightSurface';

const ICON_MAP = {
  react: SiReact,
  expo: SiExpo,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss3,
  js: SiJavascript,
  node: SiNodedotjs,
  express: SiExpress,
  api: Server,
  mongo: SiMongodb,
  mongoose: Database,
  postgres: SiPostgresql,
  prisma: SiPrisma,
  auth: ShieldCheck,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vscode: Code2,
  netlify: SiNetlify,
  vercel: SiVercel,
  playstore: SiGoogleplay,
  appstore: SiAppstore,
  domain: Globe,
  figma: SiFigma,
  ai: Sparkles,
  spark: Sparkles,
  openai: MessageSquare,
  search: Search,
  layers: Layers,
  mcp: Workflow,
  dsa: Binary,
};

export default function SkillsSection({ index = '02' }) {
  return (
    <section
      id="skills"
      className="relative py-16 sm:py-20 md:py-32 border-b border-[#A7B8CC]/10 bg-[#192630]/45"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index={index}
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          description="Core technologies, frameworks, cloud tools, and AI-assisted workflows used across cross-platform mobile and full-stack web applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.55,
                delay: catIdx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightSurface className="h-full rounded-xl border border-[#A7B8CC]/15 bg-[#202F3A] p-5 sm:p-6 md:p-7 transition-colors duration-300 hover:border-[#4C9AFF]/35">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#A7B8CC]/12">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="font-mono text-xs text-[#4C9AFF]">
                        {category.index}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#E8EDF2]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-xs md:text-sm text-[#8B9BAA] leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.items.map((item) => {
                    const Icon = ICON_MAP[item.iconKey] || Code2;
                    return (
                      <motion.div
                        key={item.name}
                        whileHover={{ y: -2 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                        className="group inline-flex max-w-full items-center gap-2 rounded-md border border-[#A7B8CC]/14 bg-[#192630] px-3 py-2 text-xs md:text-[13px] font-medium text-[#E8EDF2] transition-colors duration-200 hover:border-[#4C9AFF]/45 hover:bg-[#101820]"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#8B9BAA] transition-colors duration-200 group-hover:text-[#70C1B3]" />
                        <span className="break-words">{item.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </SpotlightSurface>
            </motion.div>
          ))}
        </div>

        {/* End-to-End Delivery & Launch Features */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {DELIVERY_SERVICES.map((service, sIdx) => {
            const ServiceIcon = service.iconKey === 'smartphone' ? Smartphone : Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: sIdx * 0.08 }}
              >
                <SpotlightSurface className="h-full rounded-xl border border-[#A7B8CC]/18 bg-[#101820]/75 p-5 sm:p-6 md:p-7 transition-colors duration-300 hover:border-[#4C9AFF]/45">
                  <div className="flex items-start gap-4">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${
                        service.iconKey === 'smartphone'
                          ? 'border-[#70C1B3]/30 bg-[#70C1B3]/10 text-[#70C1B3]'
                          : 'border-[#4C9AFF]/30 bg-[#4C9AFF]/10 text-[#4C9AFF]'
                      }`}
                    >
                      <ServiceIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B9BAA]">
                        {service.label}
                      </p>
                      <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#E8EDF2] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#8B9BAA] leading-relaxed">
                        {service.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-[#A7B8CC]/15 bg-[#192630] px-2.5 py-0.5 font-mono text-[10px] text-[#A7B8CC]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
