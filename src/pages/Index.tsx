import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AnalysisSection from "@/components/AnalysisSection";
import DiagnosticSection from "@/components/DiagnosticSection";
import ResearchSection from "@/components/ResearchSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <Navbar />
      <main>
        <HeroSection />
        <AnalysisSection />
        <DiagnosticSection />
        <ResearchSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
