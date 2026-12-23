'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { experienceStats } from '../../data/experience';
import { motionAllowed } from '../motion/motionAllowed';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { COUNT, createStatsField } from './statsField';
import './stats.css';

const LAST = experienceStats.length - 1;

/** One dot per working hour: the same 5,000 dots gather into whichever stat is chosen. */
export default function Experience() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const field = useRef(null);
  const intro = useRef(null);
  const [active, setActive] = useState(LAST);

  const choose = (index) => {
    intro.current?.kill();
    setActive(index);
    field.current?.show(index);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const animated = motionAllowed();
    const cleanups = [];
    let cancelled = false;

    // The shapes are drawn from the display font, so wait for it.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      const own = createStatsField(canvasRef.current, {
        stage,
        texts: experienceStats.map(({ value }) => value),
        font: getComputedStyle(stage).fontFamily,
        animated,
      });
      field.current = own;
      stage.setAttribute('data-live', '');
      cleanups.push(own.destroy);

      let size = `${section.clientWidth}x${section.clientHeight}`;
      const resize = new ResizeObserver(() => {
        const next = `${section.clientWidth}x${section.clientHeight}`;
        if (next === size) return;
        size = next;
        own.layout();
      });
      resize.observe(section);
      const theme = new MutationObserver(own.recolor);
      theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
      cleanups.push(() => resize.disconnect(), () => theme.disconnect());

      if (!animated) {
        own.show(LAST);
        return;
      }

      // Counts up through the stats once, from 3 to 5,000, unless the visitor picks one.
      const seen = new IntersectionObserver(
        ([{ isIntersecting, boundingClientRect }]) => {
          const passed = boundingClientRect.bottom < 0;
          if (!isIntersecting && !passed) return;
          seen.disconnect();
          if (passed) {
            own.show(LAST);
            return;
          }
          const timeline = gsap.timeline();
          experienceStats.forEach((_, index) => {
            timeline.call(
              () => {
                setActive(index);
                own.show(index);
              },
              null,
              0.25 + index * 1.9
            );
          });
          intro.current = timeline;
        },
        { threshold: 0.5 }
      );
      seen.observe(stage);
      cleanups.push(() => seen.disconnect());
    });

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
      intro.current?.kill();
      field.current = null;
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="stats"
      onPointerMove={(event) => field.current?.push(event, false)}
      onPointerDown={(event) => {
        if (!event.target.closest('button')) field.current?.push(event, true);
      }}
    >
      <canvas ref={canvasRef} className="stats-canvas" aria-hidden="true" />

      <div className="stats-inner">
        <div className="stats-head">
          <SectionHeading lead="STATS" accent="PROVE A LOT!" className="[&>h2]:mb-0" />
          <Reveal as="p" delay={180} className="m-0 max-w-[36ch] text-[1.05rem] leading-[1.7] text-(--color-muted)">
            Every dot is one hour of work, all {COUNT.toLocaleString('en-US')} of them. Pick a number, or push them
            around.
          </Reveal>
        </div>

        {/* The number itself is only seen until the dots take over */}
        <div ref={stageRef} className="stats-stage" aria-hidden="true">
          <span>{experienceStats[active].value}</span>
        </div>

        <Reveal className="stats-list" role="group" aria-label="Choose a stat">
          {experienceStats.map(({ value, label }, index) => (
            <button key={label} type="button" aria-pressed={index === active} onClick={() => choose(index)}>
              <b>{value}</b> <span>{label}</span>
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
