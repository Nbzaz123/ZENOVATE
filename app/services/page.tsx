import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTABand from '@/components/sections/CTABand';
import ServicesHero from './ServicesHero';
import ServiceBlocks from './ServiceBlocks';
import HowWeWork from './HowWeWork';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore Zenovate Solutions\' full range of services — graphic design, video editing, web & software development, UGC ads, digital marketing, and Meta ads.',
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesHero />
        <ServiceBlocks />
        <HowWeWork />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}
