import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import GallerySection from "@/components/GallerySection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden mesh-gradient noise-overlay">
      <Navbar />

      <main className="flex flex-col">
        <HeroSection />
        <FeaturesSection />
        <GallerySection />
        <HowItWorksSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
