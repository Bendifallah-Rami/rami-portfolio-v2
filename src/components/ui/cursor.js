'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { hasFinePointer, motionAllowed } from '../motion/motionAllowed';

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"]';

/**
 * A small dot with a trailing ring, alongside the native cursor.
 * - over links and buttons the ring grows and turns coral
 * - over [data-cursor="Label"] it fills and shows the label
 * Mouse only; never rendered visible on touch or with reduced motion.
 */
export default function Cursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!hasFinePointer() || !motionAllowed()) return undefined;

    const root = rootRef.current;
    const move = (el, duration) => {
      const x = gsap.quickTo(el, 'x', { duration, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration, ease: 'power3.out' });
      return (px, py, jump) => {
        x(px, jump ? px : undefined);
        y(py, jump ? py : undefined);
      };
    };
    const moveDot = move(dotRef.current, 0.08);
    const moveRing = move(ringRef.current, 0.38);

    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      // First sighting: appear at the pointer instead of flying in from the corner.
      const jump = root.dataset.visible !== 'true';
      moveDot(event.clientX, event.clientY, jump);
      moveRing(event.clientX, event.clientY, jump);
      root.dataset.visible = 'true';
    };

    const onOver = (event) => {
      const labelled = event.target.closest?.('[data-cursor]');
      if (labelled) {
        labelRef.current.textContent = labelled.dataset.cursor;
        root.dataset.state = 'label';
      } else {
        root.dataset.state = event.target.closest?.(INTERACTIVE) ? 'link' : 'idle';
      }
    };

    const onLeave = () => {
      root.dataset.visible = 'false';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-visible="false"
      data-state="idle"
      aria-hidden="true"
      className="group/cursor pointer-events-none fixed inset-0 z-150 opacity-0 transition-opacity duration-200 data-[visible=true]:opacity-100"
    >
      <div ref={ringRef} className="absolute left-0 top-0">
        <div className="absolute flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 scale-[0.42] items-center justify-center rounded-full border-2 border-(--color-accent)/70 transition-[transform,background-color,border-color] duration-300 ease-(--ease-default) group-data-[state=link]/cursor:scale-[0.62] group-data-[state=link]/cursor:border-(--color-coral) group-data-[state=link]/cursor:bg-(--color-coral)/15 group-data-[state=label]/cursor:scale-100 group-data-[state=label]/cursor:border-transparent group-data-[state=label]/cursor:bg-(--color-coral)">
          <span
            ref={labelRef}
            className="text-xs font-bold text-[#12141D] opacity-0 transition-opacity duration-200 [font-family:var(--font-display)] group-data-[state=label]/cursor:opacity-100"
          />
        </div>
      </div>
      <div ref={dotRef} className="absolute left-0 top-0">
        <div className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-accent) transition-transform duration-200 group-data-[state=label]/cursor:scale-0 group-data-[state=link]/cursor:scale-0" />
      </div>
    </div>
  );
}
