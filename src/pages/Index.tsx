import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsCounter from "@/components/StatsCounter";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProgramsSection from "@/components/ProgramsSection";
import TrainersSection from "@/components/TrainersSection";
import GallerySection from "@/components/GallerySection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CallbackPanel from "@/components/CallbackPanel";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsCounter />
      <WhyChooseUs />
      <ProgramsSection />
      <TrainersSection />
      <GallerySection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <CallbackPanel />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
