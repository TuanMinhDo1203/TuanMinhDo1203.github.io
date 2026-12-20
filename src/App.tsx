import { FeaturedProjects } from "./components/FeaturedProjects";
import { PublicationList } from "./components/PublicationList";
import { HonorsSection } from "./components/HonorsSection";
import { FigureViewerProvider } from "./components/FigureViewer";
import { ExperienceSection } from "./components/ExperienceSection";
import { SiteHeader } from "./components/SiteHeader";
import { AboutSection, EducationSection, HeroSection, NewsSection, SiteFooter } from "./components/ResearchSections";

export default function App() {
  return (
    <FigureViewerProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <NewsSection />
        <PublicationList />
        <FeaturedProjects />
        <ExperienceSection />
        <EducationSection />
        <HonorsSection />
        <AboutSection />
      </main>
      <SiteFooter />
    </FigureViewerProvider>
  );
}
