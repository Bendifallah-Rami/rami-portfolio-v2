import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import Footer from '../../components/sections/footer';
import RequestTicket from '../../components/sections/RequestTicket';
import Reveal from '../../components/motion/Reveal';
import SectionHeading from '../../components/motion/SectionHeading';
import { contactContent } from '../../data/contact';
import { experienceStats } from '../../data/experience';
import { allProjects } from '../../data/projects';
import { proof } from '../../data/proof';
import { pagesMeta, seoMetadata } from '../../data/seo';
import { services } from '../../data/services';
import { trainingItems } from '../../data/training';
import { workflow } from '../../data/workflow';
import './services-page.css';

// Counted from what the site shows, so they stay true
const facts = [
  [allProjects.length, 'projects built'],
  [experienceStats[0].value, 'years of experience'],
  [trainingItems.length, 'trainings taught'],
];

export const metadata = {
  title: pagesMeta['/services'].title,
  description: pagesMeta['/services'].description,
  openGraph: {
    title: pagesMeta['/services'].title,
    description: pagesMeta['/services'].description,
    images: [seoMetadata.image],
  },
};

export default function ServicesPage() {
  const email = contactContent.channels.find(({ id }) => id === 'email').value;

  return (
    <>
      <main className="offer">
        <div className="offer-head">
          <Link href="/#services" className="offer-back">
            <ArrowLeft aria-hidden="true" />
            Back to home
          </Link>
          <SectionHeading
            as="h1"
            lead="WHAT I"
            accent="BUILD"
            size="text-[clamp(2.75rem,9vw,8rem)]"
            className="mb-0 max-w-none!"
          >
            Backends, databases and the interfaces on top of them. Tick what you need and send it to me.
          </SectionHeading>
          <Reveal as="ul" delay={240} className="offer-facts">
            {facts.map(([value, label]) => (
              <li key={label}>
                <b>{value}</b> {label}
              </li>
            ))}
          </Reveal>
        </div>

        <RequestTicket services={services} email={email} />

        <section className="proof">
          <div className="offer-title">
            <SectionHeading lead="SEE IT" accent="WORKING" size="text-[clamp(2.4rem,6vw,5rem)]" className="mb-0">
              Better than promises: projects you can open and try, or read.
            </SectionHeading>
          </div>
          <div className="proof-board">
            {proof.map(({ id, claim, text, title, live, code, shot }) => (
              <article key={id}>
                <div className="proof-text">
                  <h3>{claim}</h3>
                  <p>{text}</p>
                  <div>
                    {live && (
                      <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`}>
                        Open it
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                    {!live && code && (
                      <a href={code} target="_blank" rel="noopener noreferrer" aria-label={`Read the code of ${title}`}>
                        <Github aria-hidden="true" />
                        Read the code
                      </a>
                    )}
                    <Link href={`/projects#${id}`} aria-label={`More about ${title}`}>
                      More about it
                    </Link>
                  </div>
                </div>
                <Reveal variant="proof" className="proof-picture">
                  <Image src={shot.src} alt={title} fill sizes="(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 25vw" />
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        <section className="steps">
          <div className="offer-title">
            <SectionHeading lead="HOW WE" accent="WORK" size="text-[clamp(2.4rem,6vw,5rem)]" className="mb-0">
              Five steps, from your idea to a product that is online.
            </SectionHeading>
          </div>
          <Reveal as="ol" variant="steps" className="steps-stairs">
            {workflow.map(({ step, title, description }, index) => (
              <li key={step} style={{ '--i': index }}>
                <b aria-hidden="true">{step}</b>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
