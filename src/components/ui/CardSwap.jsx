'use client';

import { Children, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { motionAllowed } from '../motion/motionAllowed';

// Everything is relative to the card, so the stack fits its column at any width.
const slotProps = (slot, total) => ({
  // Clear the px offset GSAP would otherwise read from the server-rendered transform.
  x: 0,
  y: 0,
  xPercent: slot * 13,
  yPercent: slot * -11,
  scale: 1 - slot * 0.06,
  opacity: 1,
  zIndex: total - slot,
});

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * A stack of cards showing `active` in front, the rest fanned behind it in order.
 * Controlled: the parent owns `active`, so whatever it displays always matches the front card.
 */
export default function CardSwap({ active, onSelect, cardProps, className = '', children }) {
  const cards = Children.toArray(children);
  const total = cards.length;
  const elsRef = useRef([]);
  const previousRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const previous = previousRef.current;
    previousRef.current = active;
    const slotOf = (index, front) => (index - front + total) % total;

    elsRef.current.slice(0, total).forEach((el, index) => {
      if (!el) return;
      const slot = slotOf(index, active);
      const target = slotProps(slot, total);
      gsap.killTweensOf(el);

      if (previous === null || previous === active || !motionAllowed()) {
        gsap.set(el, target);
        return;
      }

      if (slot > slotOf(index, previous)) {
        // Leaving the front: drop and fade out, then slide in at the back.
        gsap
          .timeline()
          .to(el, { yPercent: '+=26', opacity: 0, duration: 0.38, ease: 'power2.in' })
          .set(el, { ...target, opacity: 0, yPercent: target.yPercent - 14 })
          .to(el, { ...target, duration: 0.7, ease: 'power3.out' });
        return;
      }

      gsap.to(el, { ...target, duration: 0.95, delay: 0.12, ease: 'expo.out' });
    });
  }, [active, total]);

  useEffect(() => {
    const els = elsRef.current;
    return () => {
      gsap.killTweensOf(els.filter(Boolean));
      previousRef.current = null;
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      {cards.map((card, index) => (
        <button
          key={card.key ?? index}
          ref={(el) => {
            elsRef.current[index] = el;
          }}
          type="button"
          onClick={() => onSelect(index)}
          aria-pressed={index === active}
          {...cardProps?.(index)}
          // Matches slotProps so the server-rendered stack doesn't jump on hydration.
          style={{
            zIndex: total - index,
            transform: `translate(${index * 13}%, ${index * -11}%) scale(${1 - index * 0.06})`,
          }}
          className="absolute bottom-0 left-0 aspect-4/3 w-[79%] origin-center overflow-hidden rounded-3xl border border-(--color-border) bg-(--color-surface) text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] will-change-transform"
        >
          {card}
        </button>
      ))}
    </div>
  );
}
