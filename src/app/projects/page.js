import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Footer from '../../components/sections/footer';
import ProjectDrawer from '../../components/sections/ProjectDrawer';
import SectionHeading from '../../components/motion/SectionHeading';
import { kinds, projectFolders } from '../../data/projectFolders';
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
    <>
      <main className="projects-page">
        <div className="projects-head">
          <Link href="/#projects" className="projects-back">
            <ArrowLeft aria-hidden="true" />
            Back to home
          </Link>
          <SectionHeading as="h1" lead="ALL" accent="PROJECTS" size="text-[clamp(2.75rem,9vw,8rem)]" className="mb-0 max-w-none!">
            {projectFolders.length} projects, from club websites to backend APIs. Open a folder to look inside.
          </SectionHeading>
        </div>
        <ProjectDrawer projects={projectFolders} kinds={kinds} />
      </main>
      <Footer />
    </>
  );
}
