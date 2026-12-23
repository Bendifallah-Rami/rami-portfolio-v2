'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import Button from '../ui/Button';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { motionAllowed } from '../motion/motionAllowed';
import { featuredProjects, projectCount } from '../../data/featured';
import { between, plateAt, PLATE, tilesFor, toTransform, WORLD } from './projectWall';
import './projects.css';

const hasLink = (url) => Boolean(url) && url !== '#';

// Every screen with its centre on the map
const places = featuredProjects.flatMap(({ shots }, project) => {
  const plate = plateAt(project);
  return tilesFor(shots.length).map((tile, shot) => ({
    project,
    shot,
    x: plate.x + tile.x + tile.w / 2,
    y: plate.y + tile.y + tile.h / 2,
    w: tile.w,
    h: tile.h,
  }));
});
const placeOf = (view) => places.find(({ project, shot }) => project === view.project && shot === view.shot);

const FIRST = { project: 0, shot: 0 };

/** A map of real screens: a camera flies between them, and an app can be opened on the spot. */
export default function Projects() {
  const stageRef = useRef(null);
  const worldRef = useRef(null);
  const panelRef = useRef(null);
  const liveButton = useRef(null);
  const camera = useRef(null);
  const flight = useRef(null);
  const intro = useRef(null);
  const drag = useRef(null);
  const dragged = useRef(false);
  const viewRef = useRef(FIRST);
  const [view, setView] = useState(FIRST); // null while looking at the whole map
  const [live, setLive] = useState(false);

  /** The camera that shows `target` in the part of the stage nothing else covers. */
  const aim = (target) => {
    const { clientWidth: width, clientHeight: height } = stageRef.current;
    const panel = panelRef.current;
    const beside = getComputedStyle(panel).position === 'relative'; // wide layout, see the CSS
    const dock = beside ? 88 : 0;

    if (!target) {
      return {
        x: WORLD.w / 2,
        y: WORLD.h / 2,
        z: Math.min((width * 0.94) / WORLD.w, ((height - dock) * 0.94) / WORLD.h),
        cx: width / 2,
        cy: (height - dock) / 2,
      };
    }
    const place = placeOf(target);
    const left = beside ? panel.offsetLeft + panel.offsetWidth + 40 : width * 0.06;
    const right = beside ? width - panel.offsetLeft : width * 0.94;
    const bottom = height - dock;
    const margin = beside ? 40 : 20;
    return {
      x: place.x,
      y: place.y,
      z: Math.min((right - left) / place.w, (bottom - margin * 2) / place.h),
      cx: (left + right) / 2,
      cy: bottom / 2,
    };
  };

  const look = (next) => {
    camera.current = next;
    worldRef.current.style.transform = toTransform(next);
  };

  const flyTo = (target, seconds) => {
    flight.current?.kill();
    const to = aim(target);
    if (!motionAllowed() || !camera.current) {
      look(to);
      return;
    }
    const from = camera.current;
    const width = stageRef.current.clientWidth;
    const world = worldRef.current;
    const distance = Math.hypot(to.x - from.x, to.y - from.y) * from.z;
    const trip = { amount: 0 };
    world.style.willChange = 'transform';
    flight.current = gsap.to(trip, {
      amount: 1,
      duration: seconds ?? gsap.utils.clamp(0.7, 1.4, 0.6 + distance / 2600),
      ease: 'power3.inOut',
      onUpdate: () => look(between(from, to, trip.amount, width)),
      // Dropping the layer makes the browser draw the screens sharply at the new size
      onComplete: () => {
        world.style.willChange = '';
      },
    });
  };

  const show = (next, seconds) => {
    viewRef.current = next;
    setView(next);
    setLive(false);
    flyTo(next, seconds);
  };

  const pick = (next) => {
    intro.current?.kill();
    show(next);
  };

  const step = (by) => {
    const { project, shot } = viewRef.current;
    const { length } = featuredProjects[project].shots;
    pick({ project, shot: (shot + by + length) % length });
  };

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    dragged.current = false;
    drag.current = { x: event.clientX, y: event.clientY, vx: 0, vy: 0, at: event.timeStamp };
  };

  const onPointerMove = (event) => {
    const last = drag.current;
    if (!last) return;
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    if (!dragged.current) {
      if (Math.hypot(dx, dy) < 6) return;
      dragged.current = true;
      intro.current?.kill();
      flight.current?.kill();
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.setAttribute('data-dragging', '');
    }
    const elapsed = Math.max(1, event.timeStamp - last.at);
    const now = camera.current;
    look({ ...now, x: now.x - dx / now.z, y: now.y - dy / now.z });
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      vx: last.vx * 0.6 + (dx / elapsed) * 0.4,
      vy: last.vy * 0.6 + (dy / elapsed) * 0.4,
      at: event.timeStamp,
    };
  };

  // Let go: carry on a little in the same direction and settle on the closest screen
  const onPointerEnd = (event) => {
    const last = drag.current;
    drag.current = null;
    if (!last || !dragged.current) return;
    event.currentTarget.removeAttribute('data-dragging');
    if (!viewRef.current) {
      flyTo(null, 0.7);
      return;
    }
    const { x, y, z } = camera.current;
    const reach = event.timeStamp - last.at < 80 ? 260 : 0;
    const toX = x - (last.vx * reach) / z;
    const toY = y - (last.vy * reach) / z;
    const nearest = places.reduce((best, place) =>
      Math.hypot(place.x - toX, place.y - toY) < Math.hypot(best.x - toX, best.y - toY) ? place : best
    );
    show({ project: nearest.project, shot: nearest.shot }, 0.8);
  };

  // A drag that ends on a screen must not also count as a click on it
  const onClickCapture = (event) => {
    if (!dragged.current) return;
    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const closeLive = () => {
    setLive(false);
    liveButton.current?.focus();
  };

  // The setup below runs once, so it reaches the latest functions through a ref.
  const actions = useRef(null);
  useLayoutEffect(() => {
    actions.current = { aim, look, show };
  });

  // A layout effect, because its cleanup runs before the wall leaves the page. With useEffect the
  // observers would still fire once for elements that are already gone.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const section = stage.closest('section');
    const settle = () => {
      flight.current?.kill();
      worldRef.current.style.willChange = '';
      actions.current.look(actions.current.aim(viewRef.current));
    };
    settle();
    stage.setAttribute('data-ready', '');
    const resize = new ResizeObserver(settle);
    resize.observe(stage);

    // Starts on the whole map, then flies to the first project.
    let waiting = false;
    const seen = new IntersectionObserver(
      ([{ isIntersecting, boundingClientRect }]) => {
        const passed = !isIntersecting && boundingClientRect.top < 0;
        if (!motionAllowed() || passed) {
          seen.disconnect();
          section.setAttribute('data-shown', '');
          if (waiting) {
            viewRef.current = FIRST;
            setView(FIRST);
            settle();
          }
          return;
        }
        if (!waiting) {
          waiting = true;
          viewRef.current = null;
          setView(null);
          settle();
        }
        if (!isIntersecting) return;
        seen.disconnect();
        section.setAttribute('data-shown', '');
        intro.current = gsap.delayedCall(1.9, () => actions.current.show(FIRST, 1.7));
      },
      { threshold: 0.45 }
    );
    seen.observe(stage);

    return () => {
      resize.disconnect();
      seen.disconnect();
      intro.current?.kill();
      flight.current?.kill();
    };
  }, []);

  const current = view && featuredProjects[view.project];

  return (
    <section id="projects" className="wall">
      <div className="wall-head">
        <SectionHeading lead="FEATURED" accent="PROJECTS" size="text-[clamp(2.5rem,5.4vw,4.5rem)]" className="[&>h2]:mb-0" />
        <Reveal as="p" delay={180} className="m-0 max-w-[36ch] text-[1.05rem] leading-[1.7] text-(--color-muted)">
          Screens from three of my projects. Drag to look around, pick one, then open the app and use it.
        </Reveal>
      </div>

      <div className="wall-shell">
        <div className="wall-dock" role="group" aria-label="Choose a project">
          <button type="button" aria-pressed={!view} onClick={() => pick(null)}>
            All
          </button>
          {featuredProjects.map(({ id, title }, project) => (
            <button
              key={id}
              type="button"
              aria-pressed={view?.project === project}
              onClick={() => pick({ project, shot: 0 })}
            >
              {title}
            </button>
          ))}
        </div>

        <div
          ref={stageRef}
          className="wall-stage"
          data-cursor="Drag"
          data-overview={view ? undefined : ''}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          <div ref={worldRef} className="wall-world" style={{ width: WORLD.w, height: WORLD.h }}>
            {featuredProjects.map(({ id, title, shots }, project) => {
              const { x, y } = plateAt(project);
              const tiles = tilesFor(shots.length);
              return (
                <div
                  key={id}
                  className="wall-plate"
                  data-plate={project}
                  style={{ left: x, top: y, width: PLATE.w, height: PLATE.h }}
                  onClick={() => pick({ project, shot: 0 })}
                >
                  <span className="wall-name" aria-hidden="true">
                    {title}
                  </span>
                  {shots.map(({ src, alt }, shot) => (
                    <div
                      key={src}
                      className="wall-tile"
                      data-on={view?.project === project && view.shot === shot}
                      style={{ left: tiles[shot].x, top: tiles[shot].y, width: tiles[shot].w, height: tiles[shot].h }}
                      onClick={(event) => {
                        event.stopPropagation();
                        pick({ project, shot });
                      }}
                    >
                      {/* Small enough for the whole map; the project being visited gets a sharp copy on top */}
                      <Image src={src} alt={alt} fill draggable={false} sizes="256px" />
                      {view?.project === project && (
                        <Image
                          src={src}
                          alt=""
                          fill
                          draggable={false}
                          sizes={tiles[shot].w > PLATE.w / 5 ? '(min-width: 1024px) 60vw, 90vw' : '320px'}
                        />
                      )}
                    </div>
                  ))}
                </div>
              );
            })}

            <Link
              href="/projects"
              className="wall-plate"
              data-plate="more"
              draggable={false}
              tabIndex={-1}
              aria-hidden="true"
              style={{ left: plateAt(3).x, top: plateAt(3).y, width: PLATE.w, height: PLATE.h }}
            >
              <b>+{projectCount - featuredProjects.length}</b>
              <span>
                more projects
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </div>

        <div ref={panelRef} className="wall-panel" data-hidden={view ? undefined : ''} inert={!view}>
          <div className="wall-cards">
            {featuredProjects.map((project, index) => {
              const on = index === (view?.project ?? 0);
              return (
                <article key={project.id} data-on={on} inert={!on}>
                  <h3>{project.title}</h3>
                  <p>{project.detailedDescription}</p>
                  <p className="wall-tech">{project.tech.join(', ')}</p>
                  <div className="wall-links">
                    {hasLink(project.demoUrl) && (
                      <>
                        {project.openToAll && (
                          <button
                            ref={on ? liveButton : undefined}
                            type="button"
                            className="btn-accent wall-here"
                            onClick={() => {
                              intro.current?.kill();
                              setLive(true);
                            }}
                          >
                            <Play aria-hidden="true" />
                            Use it here
                          </button>
                        )}
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="wall-demo">
                          Live Demo
                        </a>
                      </>
                    )}
                    {hasLink(project.codeUrl) && (
                      <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                        Source Code
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="wall-steps">
            <button type="button" aria-label="Previous screen" onClick={() => step(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <span aria-live="polite">
              Screen {(view?.shot ?? 0) + 1} of {(current ?? featuredProjects[0]).shots.length}
            </span>
            <button type="button" aria-label="Next screen" onClick={() => step(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        {live && current && (
          <div
            className="wall-live"
            role="dialog"
            aria-label={`${current.title}, live`}
            onKeyDown={(event) => event.key === 'Escape' && closeLive()}
          >
            <div className="wall-live-bar">
              <b>{current.title}</b>
              <span>{new URL(current.demoUrl).host}</span>
              <button type="button" autoFocus onClick={closeLive}>
                Close
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="wall-live-view">
              <p>Opening {current.title}…</p>
              <iframe
                src={current.demoUrl}
                title={`${current.title}, live app`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}
      </div>

      <Reveal className="mt-12 flex justify-center px-6">
        <Magnetic>
          <Button href="/projects">
            View All {projectCount} Projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Magnetic>
      </Reveal>
    </section>
  );
}
