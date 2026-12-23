'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { allProjects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import { hasFinePointer, motionAllowed } from '../motion/motionAllowed';

const skillsOf = (title) =>
  skillGroups.find((group) => group.title === title)?.skills.slice(0, 3) ?? [];

// Responses are built from the same data files as the rest of the site.
const endpoints = [
  {
    path: '/me',
    body: {
      name: 'Rami Bendifallah',
      role: 'Full-stack developer',
      focus: 'Backend systems',
      school: 'ESI Algiers',
      timezone: 'GMT+1',
      available: true,
    },
  },
  {
    path: '/stack',
    body: {
      languages: skillsOf('Languages'),
      frontend: skillsOf('Frontend'),
      backend: skillsOf('Backend'),
      data: skillsOf('Data & Tools'),
    },
  },
  {
    path: '/projects',
    body: {
      total: allProjects.length,
      featured: allProjects.slice(0, 3).map((project) => project.title),
      source: 'github.com/Bendifallah-Rami',
    },
  },
];

const COLORS = {
  key: 'text-white',
  string: 'text-(--color-accent)',
  literal: 'text-(--color-coral-text)',
  punctuation: 'text-(--color-muted)',
};

const valueTokens = (value) => {
  if (!Array.isArray(value)) {
    return [[JSON.stringify(value), typeof value === 'string' ? 'string' : 'literal']];
  }
  return [
    ['[', 'punctuation'],
    ...value.flatMap((item, index) => [
      [JSON.stringify(item), 'string'],
      [index < value.length - 1 ? ', ' : ']', 'punctuation'],
    ]),
  ];
};

const toTokens = (body) => {
  const entries = Object.entries(body);
  return [
    ['{\n', 'punctuation'],
    ...entries.flatMap(([key, value], index) => [
      [`  "${key}"`, 'key'],
      [': ', 'punctuation'],
      ...valueTokens(value),
      [index < entries.length - 1 ? ',\n' : '\n', 'punctuation'],
    ]),
    ['}', 'punctuation'],
  ];
};

const responses = endpoints.map(({ body }) => {
  const tokens = toTokens(body);
  return { tokens, length: tokens.reduce((sum, [text]) => sum + text.length, 0) };
});

/** Splits each token at the typing position; the untyped rest stays in the layout, invisible. */
function Json({ tokens, typed }) {
  let position = 0;
  return tokens.map(([text, kind], index) => {
    const visible = Math.max(0, Math.min(text.length, typed - position));
    position += text.length;
    return (
      <span key={index} className={COLORS[kind]}>
        {text.slice(0, visible)}
        <span className="opacity-0">{text.slice(visible)}</span>
      </span>
    );
  });
}

/** Hero panel: a small API client that "requests" Rami's profile and types out the JSON. */
export default function ApiConsole() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(0);
  const panelRef = useRef(null);
  const hasRunRef = useRef(false);

  const { tokens, length } = responses[active];
  const done = typed >= length;

  useEffect(() => {
    const progress = { n: 0 };
    const tween = gsap.to(progress, {
      n: length,
      duration: motionAllowed() ? length / 130 : 0,
      delay: hasRunRef.current || !motionAllowed() ? 0 : 0.9,
      ease: 'none',
      onUpdate: () => setTyped(Math.round(progress.n)),
      onComplete: () => {
        hasRunRef.current = true;
      },
    });
    return () => tween.kill();
  }, [active, length]);

  // The panel leans toward the pointer.
  useEffect(() => {
    if (!hasFinePointer() || !motionAllowed()) return undefined;
    const panel = panelRef.current;
    const rotateX = gsap.quickTo(panel, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    const rotateY = gsap.quickTo(panel, 'rotationY', { duration: 0.9, ease: 'power3.out' });

    const onMove = (event) => {
      rotateY((event.clientX / window.innerWidth - 0.5) * 9);
      rotateX((event.clientY / window.innerHeight - 0.5) * -7);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(panel);
    };
  }, []);

  const select = (index) => {
    if (index === active) return;
    setTyped(0);
    setActive(index);
  };

  return (
    <div className="perspective-[1200px]">
      <div
        ref={panelRef}
        className="overflow-hidden rounded-3xl border border-(--color-border) bg-(--color-surface)/85 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl"
      >
        <div className="flex gap-1 border-b border-(--color-border) p-2" role="group" aria-label="Endpoints">
          {endpoints.map(({ path }, index) => (
            <button
              key={path}
              type="button"
              onClick={() => select(index)}
              aria-pressed={index === active}
              className={`flex-1 rounded-2xl px-2 py-2.5 font-mono text-[0.8rem] transition-colors duration-300 ${
                index === active
                  ? 'bg-(--color-dark) text-white'
                  : 'text-(--color-muted) hover:text-(--color-coral-text)'
              }`}
            >
              {path}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 px-5 pt-4 font-mono text-[0.8rem]">
          <span className="font-bold text-(--color-coral-text)">GET</span>
          <span className="text-white">/api{endpoints[active].path}</span>
          <span
            className={`ml-auto rounded-full bg-(--color-accent)/15 px-2.5 py-0.5 text-(--color-accent) transition-[opacity,transform] duration-500 ease-(--ease-default) ${
              done ? 'opacity-100' : 'translate-y-1 opacity-0'
            }`}
          >
            200 OK
          </span>
        </div>

        {/* Every response shares one grid cell, so the panel is always as tall as the longest. */}
        <div className="grid px-5 pb-5 pt-3 font-mono text-[0.8rem] leading-[1.9]">
          {responses.map((response, index) => (
            <pre
              key={endpoints[index].path}
              aria-hidden={index !== active}
              className={`m-0 overflow-hidden whitespace-pre-wrap [grid-area:1/1] ${
                index === active ? '' : 'invisible'
              }`}
            >
              {index === active ? (
                <Json tokens={tokens} typed={typed} />
              ) : (
                response.tokens.map(([text]) => text).join('')
              )}
            </pre>
          ))}
        </div>
      </div>
    </div>
  );
}
