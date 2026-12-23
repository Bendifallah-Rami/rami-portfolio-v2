'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../ui/Button';
import Magnetic from '../motion/Magnetic';
import { hasFinePointer, motionAllowed } from '../motion/motionAllowed';
import ApiConsole from './ApiConsole';

const hero = {
  email: 'nr_bendifallah@esi.dz',
  mailtoUrl:
    'mailto:nr_bendifallah@esi.dz?subject=Hello%20from%20your%20portfolio&body=Hello%20Rami%2C%0AI%20came%20across%20your%20portfolio.%0A%0A%5BYour%20message%20here%5D',
  lines: ['Web', 'development'],
  accentLine: '& API Design',
  description:
    "Hi, I'm Rami, a full-stack developer focused on backend development. I build scalable APIs, databases, and functional frontends using different technologies.",
};

export default function Hero() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const dotsRef = useRef(null);

  // The hero recedes as the next section scrolls over it.
  useEffect(() => {
    if (!motionAllowed()) return undefined;
    gsap.registerPlugin(ScrollTrigger);

    const tween = gsap.to(contentRef.current, {
      yPercent: 14,
      opacity: 0.15,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'bottom 85%',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  // The background dots light up around the pointer.
  useEffect(() => {
    if (!hasFinePointer()) return undefined;
    const section = sectionRef.current;
    const dots = dotsRef.current;

    const onMove = (event) => {
      const rect = section.getBoundingClientRect();
      dots.style.setProperty('--dx', `${event.clientX - rect.left}px`);
      dots.style.setProperty('--dy', `${event.clientY - rect.top}px`);
      dots.style.opacity = '1';
    };
    const onLeave = () => {
      dots.style.opacity = '0';
    };
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-svh items-center overflow-hidden px-[clamp(1.5rem,6vw,7rem)] [font-family:var(--font-body)]"
    >
      <div className="glow -left-40 -top-40 h-[38rem] w-[38rem]" />
      <div className="glow glow-coral -bottom-56 -right-32 h-[42rem] w-[42rem]" />
      <div ref={dotsRef} className="hero-dots" aria-hidden="true" />

      <div ref={contentRef} className="relative mx-auto w-full max-w-360 pb-8 pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0">
            <div
              className="hero-in mb-7 inline-flex items-center gap-2.5 text-sm font-semibold text-(--color-muted)"
              style={{ '--d': '80ms' }}
            >
              <span className="hero-ping relative h-2 w-2 rounded-full bg-(--color-accent)" />
              Available for work
            </div>

            <h1 className="m-0 whitespace-nowrap text-[clamp(2.6rem,11.5vw,5.5rem)] lg:text-[clamp(3.9rem,6.6vw,6.4rem)] font-black leading-[1.02] tracking-[-0.03em] [font-family:var(--font-display)]">
              {hero.lines.map((line, index) => (
                <span key={line} className="hero-line text-white">
                  <span style={{ '--d': `${140 + index * 110}ms` }}>{line}</span>
                </span>
              ))}
              <span className="hero-line text-(--color-accent)">
                <span style={{ '--d': '360ms' }}>{hero.accentLine}</span>
              </span>
            </h1>

            <p
              className="hero-in m-0 mt-8 max-w-[46ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-[1.8] text-(--color-muted)"
              style={{ '--d': '560ms' }}
            >
              {hero.description}
            </p>

            <div className="hero-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ '--d': '680ms' }}>
              <Magnetic>
                <Button href="#contact">
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>
              <a href="#projects" className="link-sweep py-2 text-sm font-semibold text-white">
                See my work
              </a>
            </div>
          </div>

          <div className="hero-console min-w-0" style={{ '--d': '420ms' }}>
            <ApiConsole />
          </div>
        </div>

        <div
          className="hero-in mt-12 flex items-center justify-between border-t border-(--color-border) pt-6 text-sm lg:mt-16"
          style={{ '--d': '820ms' }}
        >
          <a href={hero.mailtoUrl} className="link-sweep text-(--color-muted) hover:text-white">
            {hero.email}
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-(--color-muted) transition-colors duration-300 hover:text-white"
          >
            Scroll
            <ArrowDown className="hero-arrow h-4 w-4 text-(--color-coral)" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
