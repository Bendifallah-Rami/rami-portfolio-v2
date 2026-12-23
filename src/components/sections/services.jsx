import { ArrowUpRight, Database, Layers3, ServerCog } from 'lucide-react';
import Button from '../ui/Button';
import Folder from '../ui/Folder';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { services } from '../../data/services';

const iconMap = {
  ServerCog,
  Database,
  Layers3,
};

export default function Services() {
  return (
    <section id="services" className="relative py-16 md:py-24 [font-family:var(--font-body)]">
      <div className="glow glow-coral -left-52 top-1/3 h-[36rem] w-[36rem]" />
      <div className="glow -right-48 bottom-0 h-[32rem] w-[32rem]" />

      <div className="container relative mx-auto px-6">
        <SectionHeading lead="MY" accent="SERVICES">
          I provide focused development services that help products move from idea to production with
          strong architecture, clean code, and polished user experience.
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || ServerCog;

            return (
              <Reveal key={service.id} delay={index * 110} className="h-full">
                <article
                  className="spot-card group flex h-full flex-col overflow-hidden rounded-3xl border border-(--color-border) bg-(--color-surface)/60 transition-transform duration-500 ease-(--ease-default) hover:-translate-y-1.5"
                  style={{ '--spot': 'var(--color-coral)' }}
                >
                  <div className="flex h-56 items-end justify-center border-b border-(--color-border) bg-(--color-dark)/45 pb-10">
                    <Folder size={1.2} items={service.details} label={`${service.title} folder`} />
                  </div>

                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <h3 className="m-0 flex items-center gap-3 text-xl font-extrabold tracking-[-0.02em] text-white [font-family:var(--font-display)] lg:text-2xl">
                      <Icon className="h-6 w-6 shrink-0 text-(--color-accent)" aria-hidden="true" />
                      {service.title}
                    </h3>
                    <p className="m-0 mt-4 leading-[1.7] text-(--color-muted)">{service.summary}</p>

                    <ul className="m-0 mt-6 list-none space-y-3 border-t border-(--color-border) p-0 pt-6">
                      {service.details.map(({ name }) => (
                        <li key={name} className="flex gap-3 text-sm leading-[1.6] text-(--color-muted)">
                          <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-coral)" />
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <Magnetic>
            <Button href="/services">
              Explore Services Page
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
