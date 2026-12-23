import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import TrainingCardsGrid from '../../components/sections/TrainingCardsGrid';
import { trainingItems } from '../../data/training';
import SectionHeading from '../../components/motion/SectionHeading';
import { pagesMeta, seoMetadata } from '../../data/seo';

export const metadata = {
  title: pagesMeta['/training'].title,
  description: pagesMeta['/training'].description,
  openGraph: {
    title: pagesMeta['/training'].title,
    description: pagesMeta['/training'].description,
    images: [seoMetadata.image],
  },
};

export default function TrainingPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip [font-family:var(--font-body)]">
      <div className="glow -right-40 -top-40 h-[38rem] w-[38rem]" />
      <div className="glow glow-coral -left-60 bottom-0 h-[38rem] w-[38rem]" />

      <div className="container mx-auto relative px-6 py-16">
        <Link
          href="/#training"
          className="mb-8 inline-flex items-center gap-2 text-(--color-muted) transition-colors duration-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <SectionHeading as="h1" lead="TRAINING" accent="EXPERIENCE">
          A complete view of the training tracks that built my technical depth and delivery mindset.
        </SectionHeading>

        <TrainingCardsGrid items={trainingItems} />
      </div>
    </main>
  );
}
