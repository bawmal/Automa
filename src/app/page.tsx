import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CredibilityStrip from "@/components/CredibilityStrip";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import HowItWorks from "@/components/HowItWorks";
import InitialMarket from "@/components/InitialMarket";
import PlatformSection from "@/components/PlatformSection";
import VisionSection from "@/components/VisionSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CredibilityStrip />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <InitialMarket />
      <PlatformSection />
      <VisionSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
}
