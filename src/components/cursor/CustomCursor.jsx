import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Custom desktop cursor with a crisp center dot, smooth trailing ring,
 * and contextual hover labels driven by `data-cursor` attributes.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [variant, setVariant] = useState('default'); // 'default' | 'interactive' | 'label' | 'pressed'
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current || !labelRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const pill = labelRef.current;

    gsap.set([dot, ring, pill], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    const pillX = gsap.quickTo(pill, 'x', { duration: 0.28, ease: 'power3.out' });
    const pillY = gsap.quickTo(pill, 'y', { duration: 0.28, ease: 'power3.out' });

    const revealCursor = () => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25, ease: 'power2.out' });
      }
    };

    const handleMove = (e) => {
      revealCursor();
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      pillX(e.clientX);
      pillY(e.clientY);
    };

    const resolveTargetState = (target) => {
      if (!(target instanceof Element)) {
        setLabel('');
        setVariant('default');
        return;
      }

      const labeledEl = target.closest('[data-cursor]');
      if (labeledEl) {
        const cursorText = labeledEl.getAttribute('data-cursor') || '';
        if (cursorText) {
          setLabel(cursorText);
          setVariant('label');
          return;
        }
      }

      const interactiveEl = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-magnetic]'
      );
      if (interactiveEl) {
        setLabel('');
        setVariant('interactive');
        return;
      }

      setLabel('');
      setVariant('default');
    };

    const handlePointerOver = (e) => {
      resolveTargetState(e.target);
    };

    const handleDown = () => {
      setVariant((prev) => (prev === 'label' ? prev : 'pressed'));
    };

    const handleUp = (e) => {
      resolveTargetState(e.target);
    };

    const handleLeave = () => {
      visibleRef.current = false;
      gsap.to([dot, ring, pill], { opacity: 0, duration: 0.2, ease: 'power2.out' });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current || !labelRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const pill = labelRef.current;

    if (variant === 'label') {
      gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2, ease: 'power2.out' });
      gsap.to(ring, {
        scale: 1.9,
        opacity: 0,
        duration: 0.22,
        ease: 'power2.out',
      });
      gsap.to(pill, {
        opacity: 1,
        scale: 1,
        duration: 0.24,
        ease: 'power3.out',
      });
    } else if (variant === 'interactive') {
      gsap.to(dot, {
        scale: 0.65,
        opacity: 1,
        backgroundColor: '#4C9AFF',
        duration: 0.2,
      });
      gsap.to(ring, {
        scale: 1.55,
        opacity: visibleRef.current ? 1 : 0,
        borderColor: 'rgba(76, 154, 255, 0.8)',
        backgroundColor: 'rgba(76, 154, 255, 0.08)',
        duration: 0.25,
        ease: 'power3.out',
      });
      gsap.to(pill, { opacity: 0, scale: 0.85, duration: 0.16 });
    } else if (variant === 'pressed') {
      gsap.to(dot, { scale: 1.4, opacity: 1, duration: 0.12 });
      gsap.to(ring, { scale: 0.82, opacity: visibleRef.current ? 1 : 0, duration: 0.12 });
      gsap.to(pill, { opacity: 0, scale: 0.85, duration: 0.12 });
    } else {
      gsap.to(dot, {
        scale: 1,
        opacity: visibleRef.current ? 1 : 0,
        backgroundColor: '#E8EDF2',
        duration: 0.2,
      });
      gsap.to(ring, {
        scale: 1,
        opacity: visibleRef.current ? 1 : 0,
        borderColor: 'rgba(167, 184, 204, 0.45)',
        backgroundColor: 'rgba(76, 154, 255, 0)',
        duration: 0.28,
        ease: 'power3.out',
      });
      gsap.to(pill, { opacity: 0, scale: 0.85, duration: 0.16 });
    }
  }, [variant, enabled, label]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Center crisp dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[#E8EDF2] will-change-transform"
      />
      {/* Trailing smooth circle */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-[#A7B8CC]/45 will-change-transform"
      />
      {/* Contextual label pill */}
      <div
        ref={labelRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full bg-[#4C9AFF] px-3.5 py-1.5 text-[11px] font-mono font-medium uppercase tracking-wider text-[#101820] shadow-lg whitespace-nowrap will-change-transform"
      >
        {label}
      </div>
    </div>
  );
}
