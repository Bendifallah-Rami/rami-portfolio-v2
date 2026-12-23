import { Fragment } from 'react';
import Reveal from './Reveal';

const toWords = (text) => text.split(' ').filter(Boolean);

function Words({ text, offset = 0 }) {
  return toWords(text).map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 && ' '}
      <span className="word-mask">
        <span style={{ '--i': offset + index }}>{word}</span>
      </span>
    </Fragment>
  ));
}

/** Section title: white lead + lime accent, each word rising out of a mask. */
export default function SectionHeading({
  as: Tag = 'h2',
  lead,
  accent,
  breakBeforeAccent = false,
  children,
  align = 'left',
  size = 'text-[clamp(2.2rem,5vw,4.5rem)]',
  className = 'mb-14',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'} ${className}`}>
      <Reveal
        as={Tag}
        variant="words"
        className={`m-0 mb-6 leading-none text-balance [font-family:var(--font-display)] ${size} font-black tracking-[-0.03em] text-white`}
      >
        <Words text={lead} />
        {breakBeforeAccent ? <br /> : ' '}
        <span className="text-(--color-accent)">
          <Words text={accent} offset={toWords(lead).length} />
        </span>
      </Reveal>
      {children && (
        <Reveal
          as="p"
          delay={180}
          className={`m-0 max-w-[58ch] text-[1.05rem] leading-[1.8] text-(--color-muted) ${centered ? 'mx-auto' : ''}`}
        >
          {children}
        </Reveal>
      )}
    </div>
  );
}
