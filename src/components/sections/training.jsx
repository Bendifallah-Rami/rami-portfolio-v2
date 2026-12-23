'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Button from '../ui/Button';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { motionAllowed } from '../motion/motionAllowed';
import { lessons } from '../../data/lessons';
import { lessonOutputs } from './LessonOutput';
import WorkshopWall from './WorkshopWall';
import './training.css';

const GAP = '___';

/** Photos of the trainings, with one small exercise each: fill the gap in the code and it runs. */
export default function Training({ photos = {} }) {
  const gapRef = useRef(null);
  const nextRef = useRef(null);
  const optionsRef = useRef(null);
  const moveOn = useRef(false);
  const pickedFrom = useRef(null); // where the chosen word was, so it can fly into the gap
  // Open on a workshop with a photo, if there is one
  const [active, setActive] = useState(() => Math.max(0, lessons.findIndex(({ id }) => photos[id])));
  const [picked, setPicked] = useState(null);
  const [solved, setSolved] = useState([]);

  const lesson = lessons[active];
  const right = picked === lesson.answer;
  const hint = picked && !right ? lesson.options.find(({ name }) => name === picked).hint : null;
  const Output = lessonOutputs[lesson.id];
  const allSolved = solved.length === lessons.length;
  const longest = Math.max(...lesson.options.map(({ name }) => name.length));
  const columns = Math.max(...lesson.code.map((line) => line.replace(GAP, 'x'.repeat(longest)).length));

  const open = (index) => {
    setActive(index);
    setPicked(null);
  };

  const pick = (event, name) => {
    if (right) return;
    pickedFrom.current = event.currentTarget.getBoundingClientRect();
    setPicked(name);
    if (name === lesson.answer && !solved.includes(lesson.id)) setSolved([...solved, lesson.id]);
  };

  const next = () => {
    // The closest lesson ahead that is still open, or simply the next one
    const ahead = lessons.map((_, step) => (active + 1 + step) % lessons.length);
    moveOn.current = true;
    open(ahead.find((index) => !solved.includes(lessons[index].id)) ?? ahead[0]);
  };

  // "Next topic" is gone once it is used: continue on the first option of the new lesson
  useLayoutEffect(() => {
    if (!moveOn.current) return;
    moveOn.current = false;
    optionsRef.current?.firstElementChild.focus({ preventScroll: true });
  }, [active]);

  useLayoutEffect(() => {
    const from = pickedFrom.current;
    pickedFrom.current = null;
    if (!from) return;
    // The options are replaced by the result, so keyboard users continue on "Next"
    nextRef.current?.focus({ preventScroll: true });
    if (!motionAllowed()) return;
    const word = gapRef.current;
    const to = word.getBoundingClientRect();
    word.animate(
      [
        {
          transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${
            from.top + from.height / 2 - to.top - to.height / 2
          }px) scale(${Math.min(1, from.height / to.height)})`,
        },
        { transform: 'none' },
      ],
      { duration: 520, easing: 'cubic-bezier(0.3, 1.25, 0.5, 1)' }
    );
  }, [picked]);

  return (
    <section id="training" className="class">
      <div className="class-head">
        <SectionHeading lead="TRAINING" accent="EXPERIENCE" size="text-[clamp(2.4rem,4.7vw,4.5rem)]" className="[&>h2]:mb-0" />
        <Reveal as="p" delay={180} className="m-0 max-w-[36ch] text-[1.05rem] leading-[1.7] text-(--color-muted)">
          I&apos;ve helped teach {lessons.length} trainings at CSE events. Pick one to see it, and try a line of its code.
        </Reveal>
      </div>

      <Reveal variant="board">
        <div className="class-board">
          <WorkshopWall lessons={lessons} photos={photos} active={active} onOpen={(index) => index !== active && open(index)} />
          <div className="class-inner">
            <div className="class-topics" role="group" aria-label="Choose a topic">
              {lessons.map(({ id, topic }, index) => (
                <button key={id} type="button" aria-pressed={index === active} onClick={() => open(index)}>
                  {topic}
                  {solved.includes(id) && <Check aria-label="solved" />}
                </button>
              ))}
              <p className="class-score" role="status">
                {allSolved
                  ? `All ${lessons.length} solved. Class dismissed!`
                  : `${solved.length} of ${lessons.length} solved`}
              </p>
            </div>

            <div className="class-desk">
              {/* Every training is in the page; they share one cell so the row keeps its height */}
              <div className="class-trainings">
                {lessons.map(({ id, title, description }, index) => (
                  <div key={id} data-on={index === active}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>

              <div className="class-answer">
                <p className="class-ask">{lesson.ask}</p>
                <div className="class-code-box">
                  <pre key={lesson.id} className="class-code" style={{ '--columns': columns }}>
                    <code>
                      {lesson.code.map((line, row) => {
                        const [start, end] = line.split(GAP);
                        return (
                          <span key={line} className="class-line" style={{ '--row': row, '--chars': line.length }}>
                            {start}
                            {end !== undefined && (
                              <>
                                <span className="class-gap" style={{ '--width': longest }}>
                                  {picked ? (
                                    <span ref={gapRef} key={picked} data-right={right}>
                                      {picked}
                                    </span>
                                  ) : (
                                    <span className="sr-only">(missing word)</span>
                                  )}
                                </span>
                                {end}
                              </>
                            )}
                          </span>
                        );
                      })}
                    </code>
                  </pre>
                </div>
                {right ? (
                  <button ref={nextRef} type="button" className="class-next" onClick={next}>
                    Next topic
                    <ArrowRight aria-hidden="true" />
                  </button>
                ) : (
                  <div ref={optionsRef} className="class-options" role="group" aria-label="Options">
                    {lesson.options.map(({ name }) => (
                      <button
                        key={name}
                        type="button"
                        data-wrong={name === picked}
                        onClick={(event) => pick(event, name)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="class-result" data-state={right ? 'right' : hint ? 'wrong' : 'idle'}>
                <div className="class-screen">{right && <Output />}</div>
                <p role="status">
                  {right && lesson.why}
                  {hint}
                  {!picked && 'Pick a word and the code runs here.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-12 flex justify-center px-6">
        <Magnetic>
          <Button href="/training">
            Explore Training Page
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Magnetic>
      </Reveal>
    </section>
  );
}
