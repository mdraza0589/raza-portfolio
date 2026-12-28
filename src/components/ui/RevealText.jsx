import React from 'react';
import { motion } from 'motion/react';

/**
 * Editorial masked word-by-word reveal for headings.
 */
export default function RevealText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  inView = true,
}) {
  const words = text.split(' ');
  const motionProps = inView
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 'some' },
      }
    : {
        initial: 'hidden',
        animate: 'visible',
      };

  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: delay,
            },
          },
        }}
        {...motionProps}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '105%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
            >
              {word}
              {idx < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
