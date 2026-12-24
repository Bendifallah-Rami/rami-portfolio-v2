'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Plus } from 'lucide-react';
import { motionAllowed } from '../motion/motionAllowed';
import './projectDrawer.css';

const ALL = 'All';

function FilmStrip({ title, shots }) {
  const ref = useRef(null);
  const move = (direction) =>
    ref.current.scrollBy({
      left: direction * ref.current.clientWidth * 0.7,
      behavior: motionAllowed() ? 'smooth' : 'auto',
    });

  return (
    <div className="film">
      <div ref={ref} className="film-strip" tabIndex={0} role="group" aria-label={`Screenshots of ${title}`}>
        {shots.map(({ src, width, height }, index) => (
          <Image
            key={src}
            src={src}
            alt={`${title}, picture ${index + 1} of ${shots.length}`}
            width={width}
            height={height}
            sizes={`(max-width: 767px) 90vw, ${Math.round((width / height) * 480)}px`}
            draggable={false}
          />
        ))}
      </div>
      {shots.length > 1 && (
        <div className="film-moves">
          <button type="button" onClick={() => move(-1)} aria-label="Previous pictures">
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next pictures">
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

/** A drawer with one coloured folder per project. One is open at a time. */
export default function ProjectDrawer({ projects, kinds }) {
  const keep = useRef(null); // where the clicked folder was on screen
  const [kind, setKind] = useState(ALL);
  const [open, setOpen] = useState(projects[0].id);

  const shown = projects.filter((project) => kind === ALL || project.kind === kind);

  // A link such as /projects#drawly opens that folder
  useEffect(() => {
    const follow = () => {
      const id = window.location.hash.slice(1);
      if (!projects.some((project) => project.id === id)) return;
      setKind(ALL);
      setOpen(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    const frame = requestAnimationFrame(follow);
    window.addEventListener('hashchange', follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', follow);
    };
  }, [projects]);

  const toggle = (event, id) => {
    event.preventDefault();
    keep.current = { id, top: event.currentTarget.getBoundingClientRect().top };
    const next = open === id ? null : id;
    setOpen(next);
    window.history.replaceState(window.history.state, '', next ? `#${next}` : window.location.pathname);
  };

  // Another folder closing above must not move the one that was clicked
  useLayoutEffect(() => {
    if (!keep.current) return;
    const { id, top } = keep.current;
    keep.current = null;
    const now = document.getElementById(id).querySelector('summary').getBoundingClientRect().top;
    window.scrollBy({ top: now - top, behavior: 'instant' });
    if (open !== id) return;
    // Then bring it up, so its pictures are in view
    window.scrollBy({ top: top - 24, behavior: motionAllowed() ? 'smooth' : 'instant' });
  }, [open]);

  const filter = (next) => {
    setKind(next);
    setOpen(null);
  };

  return (
    <>
      <div className="drawer-kinds" role="group" aria-label="Kind of project">
        {[ALL, ...kinds].map((name) => (
          <button key={name} type="button" aria-pressed={name === kind} onClick={() => filter(name)}>
            {name}
            <span>{name === ALL ? projects.length : projects.filter((project) => project.kind === name).length}</span>
          </button>
        ))}
      </div>

      <div key={kind} className="drawer">
        {shown.map(({ id, title, summary, about, features, tech, live, code, shots }, index) => (
          <details key={id} id={id} className="folder" open={open === id} style={{ '--i': index }}>
            <summary onClick={(event) => toggle(event, id)}>
              <h2>{title}</h2>
              <p>{summary}</p>
              {shots[0] && (
                <span className="folder-peek" aria-hidden="true">
                  <Image src={shots[0].src} alt="" fill sizes="180px" />
                </span>
              )}
              <Plus aria-hidden="true" />
            </summary>

            <div className="folder-inside">
              {shots.length > 0 && <FilmStrip title={title} shots={shots} />}
              <div className="folder-text">
                <div>
                  <p>{about}</p>
                  <div className="folder-links">
                    {live && (
                      <a href={live} target="_blank" rel="noopener noreferrer">
                        Visit live
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                    {code && (
                      <a href={code} target="_blank" rel="noopener noreferrer">
                        <Github aria-hidden="true" />
                        Source code
                      </a>
                    )}
                  </div>
                </div>
                <div>
                  <h3>What it does</h3>
                  <ul>
                    {features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Made with</h3>
                  <ul>
                    {tech.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
