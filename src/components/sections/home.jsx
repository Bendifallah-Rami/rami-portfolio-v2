'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronsLeftRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../ui/Button';
import { motionAllowed } from '../motion/motionAllowed';
import OrderDemo from './OrderDemo';
import './hero.css';

const description =
  "Hi, I'm Rami, a full-stack developer focused on backend development. I build scalable APIs, databases, and functional frontends using different technologies.";

const clamp = (value) => Math.min(100, Math.max(0, value));

/**
 * One side of the hero. Both sides render the same content in the same place, so the seam can
 * cross any word or row. Screen readers and the keyboard get the back copy of the text and the
 * front copy of the order screen; the pointer can use whichever copy is showing.
 */
function Plane({ side, demo }) {
  const duplicate = side === 'front';
  const hidden = duplicate || undefined;
  const tabIndex = duplicate ? -1 : undefined;
  const Title = duplicate ? 'p' : 'h1';

  return (
    <div className="hero-plane" data-side={side}>
      <div className="hero-content">
        <Title className="hero-title" aria-hidden={hidden}>
          <span className="hero-line">
            <span style={{ '--d': '120ms' }}>
              Web <br className="md:hidden" />
              development
            </span>
          </span>
          <span className="hero-line hero-accent">
            <span style={{ '--d': '240ms' }}>&amp; API Design</span>
          </span>
        </Title>

        <div className="hero-body">
          <div className="hero-in" style={{ '--d': '420ms' }} aria-hidden={hidden}>
            <p className="hero-lead">{description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button href="#contact" data-sync="talk" tabIndex={tabIndex}>
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <a href="#projects" data-sync="work" tabIndex={tabIndex} className="hero-link">
                See my work
              </a>
            </div>
          </div>
          <div className="hero-in" style={{ '--d': '540ms' }}>
            <OrderDemo side={side} {...demo} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const knobRef = useRef(null);
  // Seam position, 0 (all code) to 100 (all interface), kept out of React: it changes every frame.
  const seamRef = useRef({ value: 60, rest: 60, moved: false });
  const runRef = useRef(null);
  const dragRef = useRef(null);

  const [qty, setQty] = useState(2);
  // -1 idle, 0-3 the row being processed, 4 done
  const [step, setStep] = useState(-1);

  const applySeam = () => {
    const { value } = seamRef.current;
    sectionRef.current.style.setProperty('--seam', value.toFixed(2));
    const now = Math.round(value);
    knobRef.current.setAttribute('aria-valuenow', now);
    knobRef.current.setAttribute('aria-valuetext', `${now}% interface, ${100 - now}% code`);
  };

  // At rest the seam crosses the middle of the order screen.
  useEffect(() => {
    const measure = () => {
      const seam = seamRef.current;
      const section = sectionRef.current.getBoundingClientRect();
      const card = sectionRef.current.querySelector('.order').getBoundingClientRect();
      const centre = ((card.left + card.width / 2 - section.left) / section.width) * 100;
      const depth = (card.top + card.height / 2 - section.top) / section.height;
      // Inverse of --x in hero.css, corrected for the slant at the card's height.
      seam.rest = clamp((centre - 4 * (1 - 2 * depth) + 5) / 1.1);
      if (seam.moved) return;
      seam.value = seam.rest;
      applySeam();
    };

    measure();
    document.fonts?.ready.then(() => sectionRef.current && measure());
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Scrolling away wipes the lime plane off, leaving the navy one to lead into the page.
  useEffect(() => {
    if (!motionAllowed()) return undefined;
    gsap.registerPlugin(ScrollTrigger);

    const tween = gsap.to(sectionRef.current, {
      '--exit': 1,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        // clamp: on tall screens the hero already ends above 88%, and must still start at rest.
        start: 'clamp(bottom 88%)',
        end: 'bottom 20%',
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => () => {
    runRef.current?.kill();
    gsap.killTweensOf(seamRef.current);
  }, []);

  // Stops whatever is moving the seam (entrance or demo) and picks it up where it is.
  const takeSeam = () => {
    const seam = seamRef.current;
    const section = sectionRef.current;
    gsap.killTweensOf(seam);
    seam.value = clamp(parseFloat(getComputedStyle(section).getPropertyValue('--seam')));
    seam.moved = true;
    applySeam();
    section.dataset.live = '';
  };

  const placeOrder = () => {
    if (step >= 0 && step < 4) return;
    const seam = seamRef.current;
    runRef.current?.kill();
    takeSeam();

    const run = gsap.timeline();
    const slide = (to, duration, at) => {
      if (!motionAllowed()) return;
      // Function values are read when the tween starts, so a resize in between is respected.
      run.to(seam, { value: to, duration, ease: 'power3.inOut', onUpdate: applySeam }, at);
    };

    setStep(0);
    slide(4, 1, 0.1);
    [1.35, 1.95, 2.55, 3.15].forEach((at, index) => run.call(() => setStep(index + 1), null, at));
    slide(98, 1.1, 3.8);
    slide(() => seam.rest, 1, 6.6);
    run.call(() => {
      // Stays where the visitor put it if they took over during the demo.
      seam.moved = Math.abs(seam.value - seam.rest) > 1;
      setStep(-1);
    }, null, 7.8);
    runRef.current = run;
  };

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    takeSeam();
    dragRef.current = { x: event.clientX, from: seamRef.current.value };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const width = sectionRef.current.offsetWidth;
    seamRef.current.value = clamp(drag.from + ((event.clientX - drag.x) / width / 1.1) * 100);
    applySeam();
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const onKeyDown = (event) => {
    if (!/^(Arrow|Home|End)/.test(event.key)) return;
    takeSeam();
    const { value } = seamRef.current;
    const next = {
      ArrowLeft: value - 5,
      ArrowDown: value - 5,
      ArrowRight: value + 5,
      ArrowUp: value + 5,
      Home: 0,
      End: 100,
    }[event.key];
    event.preventDefault();
    seamRef.current.value = clamp(next);
    applySeam();
  };

  const demo = { qty, step, onQty: setQty, onOrder: placeOrder };

  return (
    <section id="home" ref={sectionRef} className="hero">
      <Plane side="back" demo={demo} />
      <Plane side="front" demo={demo} />
      <div className="hero-seam" aria-hidden="true" />

      <div className="hero-handle">
        <span className="hero-side" data-side="front" aria-hidden="true">
          <span className="sm:hidden">Screen</span>
          <span className="max-sm:hidden">What you see</span>
        </span>
        <button
          ref={knobRef}
          type="button"
          role="slider"
          aria-label="Slide between the interface and the code behind it"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={60}
          data-cursor="Drag"
          className="hero-knob"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
        >
          <ChevronsLeftRight className="h-6 w-6" aria-hidden="true" />
        </button>
        <span className="hero-side" data-side="back" aria-hidden="true">
          <span className="sm:hidden">Code</span>
          <span className="max-sm:hidden">What runs it</span>
        </span>
      </div>
    </section>
  );
}
