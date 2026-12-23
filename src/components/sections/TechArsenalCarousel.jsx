import { techArsenal } from '../../data/techArsenal';
import Marquee from '../motion/Marquee';
import SectionHeading from '../motion/SectionHeading';

const techs = techArsenal.flatMap(({ category, items }) =>
  items.map((tech) => ({ ...tech, category }))
);
const half = Math.ceil(techs.length / 2);
const rows = [
  { direction: 'left', items: techs.slice(0, half) },
  { direction: 'right', items: techs.slice(half) },
];

export default function TechArsenalCarousel() {
  return (
    <section className="relative overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          lead="My Tech"
          accent="Arsenal"
          align="center"
          size="text-[clamp(2rem,5vw,4rem)]"
        >
          I specialize in production-grade technologies that scale. Here&apos;s what I use to build
          reliable, fast, and maintainable systems.
        </SectionHeading>
      </div>

      <div className="space-y-5">
        {rows.map(({ direction, items }) => (
          <Marquee key={direction} direction={direction} duration={55}>
            {items.map((tech) => (
              <div
                key={tech.name}
                className="spot-card mr-5 w-80 shrink-0 rounded-3xl border border-(--color-border) bg-(--color-surface)/60 p-6"
              >
                <p className="m-0 text-sm font-semibold text-(--color-coral-text)">{tech.category}</p>
                <h3 className="m-0 mt-3 text-lg font-extrabold text-white [font-family:var(--font-display)]">
                  {tech.name}
                </h3>
                <p className="m-0 mt-1.5 text-sm leading-relaxed text-(--color-muted)">{tech.desc}</p>
              </div>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
