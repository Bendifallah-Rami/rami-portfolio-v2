'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SiC,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';
import { ArrowDown } from 'lucide-react';
import Marquee from '../motion/Marquee';
import { motionAllowed } from '../motion/motionAllowed';
import { skillGroups, workflowSkills } from '../../data/skills';
import './skills.css';

const toolIcons = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  SQL: TbSql,
  Bash: SiGnubash,
  HTML: SiHtml5,
  CSS: SiCss,
  Java: SiOpenjdk,
  C: SiC,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  NestJS: SiNestjs,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Docker: SiDocker,
  Git: SiGit,
};

// Top of the stack to its foundation. A skill with a logo becomes a tile; the rest is
// listed as practice. `request` is what the layer does when a request passes through.
const layers = [
  { title: 'Frontend', request: 'The form is sent.' },
  { title: 'Backend', request: 'Checks who you are, validates the data.' },
  { title: 'Data & Tools', request: 'Saves it for good.' },
  { title: 'Languages' },
].map((layer) => {
  const { skills } = skillGroups.find((group) => group.title === layer.title);
  return {
    ...layer,
    tools: skills.filter((skill) => toolIcons[skill]),
    practices: skills.filter((skill) => !toolIcons[skill]),
  };
});

const requestLayers = layers.filter((layer) => layer.request).length;

// Where tiles float before they are sorted: % of the stage, a ring around the big title.
const SCATTER = [
  [7, 15], [21, 10], [36, 19], [50, 9], [65, 18], [79, 9], [93, 16],
  [5, 40], [14, 29], [95, 38], [87, 58], [5, 80], [18, 87], [31, 77],
  [44, 90], [57, 79], [69, 89], [81, 78], [94, 86], [13, 60],
];
// Coprime step, so neighbours on a slab start far apart and colours are mixed.
const scatterFor = (index) => SCATTER[(index * 7 + 3) % SCATTER.length];

/** Position inside `ancestor` ignoring transforms, so it is right even mid-animation. */
const layoutOffset = (el, ancestor) => {
  let x = 0;
  let y = 0;
  for (let node = el; node && node !== ancestor; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
};

function buildScene(root, onAssembled) {
  const select = gsap.utils.selector(root);
  const scene = select('.stack-scene')[0];
  const stage = select('.stack-stage')[0];
  const title = select('.stack-title')[0];
  const header = select('.stack-header')[0];
  const tiles = select('.stack-tile');

  const scatterX = (index, el) =>
    (scatterFor(index)[0] / 100) * stage.offsetWidth - layoutOffset(el, stage).x - el.offsetWidth / 2;
  const scatterY = (index, el) =>
    (scatterFor(index)[1] / 100) * stage.offsetHeight - layoutOffset(el, stage).y - el.offsetHeight / 2;
  const spin = (index) => ((index * 37) % 29) - 14;

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: scene,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: ({ progress }) => onAssembled(progress > 0.93),
    },
  });

  // The title fills the screen, then becomes the section header.
  tl.fromTo(
    title,
    {
      x: () => (stage.offsetWidth - title.offsetWidth) / 2 - layoutOffset(title, stage).x,
      y: () => (stage.offsetHeight - title.offsetHeight) / 2 - layoutOffset(title, stage).y,
      scale: 1,
    },
    { x: 0, y: 0, scale: () => (header.offsetHeight - 16) / title.offsetHeight, duration: 0.22 },
    0.18
  );
  tl.fromTo(select('.stack-intro'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.76);

  // Built like a real stack: foundation first, so the bottom slab arrives first.
  const slabs = select('.stack-layer').reverse();
  slabs.forEach((layer, order) => {
    const at = 0.26 + order * 0.13;
    const own = gsap.utils.toArray('.stack-tile', layer);

    tl.fromTo(
      layer.querySelector('.stack-slab'),
      { clipPath: 'inset(0% 100% 0% 0% round 28px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.16 },
      at
    );
    tl.fromTo(
      layer.querySelectorAll('.stack-text'),
      { autoAlpha: 0, x: -30 },
      // No stagger: GSAP would leave the later items visible until their turn.
      { autoAlpha: 1, x: 0, duration: 0.1 },
      at + 0.05
    );
    own.forEach((tile, position) => {
      const index = tiles.indexOf(tile);
      const from = { x: () => scatterX(index, tile), y: () => scatterY(index, tile) };
      const lands = at + 0.01 + position * 0.008;

      // Float upward at different speeds until it is this tile's turn.
      tl.fromTo(
        tile,
        { ...from, rotation: spin(index), scale: 1.12 + (index % 4) * 0.12, '--land': 0 },
        {
          y: () => scatterY(index, tile) - 24 - (index % 5) * 14,
          rotation: spin(index) * 0.5,
          duration: lands,
          ease: 'none',
        },
        0
      );
      tl.to(tile, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.18 }, lands);
      tl.to(tile, { '--land': 1, duration: 0.05, ease: 'none' }, lands + 0.13);
    });
  });

  tl.fromTo(select('.stack-rail'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.86);
  tl.to({}, { duration: 0.08 }, 0.92); // hold on the finished stack
}

/** Small screens: no pinning, each slab wipes in and its tiles drop into place. */
function buildInFlow(root) {
  gsap.utils.toArray('.stack-layer', root).forEach((layer, order) => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: layer, start: 'top 92%', end: 'top 48%', scrub: 0.6 },
    });
    tl.fromTo(
      layer.querySelector('.stack-slab'),
      { clipPath: `inset(0% ${order % 2 ? 0 : 100}% 0% ${order % 2 ? 100 : 0}% round 28px)` },
      { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.5 },
      0
    );
    tl.fromTo(
      layer.querySelectorAll('.stack-text'),
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.3 },
      0.25
    );
    tl.fromTo(
      layer.querySelectorAll('.stack-tile'),
      {
        x: (index) => ((index * 53) % 120) - 60,
        y: (index) => 90 + ((index * 31) % 70),
        rotation: (index) => ((index * 47) % 50) - 25,
        '--land': 0,
      },
      { x: 0, y: 0, rotation: 0, '--land': 1, duration: 0.6, stagger: 0.04 },
      0.15
    );
  });
}

