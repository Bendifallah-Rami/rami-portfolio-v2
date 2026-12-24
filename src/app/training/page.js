import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Footer from '../../components/sections/footer';
import TrainingSlides from '../../components/sections/TrainingSlides';
import SectionHeading from '../../components/motion/SectionHeading';
import { trainingItems } from '../../data/training';
import { pagesMeta, seoMetadata } from '../../data/seo';
import { getWorkshopPhotos } from '../../data/workshopPhotos';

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
    <>
      <main className="training-page">
        <div className="training-head">
          <Link href="/#training" className="training-back">
            <ArrowLeft aria-hidden="true" />
            Back to home
          </Link>
          <SectionHeading
            as="h1"
            lead="TRAINING"
            accent="EXPERIENCE"
            size="text-[clamp(2.4rem,7.4vw,7rem)]"
            className="mb-0 max-w-none!"
          >
            I&apos;ve helped teach {trainingItems.length} trainings at CSE events, from Pascal for first-year
            students to building websites with AI.
          </SectionHeading>
        </div>
        <TrainingSlides photos={getWorkshopPhotos()} />
      </main>
      <Footer />
    </>
  );
}
