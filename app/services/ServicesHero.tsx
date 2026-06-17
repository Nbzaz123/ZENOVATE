'use client';

import ScrollReveal from '@/components/animations/ScrollReveal';

export default function ServicesHero() {
  return (
    <section className="pt-32 pb-16 bg-bg-light">
      <div className="section-container max-w-4xl">
        <ScrollReveal>
          <span className="text-label-caps text-primary inline-block mb-6">
            Our Services
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="text-display-hero text-navy mb-8">
            End-to-End Solutions for{' '}
            <span className="text-gradient-brand">Modern Brands</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-body-lg text-gray max-w-2xl">
            From concept to launch, we offer a complete suite of creative and
            technical services designed to help your brand grow, compete, and
            dominate in the digital space.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
