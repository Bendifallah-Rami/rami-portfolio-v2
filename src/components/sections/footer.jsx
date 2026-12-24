import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Reveal from '../motion/Reveal';
import { footerContent } from '../../data/footer';
import './footer.css';

/** A short goodbye, the ways onward, and the name in letters that jump when touched. */
export default function Footer() {
  const { name, goodbye, availability, sections, pages } = footerContent;

  return (
    <footer className="bye">
      <div className="bye-top">
        <Reveal className="bye-text">
          <p>{goodbye}</p>
          <p>{availability}</p>
        </Reveal>

        <Reveal as="nav" delay={120} className="bye-links" aria-label="Footer">
          <ul>
            {sections.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <ul>
            {pages.map(({ label, href }) => (
              <li key={label}>
                <Link href={href}>
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal variant="name" className="bye-name" aria-hidden="true">
        {[...name].map((letter, index) => (
          <span key={index} style={{ '--i': index }}>
            <span>{letter}</span>
          </span>
        ))}
      </Reveal>

      <div className="bye-end">
        <p>© {new Date().getFullYear()} Rami Bendifallah. Made in Algeria.</p>
        <a href="#home">
          Back to top
          <ArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
