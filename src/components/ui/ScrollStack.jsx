'use client';

import { Children, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionAllowed } from '../motion/motionAllowed';
import './ScrollStack.css';

/**
 * Cards that pile up while scrolling. Pinning is pure CSS (position: sticky), so it can't
 * drift from the real layout; GSAP only scales and dims the cards underneath.
 */
export default function ScrollStack({ children, className = '' }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!motionAllowed()) return undefined;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const slots = gsap.utils.toArray('.scroll-stack-slot');
      const last = slots[slots.length - 1];

      slots.slice(0, -1).forEach((slot, index) => {
        const depth = slots.length - 1 - index;
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: slots[index + 1],
              start: 'top 80%',
              endTrigger: last,
              end: 'top 20%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(slot.querySelector('.scroll-stack-card'), { scale: 1 - depth * 0.045 }, 0)
          .to(slot.querySelector('.scroll-stack-shade'), { opacity: 0.55 }, 0);
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={`scroll-stack ${className}`.trim()}>
      {Children.map(children, (child, index) => (
        <div className="scroll-stack-slot" style={{ '--i': index }}>
          <div className="scroll-stack-card">
            {child}
            <div className="scroll-stack-shade" aria-hidden="true" />
          </div>
        </div>
      ))}
    </div>
  );
}
