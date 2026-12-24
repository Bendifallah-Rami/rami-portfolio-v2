import Link from 'next/link';
import { Database, Layers3, ServerCog } from 'lucide-react';
import Button from '../../components/ui/Button';
import { experienceStats } from '../../data/experience';
import { allProjects } from '../../data/projects';
import { services } from '../../data/services';
import { trainingItems } from '../../data/training';
import { workflow } from '../../data/workflow';
import WhyChooseCarousel from './WhyChooseCarousel';
import TechArsenalCarousel from '../../components/sections/TechArsenalCarousel';
import Magnetic from '../../components/motion/Magnetic';
import Reveal from '../../components/motion/Reveal';
import SectionHeading from '../../components/motion/SectionHeading';
import { pagesMeta, seoMetadata } from '../../data/seo';

const iconMap = {
  ServerCog,
  Database,
  Layers3,
};

export const metadata = {
  title: pagesMeta['/services'].title,
  description: pagesMeta['/services'].description,
  openGraph: {
    title: pagesMeta['/services'].title,
    description: pagesMeta['/services'].description,
    images: [seoMetadata.image],
  },
};

// Counted from what the site shows, so they stay true
const facts = [
  `${allProjects.length} Projects Built`,
  `${experienceStats[0].value} ${experienceStats[0].label}`,
  `${trainingItems.length} Trainings Taught`,
];

export default function ServicesPage() {
  return (
    <div className="relative overflow-x-clip [font-family:var(--font-body)]">
      {/* Navigation Back */}
      <div className="sticky top-0 z-50 border-b border-(--color-border)/20 bg-(--color-dark)/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-(--color-muted) transition-colors duration-200 hover:text-white"
          >
            <span>←</span>
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section - Powerful & Client-Focused */}
      <section className="relative overflow-hidden px-6 py-14 sm:py-18">
        <div className="glow -right-40 -top-52 h-[42rem] w-[42rem]" />
        <div className="glow glow-coral -left-60 top-10 h-[34rem] w-[34rem]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 max-w-4xl">
            <SectionHeading
              as="h1"
              lead="Scale Your Business"
              accent="With Powerful Software"
              breakBeforeAccent
              size="text-[clamp(2.5rem,6vw,5.5rem)]"
              className="mb-8"
            >
              From concept to launch, I build production-grade systems that solve real problems.
              Let&apos;s turn your vision into a scalable product that delights users and drives
              results.
            </SectionHeading>
            <div className="flex flex-wrap gap-3 text-sm">
              {facts.map((stat) => (
                <span
                  key={stat}
                  className="inline-flex items-center gap-2 rounded-full bg-(--color-accent)/12 border border-(--color-accent)/30 px-4 py-2 text-(--color-accent)"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
                  {stat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Services - Visual & Engaging */}
      <section className="relative px-6 py-12">
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading lead="What I" accent="Build" align="center" size="text-[clamp(2rem,5vw,4rem)]">
            Comprehensive solutions tailored to your needs, from robust backends to polished
            frontends.
          </SectionHeading>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || ServerCog;
              return (
                <Reveal key={service.id} delay={index * 110} className="h-full">
                  <article
                    className="spot-card h-full overflow-hidden rounded-3xl border border-(--color-border) bg-(--color-surface)/60 p-8 transition-transform duration-500 ease-(--ease-default) hover:-translate-y-1.5"
                    style={{ '--spot': 'var(--color-coral)' }}
                  >
                    <div className="relative mb-6">
                      <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-(--color-accent)/12 transition-all duration-300 group-hover:bg-(--color-accent)/25">
                        <Icon className="h-8 w-8 text-(--color-accent)" />
                      </div>
                    </div>

                    <h3 className="m-0 mb-3 [font-family:var(--font-display)] text-[1.5rem] font-black tracking-[-0.02em] text-white">
                      {service.title}
                    </h3>

                    <p className="m-0 mb-6 text-[0.95rem] leading-[1.6] text-(--color-muted)">
                      {service.summary}
                    </p>

                    <ul className="m-0 list-none space-y-2.5 p-0">
                      {service.details.slice(0, 4).map((detail) => {
                        const detailText = typeof detail === 'string' ? detail : detail.name;
                        return (
                          <li
                            key={detailText}
                            className="flex items-center gap-2.5 text-[0.9rem] text-(--color-muted)"
                          >
                            <div className="h-1.5 w-1.5 rounded-full bg-(--color-accent)/60" />
                            {detailText}
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

          {/* Results Section - Carousel */}
          <WhyChooseCarousel />

      {/* Process Section - Roadmap */}
      <section className="relative px-6 py-12">
        <div className="glow glow-coral -left-60 top-0 h-[36rem] w-[36rem]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading lead="How We Work" accent="Together" align="center" size="text-[clamp(2rem,5vw,4rem)]">
            A clear, structured journey from your initial vision to a live, thriving product.
          </SectionHeading>

          {/* Horizontal Roadmap */}
          <div className="mx-auto max-w-6xl">
            {/* Connecting Line */}
            <div className="relative mb-12">
              <div className="absolute left-0 right-0 top-8 h-0.5 bg-linear-to-r from-transparent via-(--color-accent)/40 to-transparent" />
              
              {/* Steps Container */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
                {workflow.map((item, idx) => (
                  <Reveal key={item.step} delay={idx * 120} className="relative">
                    {/* Step Circle */}
                    <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-3 border-(--color-accent) bg-(--color-dark)">
                      <span className="[font-family:var(--font-display)] text-sm font-black text-(--color-accent)">
                        {item.step}
                      </span>
                    </div>

                    {/* Step Content Card */}
                    <div className="rounded-xl border border-(--color-border)/60 bg-(--color-surface)/20 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:border-(--color-coral)">
                      <h3 className="m-0 mb-3 text-base font-black text-white [font-family:var(--font-display)] leading-tight">
                        {item.title}
                      </h3>
                      <p className="m-0 text-sm leading-[1.6] text-(--color-muted) [font-family:var(--font-body)]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* End State Badge */}
            <div className="mx-auto mt-6 flex justify-center">
              <div className="rounded-full bg-(--color-accent)/10 border border-(--color-accent)/30 px-5 py-2 text-center">
                <p className="m-0 text-xs font-semibold text-(--color-accent) [font-family:var(--font-display)]">
                  Live & Thriving
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Arsenal Carousel Section */}
      <TechArsenalCarousel />

      {/* Final CTA - Strong & Clear */}
      <section className="relative px-6 py-14">
        <div className="glow left-1/3 top-0 h-[30rem] w-[30rem]" />

        <div className="relative mx-auto max-w-4xl">
          <div className="rounded-3xl border border-(--color-border) bg-(--color-surface)/40 p-12 text-center backdrop-blur-sm">
            <h2 className="m-0 mb-4 [font-family:var(--font-display)] text-4xl font-black tracking-[-0.02em] text-white">
              Let&apos;s Build Your <span className="text-(--color-accent)">Next Big Thing</span>
            </h2>
            <p className="m-0 mx-auto mb-8 max-w-[55ch] text-[1.05rem] leading-[1.8] text-(--color-muted)">
              Ready to transform your ideas into a powerful product? Let&apos;s start a conversation about what&apos;s possible.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Magnetic>
                <Button href="/#contact">Schedule a Call</Button>
              </Magnetic>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-(--color-border) px-6 py-3.5 text-sm font-bold text-white transition-colors duration-300 [font-family:var(--font-display)] hover:border-(--color-coral)"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
