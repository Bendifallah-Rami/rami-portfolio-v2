import { Github, Instagram, Linkedin } from 'lucide-react';
import Reveal from '../motion/Reveal';
import SectionHeading from '../motion/SectionHeading';
import AlgiersTime from './AlgiersTime';
import CopyEmail from './CopyEmail';
import Letter from './Letter';
import { contactContent } from '../../data/contact';
import { socialLinks } from '../../data/navitems';
import './contact.css';

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram };

/** A coral block with an envelope: visitors finish a started letter and send it by email. */
export default function Contact() {
  const { channels, highlights, letters } = contactContent;
  const email = channels.find(({ id }) => id === 'email').value;
  const reply = highlights.find(({ label }) => label === 'Typical reply');

  return (
    <section id="contact" className="mail">
      <div className="mail-inner">
        <div className="mail-intro">
          <SectionHeading
            lead="Have an Awesome Project Idea?"
            accent="Let’s Discuss"
            size="text-[clamp(2.5rem,5vw,4.75rem)]"
            className="mb-0"
          >
            The letter is already started. Finish it and send it from your own email, or copy my
            address.
          </SectionHeading>

          <Reveal delay={260} className="mail-reach">
            <CopyEmail email={email} />
            <ul className="mail-social">
              {socialLinks
                .filter(({ label }) => socialIcons[label])
                .map(({ label, href }) => {
                  const Icon = socialIcons[label];
                  return (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        <Icon aria-hidden="true" />
                        {label}
                      </a>
                    </li>
                  );
                })}
            </ul>
          </Reveal>

          <Reveal as="dl" delay={340} className="mail-facts">
            <div>
              <dt>{reply.label}</dt>
              <dd>{reply.value}</dd>
            </div>
            <div>
              <dt>My time in Algiers</dt>
              <dd>
                <AlgiersTime />
              </dd>
            </div>
          </Reveal>
        </div>

        <Reveal variant="letter">
          <Letter email={email} letters={letters} />
        </Reveal>
      </div>
    </section>
  );
}
