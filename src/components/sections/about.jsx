'use client';

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { MoveHorizontal } from 'lucide-react';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { motionAllowed } from '../motion/motionAllowed';
import { aboutLeads, aboutStory } from '../../data/about';
import './about.css';

const LAST = aboutLeads.length - 1;
const RESTING = 3; // where the intro stops, and what is shown without JavaScript or motion
const WORDS_PER_SECOND = 200 / 60;
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const secondsAt = (step) => {
  const words = aboutStory
    .filter(({ from }) => from <= step)
    .reduce((sum, { text }) => sum + text.split(/\s/).length, 0);
  return Math.round(words / WORDS_PER_SECOND);
};

const punctuationAt = (end, step) => {
  const since = Object.keys(end ?? {}).filter((key) => Number(key) <= step);
  return since.length ? end[since.at(-1)] : '';
};

const visibleWords = (text) =>
  [...text.querySelectorAll('.about-word')].filter((word) => word.offsetParent);

/** Largest type size at which the text still fits its box. */
const fit = (text) => {
  const box = text.parentElement;
  let low = 12;
  let high = Math.min(box.clientHeight, box.clientWidth / 3);
  const words = visibleWords(text);
  while (high - low > 0.5) {
    const size = (low + high) / 2;
    text.style.fontSize = `${size}px`;
    const fits =
      text.offsetHeight <= box.clientHeight &&
      words.every((word) => word.offsetWidth <= box.clientWidth);
    if (fits) low = size;
    else high = size;
  }
  text.style.fontSize = `${low}px`;
  // Underlines bridge the space to the next word, except where the line breaks
  words.forEach((word, index) =>
    word.toggleAttribute('data-line-end', words[index + 1]?.offsetTop > word.offsetTop)
  );
};

/** The same introduction at six lengths: the bar decides how much of it is told. */
export default function About() {
  const frameRef = useRef(null);
  const textRef = useRef(null);
  const before = useRef(null); // where each word was just before the step changed
  const intro = useRef(null);
  const [step, setStep] = useState(RESTING);

  const goTo = (next) => {
    if (!textRef.current) return; // the intro can fire while the page is being left
    before.current = new Map(
      visibleWords(textRef.current).map((word) => [
        word,
        { rect: word.getBoundingClientRect(), opacity: getComputedStyle(word).opacity },
      ])
    );
    setStep(next);
  };

  const takeOver = () => intro.current?.kill();

  // Refit the text, then let every word travel from where it was to where it is now. Native
  // animations rather than GSAP, which moves hidden words in the DOM to measure them.
  useIsoLayoutEffect(() => {
    const text = textRef.current;
    const from = before.current;
    before.current = null;

    text.getAnimations({ subtree: true }).forEach((animation) => {
      if (!(animation instanceof CSSTransition)) animation.cancel();
    });
    fit(text);
    if (!from || !motionAllowed()) return;

    let added = 0;
    visibleWords(text)
      .map((word) => [word, from.get(word), word.getBoundingClientRect()])
      .forEach(([word, old, now]) => {
        if (old) {
          const { rect, opacity } = old;
          const move = `translate(${rect.left - now.left}px, ${rect.top - now.top}px) scale(${rect.height / now.height})`;
          word.animate([{ transform: move, opacity }, { transform: 'none', opacity: 1 }], {
            duration: 700,
            easing: EASE,
          });
        } else {
          word.animate([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], {
            duration: 550,
            delay: 120 + added * 25,
            easing: EASE,
            fill: 'backwards',
          });
          added += 1;
        }
      });
  }, [step]);

  useEffect(() => {
    const text = textRef.current;
    const resize = new ResizeObserver(() => fit(text));
    resize.observe(text.parentElement);
    document.fonts.ready.then(() => fit(text));
    return () => resize.disconnect();
  }, []);

  // The intro: the shortest version first, then two clauses at a time to read along with.
  useEffect(() => {
    const frame = frameRef.current;
    const show = () => frame.setAttribute('data-shown', '');
    let waiting = false;

    const observer = new IntersectionObserver(
      ([{ isIntersecting, boundingClientRect }]) => {
        if (!motionAllowed() || (!isIntersecting && boundingClientRect.top < 0)) {
          if (waiting) setStep(RESTING);
          show();
          observer.disconnect();
          return;
        }
        if (!waiting) setStep(0);
        waiting = true;
        if (!isIntersecting) return;

        observer.disconnect();
        show();
        intro.current = gsap
          .timeline()
          .call(() => goTo(1), null, 1.9)
          .call(() => goTo(2), null, 3.5)
          .call(() => goTo(3), null, 5.1);
      },
      { threshold: 0.4 }
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      intro.current?.kill();
    };
  }, []);

  const label = `The ${secondsAt(step)}-second version`;

  return (
    <section id="about" className="about">
      <div className="about-head">
        <SectionHeading
          lead={aboutLeads[step]}
          accent="ABOUT ME"
          breakBeforeAccent
          size="text-[clamp(2.5rem,6vw,5rem)]"
          className="[&>h2]:mb-0"
        />
        <Reveal as="p" delay={180} className="m-0 max-w-[34ch] text-[1.05rem] leading-[1.7] text-(--color-muted)">
          How long have you got? Drag the bar and I&apos;ll tell you more, or less.
        </Reveal>
      </div>

      <div ref={frameRef} className="about-frame">
        <div className="about-block">
          <div className="about-box">
            <p ref={textRef} className="about-text">
              {aboutStory.map(({ from, text, end, href }) => {
                const words = text.split(' ');
                const content = words.map((word, index) => (
                  <Fragment key={index}>
                    {index > 0 && ' '}
                    <span className="about-word">
                      {word}
                      {index === words.length - 1 && punctuationAt(end, step)}
                    </span>
                  </Fragment>
                ));
                return (
                  <Fragment key={text}>
                    <span hidden={from > step} data-new={from > 0 && from === step ? '' : undefined}>
                      {href ? <Link href={href}>{content}</Link> : content}
                    </span>{' '}
                  </Fragment>
                );
              })}
            </p>
          </div>

          <div className="about-control">
            <p className="about-time" aria-hidden="true">
              <b>{secondsAt(step)}</b>-second version
            </p>
            <div className="about-bar" style={{ '--at': step / LAST }}>
              <input
                type="range"
                min={0}
                max={LAST}
                step={1}
                value={step}
                aria-label="How much to read about me"
                aria-valuetext={label}
                onPointerDown={takeOver}
                onKeyDown={takeOver}
                onChange={(event) => {
                  takeOver();
                  goTo(Number(event.target.value));
                }}
              />
              <span className="about-fill" />
              {aboutLeads.map((_, index) => (
                <span key={index} className="about-tick" data-on={index <= step} style={{ '--tick': index / LAST }} />
              ))}
              <span className="about-knob">
                <MoveHorizontal aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
