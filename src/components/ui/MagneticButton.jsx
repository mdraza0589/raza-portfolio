import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

/**
 * Subtle magnetic hover wrapper for primary CTAs and key interactive controls.
 * Respects touch devices and reduced-motion automatically.
 */
export default function MagneticButton({
  children,
  strength = 0.26,
  className = '',
  as = 'div',
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={ref}
      data-magnetic=""
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </Component>
  );
}