export default function Skills() {
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const packetRef = useRef(null);
  const requestRef = useRef(null);
  const [step, setStep] = useState(null); // layer index, 'done', or null before the first request

  const sendRequest = () => {
    const root = rootRef.current;
    requestRef.current?.kill();
    gsap.set(root.querySelectorAll('.stack-tile-face'), { y: 0 });

    if (!motionAllowed()) {
      setStep('done');
      return;
    }

    // Without the pinned scene the layers sit below the button: bring them into view first.
    if (!railRef.current.offsetParent) {
      const top = root.querySelector('.stack-layers').getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }

    const layerEls = gsap.utils.toArray('.stack-layer', root).slice(0, requestLayers);
    const stop = (index) => layerEls[index].offsetTop - layerEls[0].offsetTop;
    const tl = gsap.timeline();

    tl.set(packetRef.current, { y: 0, scale: 0 }).to(packetRef.current, {
      scale: 1,
      duration: 0.25,
      ease: 'back.out(3)',
    });
    layerEls.forEach((layer, index) => {
      if (index > 0) {
        tl.to(packetRef.current, { y: () => stop(index), duration: 0.45, ease: 'power2.inOut' });
      }
      tl.call(() => setStep(index));
      tl.to(layer.querySelectorAll('.stack-tile-face'), {
        keyframes: { y: [0, -14, 0], easeEach: 'power2.inOut' },
        duration: 0.5,
        stagger: 0.07,
      });
      tl.to({}, { duration: 0.45 });
    });
    tl.to(packetRef.current, { y: 0, duration: 0.7, ease: 'power3.inOut' });
    tl.call(() => setStep('done'));
    tl.to(packetRef.current, { scale: 0, duration: 0.25, ease: 'power2.in' });
    requestRef.current = tl;
  };

  // The scene calls this from a scroll callback set up once, so keep the latest version in a ref.
  const sendRef = useRef(sendRequest);
  useEffect(() => {
    sendRef.current = sendRequest;
  });

  useEffect(() => {
    const root = rootRef.current;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      {
        pinned:
          '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)',
        flow: '(prefers-reduced-motion: no-preference)',
      },
      ({ conditions }) => {
        // The pinned layout is CSS behind data-motion, which the head script's failsafe removes
        // when the app starts late. Follow the layout that is actually on the page.
        if (!conditions.pinned || document.documentElement.dataset.motion !== 'on') {
          buildInFlow(root);
          return undefined;
        }

        // The rail joins the centres of the first and last layer a request visits.
        const placeRail = () => {
          const els = root.querySelectorAll('.stack-layer');
          const first = els[0];
          const last = els[requestLayers - 1];
          railRef.current.style.top = `${first.offsetTop + first.offsetHeight / 2}px`;
          railRef.current.style.height = `${last.offsetTop - first.offsetTop}px`;
        };
        placeRail();
        ScrollTrigger.addEventListener('refresh', placeRail);

        // Demonstrate the request once, when the stack is first completed.
        let shown = false;
        buildScene(root, (assembled) => {
          if (!assembled || shown) return;
          shown = true;
          sendRef.current();
        });
        return () => ScrollTrigger.removeEventListener('refresh', placeRail);
      }
    );

    return () => {
      media.revert();
      requestRef.current?.kill();
    };
  }, []);

  const running = typeof step === 'number';

  return (
    <section id="skills" ref={rootRef} className="relative overflow-x-clip [font-family:var(--font-body)]">
      <div className="stack-scene">
        <div className="stack-stage">
          <div className="stack-inner container relative mx-auto px-6 py-16">
            <div className="stack-header relative mb-10 flex flex-wrap items-center gap-6">
              <h2 className="stack-title m-0 text-[clamp(2.9rem,14vw,7rem)] font-black leading-[0.88] tracking-[-0.045em] text-white [font-family:var(--font-display)]">
                TECHNICAL
                <br />
                <span className="text-(--color-accent)">SKILLS</span>
              </h2>

              <div className="stack-intro flex max-w-2xl flex-wrap items-center gap-x-8 gap-y-5 lg:flex-nowrap">
                <p className="m-0 max-w-[44ch] leading-[1.7] text-(--color-muted)">
                  A practical full-stack toolkit engineered for fast interfaces, robust APIs, and
                  systems that stay clean as products grow.
                </p>
                <div className="flex shrink-0 items-center gap-4 lg:flex-col lg:items-end lg:gap-1.5">
                  <button
                    type="button"
                    onClick={sendRequest}
                    className="btn-accent inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold [font-family:var(--font-display)]"
                  >
                    Send a request
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    role="status"
                    className={`font-mono text-sm font-bold text-(--color-coral-text) transition-opacity duration-300 ${
                      step === null ? 'opacity-0' : ''
                    }`}
                  >
                    {step === 'done' ? '201 Created' : 'POST /api'}
                  </span>
                </div>
              </div>
            </div>

            <div className="stack-layers relative grid grid-cols-[minmax(0,1fr)] gap-2.5">
              {layers.map(({ title, request, tools, practices }, index) => {
                const visited = running && step === index;
                return (
                  <div key={title} className="stack-layer" data-layer={title}>
                    <div className="stack-slab" />
                    <h3 className="stack-text relative m-0 text-[clamp(1.7rem,2.7vw,2.6rem)] font-black leading-none tracking-[-0.04em] [font-family:var(--font-display)]">
                      {title}
                    </h3>
                    {/* The message overlays the practices, so the slab never changes height */}
                    {(request || practices.length > 0) && (
                      <div className="stack-text relative min-h-6 text-[0.95rem] font-medium leading-normal">
                        <p
                          className={`m-0 max-w-[62ch] transition-opacity duration-200 ${visited ? 'opacity-0' : ''}`}
                        >
                          {practices.join(', ')}
                        </p>
                        {visited && (
                          <p className="absolute inset-0 m-0 flex animate-[swap-in_400ms_var(--ease-default)_150ms_both] items-center text-lg font-extrabold leading-tight [font-family:var(--font-display)] lg:text-xl">
                            {request}
                          </p>
                        )}
                      </div>
                    )}
                    <ul className="stack-tiles" style={{ '--cols': tools.length % 4 ? 3 : 4 }}>
                      {tools.map((tool) => {
                        const Icon = toolIcons[tool];
                        return (
                          <li key={tool} className="stack-tile">
                            <div className="stack-tile-face">
                              <Icon aria-hidden="true" />
                              {tool.replace(' CSS', '')}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              <div ref={railRef} className="stack-rail" aria-hidden="true">
                <span
                  ref={packetRef}
                  className="absolute -left-[9.5px] -top-[11px] h-5.5 w-5.5 scale-0 rounded-md border-4 border-[#12141D] bg-[#fff]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How the stack is worked on: one solid band across the page */}
      <Marquee duration={38} fade={false} className="bg-(--color-accent) py-5 sm:py-7">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="m-0 flex shrink-0 list-none p-0">
            {workflowSkills.map((item) => (
              <li
                key={item}
                className="flex items-center whitespace-nowrap text-2xl font-black tracking-[-0.03em] text-[#12141D] [font-family:var(--font-display)] sm:text-4xl"
              >
                {item}
                <span className="mx-7 h-3.5 w-3.5 rotate-45 rounded-[3px] bg-[#12141D] sm:mx-10" />
              </li>
            ))}
          </ul>
        ))}
      </Marquee>
    </section>
  );
}
