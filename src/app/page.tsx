import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { PackagesSection } from "@/components/PackagesSection";
import { FounderSection } from "@/components/FounderSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { DiagonalSectionDivider } from "@/components/GeometricDecor";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DiagonalSectionDivider
          topColor="#081C2B"
          bottomColor="#FFFFFF"
          accentColor="#E30613"
        />
        <AboutSection />
        <DiagonalSectionDivider
          topColor="#FFFFFF"
          bottomColor="#081C2B"
          accentColor="#E30613"
          flip
        />
        <ServicesSection />
        <DiagonalSectionDivider
          topColor="#081C2B"
          bottomColor="#FFFFFF"
          accentColor="#E30613"
        />
        <ProjectsSection />
        <DiagonalSectionDivider
          topColor="#FFFFFF"
          bottomColor="#081C2B"
          accentColor="#E30613"
          flip
        />
        <WhyChooseUsSection />
        <DiagonalSectionDivider
          topColor="#081C2B"
          bottomColor="#F3F5F8"
          accentColor="#E30613"
        />
        <PackagesSection />
        <DiagonalSectionDivider
          topColor="#F3F5F8"
          bottomColor="#FFFFFF"
          accentColor="#E30613"
          flip
        />
        <FounderSection />
        <DiagonalSectionDivider
          topColor="#FFFFFF"
          bottomColor="#F3F5F8"
          accentColor="#E30613"
        />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
