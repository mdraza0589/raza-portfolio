import React, { forwardRef, useImperativeHandle, useRef } from 'react';

/**
 * Applies a subtle radial mouse-following spotlight using CSS custom properties
 * so pointer movement never triggers React re-renders.
 */
const SpotlightSurface = forwardRef(function SpotlightSurface(
  { children, className = '', as: Tag = 'div', ...props },
  forwardedRef
) {
  const localRef = useRef(null);
  const rafRef = useRef(null);

  useImperativeHandle(forwardedRef, () => localRef.current);

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse' || !localRef.current) return;
    const rect = localRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!localRef.current) return;
      localRef.current.style.setProperty('--mx', `${px}px`);
      localRef.current.style.setProperty('--my', `${py}px`);
      localRef.current.style.setProperty('--spot-opacity', '1');
    });
  };

  const handleLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (localRef.current) {
      localRef.current.style.setProperty('--spot-opacity', '0');
    }
  };

  return (
    <Tag
      ref={localRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`spotlight-surface ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
});

export default SpotlightSurface;
