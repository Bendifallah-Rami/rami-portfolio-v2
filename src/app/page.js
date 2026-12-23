import Hero from "../components/sections/home";
import About from "../components/sections/about";
import Experience from "../components/sections/experience";
import Training from "../components/sections/training";
import Skills from "../components/sections/skills";
import Services from "../components/sections/services";
import Projects from "../components/sections/projects";
import Contact from "../components/sections/contact";
import Footer from "../components/sections/footer";
import StaggeredMenu from "../components/ui/StaggeredMenu";
import { links as navLinks, socialLinks } from "../data/navitems";
import { pagesMeta, seoMetadata } from "../data/seo";
import { getWorkshopPhotos } from "../data/workshopPhotos";

export const metadata = {
  title: pagesMeta['/'].title,
  description: pagesMeta['/'].description,
  openGraph: {
    title: pagesMeta['/'].title,
    description: pagesMeta['/'].description,
    images: [seoMetadata.image],
  },
};

export default function Home() {
  const menuItems = navLinks.map((item) => ({
    label: item.label,
    link: item.href,
    ariaLabel: `Go to ${item.label}`,
  }));

  const menuSocialItems = socialLinks.map((item) => ({
    label: item.label,
    link: item.href,
  }));

  return (
    <div className="relative">
      <StaggeredMenu
        isFixed
        position="right"
        logoUrl="/logo.png"
        items={menuItems}
        socialItems={menuSocialItems}
        displaySocials
        displayItemNumbering
        colors={['var(--menu-prelayer-1)', 'var(--menu-prelayer-2)', 'var(--menu-prelayer-3)']}
        accentColor="var(--color-accent)"
        menuButtonColor="var(--color-white)"
        openMenuButtonColor="var(--color-white)"
        panelWidth="clamp(340px, 44vw, 580px)"
        panelHeight="100dvh"
      />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Training photos={getWorkshopPhotos()} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
