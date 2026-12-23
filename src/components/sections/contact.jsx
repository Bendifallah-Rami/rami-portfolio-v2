import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import Button from '../ui/Button';
import Magnetic from '../motion/Magnetic';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import CopyEmail from './CopyEmail';
import { contactContent } from '../../data/contact';
import { socialLinks } from '../../data/navitems';

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
  Email: Mail,
};

const externalProps = (href) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export default function Contact() {
  const { primaryCta, highlights, channels } = contactContent;
  const email = channels.find((channel) => channel.id === 'email').value;

  return (
    <section id="contact" className="relative py-16 md:py-24 [font-family:var(--font-body)]">
      <div className="container relative mx-auto max-w-7xl px-6">
        <Reveal
          variant="scale"
          className="relative overflow-hidden rounded-[2rem] border border-(--color-border) bg-(--color-surface)/60 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          <div className="glow -left-40 -top-64 h-[36rem] w-[36rem]" />
          <div className="glow glow-coral -bottom-72 -right-32 h-[40rem] w-[40rem]" style={{ opacity: 0.24 }} />

          <div className="relative">
            <SectionHeading
              lead="Have an Awesome Project Idea?"
              accent="Let’s Discuss"
              size="text-[clamp(2.1rem,5.2vw,4.5rem)]"
              className="mb-10"
            >
              Ready to bring your vision to life? Reach out and let&apos;s explore what we can build
              together.
            </SectionHeading>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnetic className="flex sm:inline-flex">
                <Button href={primaryCta.href} {...externalProps(primaryCta.href)} className="w-full sm:w-auto">
                  {primaryCta.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>
              <CopyEmail email={email} />

              <ul className="m-0 flex list-none gap-2 p-0 sm:ml-auto">
                {socialLinks.map(({ label, href }) => {
                  const Icon = socialIconMap[label] || Mail;
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        {...externalProps(href)}
                        aria-label={label}
                        title={label}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-(--color-border) text-(--color-muted) transition-[transform,background-color,border-color,color] duration-300 ease-(--ease-default) hover:-translate-y-1 hover:border-(--color-coral) hover:bg-(--color-coral) hover:text-[#12141D]"
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <dl className="m-0 mt-14 grid gap-6 border-t border-(--color-border) pt-8 sm:grid-cols-3">
              {highlights.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-(--color-muted)">{label}</dt>
                  <dd className="m-0 mt-1 text-lg font-bold text-white [font-family:var(--font-display)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
