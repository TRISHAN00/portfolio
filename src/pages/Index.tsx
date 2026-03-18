import ClientsSection from "@/components/ClientsSection";
import ContactSection from "@/components/ContactSection";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PageTransition from "@/components/PageTransition";
import Preloader from "@/components/Preloader";
import SkillsSection from "@/components/SkillsSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WorksSection from "@/components/WorksSection";
import useSmoothScroll from "@/hooks/useSmoothScroll";
import { useState } from "react";

const IndexContent = () => {
  useSmoothScroll();

  return (
    <PageTransition>
      <div className="min-h-screen bg-background transition-colors duration-300">
        <Header />
        <main>
          <div data-animate>
            <HeroSection />
          </div>
          <div data-animate>
            <ClientsSection />
          </div>
          <div data-animate>
            <SkillsSection />
          </div>
          <div data-animate>
            <StatsSection />
          </div>
          <div data-animate>
            <WorksSection />
          </div>

          <div data-animate>
            <TestimonialsSection />
          </div>
          <div data-animate>
            <ContactSection />
          </div>
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </PageTransition>
  );
};

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <Preloader onComplete={() => setIsLoading(false)} />;
  }

  return <IndexContent />;
};

export default Index;
