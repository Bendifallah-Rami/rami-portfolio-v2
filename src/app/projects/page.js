import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import ProjectsGallery from '../../components/sections/ProjectsGallery';
import SectionHeading from '../../components/motion/SectionHeading';
import { pagesMeta, seoMetadata } from '../../data/seo';

export const metadata = {
  title: pagesMeta['/projects'].title,
  description: pagesMeta['/projects'].description,
  openGraph: {
    title: pagesMeta['/projects'].title,
    description: pagesMeta['/projects'].description,
    images: [seoMetadata.image],
  },
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip [font-family:var(--font-body)]">
      <div className="glow -right-40 -top-40 h-[38rem] w-[38rem]" />
      <div className="glow glow-coral -left-60 top-[60rem] h-[38rem] w-[38rem]" />

      <div className="container mx-auto px-6 py-16 relative">
        {/* Header */}
        <div className="mb-16">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 mb-8 text-(--color-muted) transition-colors duration-300 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </Link>

          <SectionHeading
            as="h1"
            lead="ALL"
            accent="PROJECTS"
            size="text-[clamp(2.5rem,6vw,5rem)]"
            className=""
          >
            A comprehensive showcase of my work across web development, full-stack applications, and
            modern architecture.
          </SectionHeading>
        </div>

        {/* Projects Gallery - Split View */}
        <ProjectsGallery />
      </div>
    </main>
  );
}
