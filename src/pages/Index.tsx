import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsCounter from "@/components/StatsCounter";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProgramsSection from "@/components/ProgramsSection";
import TransformationStories from "@/components/TransformationStories";
import TrainersSection from "@/components/TrainersSection";
import StackedGallery from "@/components/StackedGallery";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BMICalculator from "@/components/BMICalculator";
import InstagramSection from "@/components/InstagramSection";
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
      <TransformationStories />
      <TrainersSection />
      <StackedGallery />
      <PricingSection />
      <TestimonialsSection />
      <BMICalculator />
      <InstagramSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <CallbackPanel />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
