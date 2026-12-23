'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import Button from '../ui/Button';
import CardSwap from '../ui/CardSwap';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { motionAllowed } from '../motion/motionAllowed';
import { allProjects, getPrimaryProjectImage } from '../../data/projects';

const AUTOPLAY_MS = 6500;
const featured = allProjects.slice(0, 3);

const hasLink = (url) => Boolean(url) && url !== '#';

function TechList({ tech }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {tech.map((name) => (
        <li
          key={name}
          className="rounded-full bg-(--color-accent)/15 px-3 py-1 text-sm font-medium text-(--color-accent)"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {hasLink(project.demoUrl) && (
        <Button href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-3">
          Live Demo
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </Button>
      )}
      {hasLink(project.codeUrl) && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-(--color-border) px-5 py-3 text-sm font-bold text-white transition-colors duration-300 [font-family:var(--font-display)] hover:border-(--color-coral)"
        >
          Source Code
          <Github className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const showcaseRef = useRef(null);
  const running = inView && !paused;
  const project = featured[active];

  // Autoplay only while the showcase is on screen and nobody is interacting with it.
  useEffect(() => {
    if (!motionAllowed()) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(showcaseRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(
      () => setActive((current) => (current + 1) % featured.length),
      AUTOPLAY_MS
    );
    return () => clearTimeout(timer);
  }, [running, active]);

  return (
    <section
      id="projects"
      className="relative overflow-x-clip py-16 md:py-24 [font-family:var(--font-body)]"
    >
      <div className="glow -right-32 top-0 h-[38rem] w-[38rem]" />
      <div className="glow glow-coral -left-52 bottom-0 h-[34rem] w-[34rem]" />

      <div className="container relative mx-auto px-6">
        <SectionHeading lead="FEATURED" accent="PROJECTS">
          A selection of my recent work showcasing full-stack development, modern architecture, and
          user-focused design.
        </SectionHeading>

        {/* Desktop showcase */}
        <div
          ref={showcaseRef}
          className="mb-16 hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-12 lg:grid xl:gap-16"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div>
            <div className="min-h-96">
              <div key={project.id} className="swap-in flex flex-col gap-6">
                <h3 className="m-0 text-4xl font-black tracking-[-0.03em] text-white [font-family:var(--font-display)] xl:text-5xl">
                  {project.title}
                </h3>
                <p className="m-0 max-w-[52ch] text-[1.05rem] leading-[1.8] text-(--color-muted)">
                  {project.detailedDescription ?? project.description}
                </p>
                <TechList tech={project.tech} />
                <ProjectLinks project={project} />
              </div>
            </div>

            {/* Selector; the active bar fills over the autoplay interval */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {featured.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    className={`pb-2 text-left text-sm font-semibold transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-(--color-muted) hover:text-white'
                    }`}
                  >
                    <span className="mb-3 block h-0.75 overflow-hidden rounded-full bg-(--color-border)">
                      {isActive && (
                        <span
                          key={String(running)}
                          className="block h-full origin-left rounded-full bg-(--color-coral)"
                          style={
                            running
                              ? { animation: `fill-x ${AUTOPLAY_MS}ms linear both` }
                              : undefined
                          }
                        />
                      )}
                    </span>
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal variant="scale">
            <CardSwap
              active={active}
              onSelect={setActive}
              className="aspect-6/5 w-full"
              cardProps={(index) => ({
                'aria-label': `Show ${featured[index].title}`,
                'data-cursor': index === active ? undefined : 'Show',
              })}
            >
              {featured.map((item) => (
                <Image
                  key={item.id}
                  src={getPrimaryProjectImage(item)}
                  alt={`${item.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              ))}
            </CardSwap>
          </Reveal>
        </div>

        {/* Mobile and tablet: swipeable cards */}
        <div className="-mx-6 mb-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 [scrollbar-width:none] lg:hidden">
          {featured.map((item, index) => (
            <Reveal key={item.id} delay={index * 90} className="w-[86%] shrink-0 snap-center sm:w-[62%]">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-(--color-border) bg-(--color-surface)/70">
                <div className="relative aspect-16/10 w-full overflow-hidden bg-black">
                  <Image
                    src={getPrimaryProjectImage(item)}
                    alt={`${item.title} preview`}
                    fill
                    sizes="(max-width: 640px) 86vw, 62vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <h3 className="m-0 text-xl font-extrabold tracking-[-0.02em] text-white [font-family:var(--font-display)]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[0.95rem] leading-[1.7] text-(--color-muted)">{item.description}</p>
                  <TechList tech={item.tech.slice(0, 3)} />
                  <div className="mt-auto pt-2">
                    <ProjectLinks project={item} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="flex justify-center">
          <Magnetic>
            <Button href="/projects">
              View All Projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
