'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motionAllowed } from './motionAllowed';

/**
 * Site-wide motion plumbing, mounted once in the root layout:
 * smooth scrolling (Lenis driven by GSAP's ticker), the scroll progress bar,
 * and pointer coordinates (--mx / --my) for buttons and spotlight cards.
 */
export default function MotionRoot() {
  const barRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Tells the head script's failsafe that reveals are being handled.
    document.documentElement.setAttribute('data-hydrated', '');
    if (!motionAllowed()) return undefined;

    const lenis = new Lenis({ lerp: 0.11, anchors: true, stopInertiaOnNavigate: true });
    const tick = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const el = event.target.closest?.('.spot-card, .btn-accent');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-130 h-0.75 origin-left bg-linear-to-r from-(--color-accent) to-(--color-coral)"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}
