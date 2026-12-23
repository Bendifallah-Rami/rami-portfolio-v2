'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { hasFinePointer, motionAllowed } from './motionAllowed';

/** Pulls its child slightly toward the pointer. Mouse only. */
export default function Magnetic({ children, strength = 0.28, className = 'inline-flex' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!hasFinePointer() || !motionAllowed()) return undefined;

    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      // Measure from the resting position, not the already-shifted one.
      const restX = rect.left - Number(gsap.getProperty(el, 'x'));
      const restY = rect.top - Number(gsap.getProperty(el, 'y'));
      x((event.clientX - restX - rect.width / 2) * strength);
      y((event.clientY - restY - rect.height / 2) * strength);
    };
    const onLeave = () => {
      x(0);
      y(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
