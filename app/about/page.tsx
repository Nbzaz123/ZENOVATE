import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StatsStrip from '@/components/sections/StatsStrip';
import CTABand from '@/components/sections/CTABand';
import AboutHero from './AboutHero';
import OurStory from './OurStory';
import ValuesGrid from './ValuesGrid';
import TeamSection from './TeamSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Zenovate Solutions — a premium creative and technology agency obsessed with building brands that dominate online. Meet our team, values, and story.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <OurStory />
        <ValuesGrid />
        <TeamSection />
        <StatsStrip />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}
