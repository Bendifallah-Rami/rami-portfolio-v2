import Image from 'next/image';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { getPrimaryTrainingImage, trainingItems } from '../../data/training';

export default function Training() {
  const items = trainingItems.slice(0, 3);
  if (!items.length) return null;

  return (
    <section id="training" className="relative py-16 md:py-24 [font-family:var(--font-body)]">
      <div className="glow -left-52 top-10 h-[34rem] w-[34rem]" />
      <div className="glow glow-coral -right-48 bottom-0 h-[34rem] w-[34rem]" />

      <div className="container relative mx-auto px-6">
        <SectionHeading lead="TRAINING" accent="EXPERIENCE">
          A curated set of training experiences that helped sharpen my product thinking, engineering
          fundamentals, and real-world delivery practices.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 110} className="h-full">
              <article className="spot-card group flex h-full flex-col overflow-hidden rounded-3xl border border-(--color-border) bg-(--color-surface)/60 transition-transform duration-500 ease-(--ease-default) hover:-translate-y-1.5">
                <div className="relative h-56 w-full overflow-hidden bg-black">
                  <Image
                    src={getPrimaryTrainingImage(item)}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-1000 ease-(--ease-default) group-hover:scale-[1.06]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <p className="m-0 mb-3 text-sm font-semibold text-(--color-coral-text)">{item.period}</p>
                  <h3 className="m-0 mb-3 text-xl font-extrabold leading-tight tracking-[-0.02em] text-white [font-family:var(--font-display)]">
                    {item.title}
                  </h3>
                  <p className="m-0 mb-5 text-[0.95rem] leading-[1.75] text-(--color-muted)">
                    {item.description}
                  </p>
                  <ul className="m-0 mt-auto list-none space-y-2.5 border-t border-(--color-border) p-0 pt-5">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-(--color-muted)">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-(--color-accent)" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <Magnetic>
            <Button href="/training">
              Explore Training Page
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
