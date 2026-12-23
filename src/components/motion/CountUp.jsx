'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motionAllowed } from './motionAllowed';

/** Renders e.g. "+5000" and counts up to it on first view. The real value is in the HTML. */
export default function CountUp({ value, className = '' }) {
  const ref = useRef(null);
  const [, prefix, digits, suffix] = value.match(/^(\D*)(\d+)(.*)$/) ?? [null, '', value, ''];

  useEffect(() => {
    const el = ref.current;
    const target = Number(digits);
    if (!motionAllowed() || !Number.isFinite(target)) return undefined;

    const counter = { n: 0 };
    el.textContent = '0';
    let tween;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        tween = gsap.to(counter, {
          n: target,
          duration: Math.min(2.2, 0.9 + target / 2500),
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = String(Math.round(counter.n));
          },
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      tween?.kill();
      el.textContent = digits;
    };
  }, [digits]);

  return (
    <span className={`tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {prefix && <span className="text-(--color-coral)">{prefix}</span>}
        <span ref={ref}>{digits}</span>
        {suffix}
      </span>
    </span>
  );
}
