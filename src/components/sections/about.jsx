import ScrollStack from '../ui/ScrollStack';
import SectionHeading from '../motion/SectionHeading';
import { User, Code2, Terminal, Sparkles, Coffee, Globe } from 'lucide-react';
import { backendFocusSkills } from '../../data/about';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-16 md:py-24 [font-family:var(--font-body)]"
    >
      <div className="glow -left-40 top-1/4 h-[34rem] w-[34rem]" />
      <div className="glow glow-coral -right-40 bottom-0 h-[34rem] w-[34rem]" />

      <div className="container mx-auto px-6">
        <SectionHeading
          lead="A LITTLE BIT"
          accent="ABOUT ME"
          breakBeforeAccent
          size="text-[clamp(2.5rem,6vw,5rem)]"
        >
          I blend technical expertise with a passion for problem-solving to build digital experiences
          that make an impact.
        </SectionHeading>
      </div>

      <div className="container mx-auto px-6">
        <ScrollStack>
          {/* Card 1: Intro */}
          <div className="flex flex-1 flex-col [font-family:var(--font-body)]">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-accent)/10">
              <User className="h-6 w-6 text-(--color-accent)" />
            </div>
            <h3 className="mb-4 flex items-center gap-3 [font-family:var(--font-display)] text-2xl font-extrabold tracking-[-0.02em] text-white md:text-4xl">
              Computer Science Student <Sparkles className="h-6 w-6 text-(--color-accent)" />
            </h3>
            <p className="mb-8 max-w-[68ch] text-base leading-relaxed md:text-lg text-(--color-muted)">
              Hello! I&apos;m <span className="text-white font-semibold">Rami</span>, a computer science student at{' '}
              <span className="text-(--color-accent)">ESI Algiers</span>. I&apos;m a passionate full-stack developer
              with a love for creating elegant, efficient solutions to complex problems.
            </p>
            <div className="mt-auto flex gap-3">
              <span className="rounded-full border border-(--color-border) px-4 py-2 text-sm font-medium text-(--color-muted)">ESI Algiers</span>
              <span className="rounded-full border border-(--color-border) px-4 py-2 text-sm font-medium text-(--color-muted)">Problem Solver</span>
            </div>
          </div>

          {/* Card 2: Focus */}
          <div className="flex flex-1 flex-col [font-family:var(--font-body)]">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-coral)/15">
              <Terminal className="h-6 w-6 text-(--color-coral-text)" />
            </div>
            <h3 className="mb-4 [font-family:var(--font-display)] text-2xl font-extrabold tracking-[-0.02em] text-white md:text-4xl">
              Scalable Backend <span className="text-(--color-coral-text)">&amp;</span> Robust Systems
            </h3>
            <p className="mb-8 max-w-[68ch] text-base leading-relaxed md:text-lg text-(--color-muted)">
              I specialize in <span className="text-white font-semibold">backend development</span> while maintaining strong
              frontend skills. I focus on building scalable APIs, robust databases, and functional frontends
              using modern technologies. My goal is to create applications that are performant and
              provide exceptional user experiences.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-auto">
              {backendFocusSkills.map((skill) => (
                <div key={skill} className="flex items-center justify-center rounded-xl border border-(--color-border) px-3 py-3 text-sm font-semibold text-white">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Beyond coding */}
          <div className="flex flex-1 flex-col [font-family:var(--font-body)]">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-accent)/10">
              <Globe className="h-6 w-6 text-(--color-accent)" />
            </div>
            <h3 className="mb-4 [font-family:var(--font-display)] text-2xl font-extrabold tracking-[-0.02em] text-white md:text-4xl">
              Beyond <span className="text-(--color-accent) underline decoration-(--color-coral) decoration-2 underline-offset-8">the Code</span>
            </h3>
            <p className="mb-8 max-w-[68ch] text-base leading-relaxed md:text-lg text-(--color-muted)">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to
              open source projects, or staying updated with the latest development trends and best practices.
              I believe in <span className="text-white font-semibold">continuous learning</span> and
              sharing knowledge with the community.
            </p>
            <div className="flex flex-wrap gap-6 mt-auto">
              <div className="flex items-center gap-3">
                <Coffee className="h-5 w-5 text-(--color-accent)" />
                <span className="text-sm italic text-(--color-muted)">Life-long learner</span>
              </div>
              <div className="flex items-center gap-3">
                <Code2 className="h-5 w-5 text-(--color-accent)" />
                <span className="text-sm italic text-(--color-muted)">Open Source advocate</span>
              </div>
            </div>
          </div>
        </ScrollStack>
      </div>
    </section>
  );
}
