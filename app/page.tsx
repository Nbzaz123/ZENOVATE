import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import TrustBar from '@/components/sections/TrustBar';
import AboutSection from '@/components/sections/AboutSection';
import SoftwareShowcase from '@/components/sections/SoftwareShowcase';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import CreativeEcosystem from '@/components/sections/CreativeEcosystem';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import LimitedOfferSection from '@/components/sections/LimitedOfferSection';
import ContactSection from '@/components/sections/ContactSection';
import FloatingElements from '@/components/sections/FloatingElements';
import ParticleField from '@/components/ui/ParticleField';
import GlobalCursorGlow from '@/components/ui/GlobalCursorGlow';

export default function HomePage() {
  return (
    <>
      {/* Global Cursor Glow */}
      <GlobalCursorGlow />

      {/* Background Interactive Particles */}
      <ParticleField />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 flex-grow">
        <HeroSection />
        <TrustBar />
        <AboutSection />
        <SoftwareShowcase />
        <WhyChooseSection />
        <CreativeEcosystem />
        <TestimonialsSection />
        <FAQSection />
        <LimitedOfferSection />
        <ContactSection />
      </main>

      {/* Footer & Floating CTAs */}
      <Footer />
      <FloatingElements />
    </>
  );
}
