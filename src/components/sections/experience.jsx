import { experienceStats } from '../../data/experience';
import CountUp from '../motion/CountUp';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 md:py-24 [font-family:var(--font-body)]">
      <div className="glow glow-coral left-1/4 -top-32 h-[32rem] w-[32rem]" />

      <div className="container relative mx-auto px-6">
        <SectionHeading lead="STATS" accent="PROVE A LOT!" align="center">
          Behind every great website, there are powerful stats that prove its success.
        </SectionHeading>

        <div className="grid grid-cols-2 border-t border-(--color-border) lg:grid-cols-4">
          {experienceStats.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 90}
              className="border-b border-(--color-border) px-4 py-8 odd:border-r sm:px-8 sm:py-12 lg:border-r lg:last:border-r-0"
            >
              <p className="m-0 text-[clamp(2.4rem,5.4vw,5rem)] font-black leading-none tracking-[-0.04em] text-white [font-family:var(--font-display)]">
                <CountUp value={item.value} />
              </p>
              <p className="m-0 mt-4 text-sm font-medium text-(--color-muted) sm:text-base">
                {item.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
