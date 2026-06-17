'use client';

import ScrollReveal from '@/components/animations/ScrollReveal';

export default function AboutHero() {
  return (
    <section className="pt-32 pb-16 bg-bg-light">
      <div className="section-container max-w-4xl">
        <ScrollReveal>
          <span className="text-label-caps text-primary inline-block mb-6">
            About Us
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="text-display-hero text-navy mb-8">
            We&apos;re Obsessed With Building Brands That{' '}
            <span className="text-gradient-brand">Dominate.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-body-lg text-gray max-w-2xl">
            Zenovate Solutions is where creative vision meets technical
            excellence. We partner with ambitious brands to design, build, and
            scale their digital presence — delivering results that matter.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
