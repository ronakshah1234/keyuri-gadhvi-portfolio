import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ResultsStrip } from "@/components/ResultsStrip";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { PlatformsAndProcess } from "@/components/PlatformsAndProcess";
import { ToolsAndHybridSection } from "@/components/ToolsAndHybridSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ResultsStrip />
        <CaseStudiesSection />
        <ShowcaseSection />
        <PlatformsAndProcess />
        <ToolsAndHybridSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
