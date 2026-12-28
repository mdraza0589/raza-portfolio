import React from 'react';
import { motion } from 'motion/react';
import RevealText from './RevealText';

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end md:justify-between gap-5 sm:gap-6 mb-9 sm:mb-12 md:mb-16 ${className}`}
    >
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <span className="font-mono text-xs text-[#4C9AFF] tracking-wider">{index}</span>
          <span className="font-mono text-xs text-[#A7B8CC]/50">-</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B9BAA]">
            {eyebrow}
          </span>
        </motion.div>

        <RevealText
          text={title}
          as="h2"
          className="font-display text-[1.9rem] sm:text-4xl md:text-[2.75rem] font-semibold text-[#E8EDF2] leading-[1.08] tracking-[-0.03em]"
        />

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-sm md:text-base text-[#8B9BAA] leading-relaxed max-w-xl"
          >
            {description}
          </motion.p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
