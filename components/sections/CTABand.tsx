'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function CTABand() {
  return (
    <section className="py-24 bg-gradient-brand text-white">
      <div className="section-container text-center">
        <ScrollReveal>
          <h2 className="text-headline-lg text-white mb-6 max-w-2xl mx-auto">
            Ready to Grow Your Brand?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-body-lg text-white/70 max-w-xl mx-auto mb-10">
            Let&apos;s build something extraordinary together. Get in touch and
            let&apos;s turn your vision into reality.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-semibold rounded-lg hover:bg-white/90 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Start a Project
            <ArrowRight size={18} />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
