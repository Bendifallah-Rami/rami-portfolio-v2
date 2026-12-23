'use client';

import { useEffect, useRef } from 'react';

// One observer shared by every reveal on the page.
let observer;

const observe = (el) => {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
        // Also reveal anything already scrolled past (anchor jumps, reloads mid-page).
        if (!isIntersecting && boundingClientRect.top > 0) return;
        target.setAttribute('data-revealed', '');
        observer.unobserve(target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  observer.observe(el);
  return () => observer.unobserve(el);
};

/**
 * Animates its box in the first time it is scrolled into view.
 * Wrap cards rather than replacing them, so their own hover transitions keep working.
 */
export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => observe(ref.current), []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={className}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
