'use client';

import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import Button from '../ui/Button';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import { services } from '../../data/services';
import { serviceDemos } from './ServiceDemos';
import './services.css';

/**
 * A shelf of three spines. On wide screens one is open at a time; on smaller ones they are
 * stacked and all open, so the spine becomes a plain heading (see services.css).
 */
export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="shelf-section">
      <div className="shelf-head">
        <SectionHeading lead="MY" accent="SERVICES" size="text-[clamp(2.9rem,8vw,7rem)]" className="[&>h2]:mb-0" />
        <Reveal as="p" delay={180} className="m-0 max-w-[46ch] text-[1.05rem] leading-[1.7] text-(--color-muted)">
          I provide focused development services that help products move from idea to production with
          strong architecture, clean code, and polished user experience.
        </Reveal>
      </div>

      <div className="shelf-frame">
        <Reveal variant="shelf" className="shelf" data-open={open}>
          {services.map((service, index) => {
            const Demo = serviceDemos[service.id];
            const [first, ...rest] = service.title.split(' ');
            const isOpen = index === open;
            const bodyId = `service-${service.id}`;

            return (
              <article key={service.id} className="shelf-item" data-service={service.id} data-open={isOpen}>
                <h3 className="shelf-title">
                  <span className="shelf-name">{service.title}</span>
                  <button
                    type="button"
                    className="shelf-spine"
                    aria-label={service.title}
                    aria-expanded={isOpen}
                    aria-controls={bodyId}
                    onClick={() => setOpen(index)}
                  >
                    <Plus className="shelf-plus" aria-hidden="true" />
                    <span className="shelf-spine-text" aria-hidden="true">
                      {first}
                      <br />
                      {rest.join(' ')}
                    </span>
                  </button>
                </h3>

                <div id={bodyId} className="shelf-body">
                  <div className="shelf-copy">
                    <p className="shelf-summary">{service.summary}</p>
                    <ul>
                      {service.details.map(({ name }) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </div>
                  <Demo />
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>

      <Reveal className="mt-12 flex justify-center">
        <Magnetic>
          <Button href="/services">
            Explore Services Page
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Magnetic>
      </Reveal>
    </section>
  );
}
