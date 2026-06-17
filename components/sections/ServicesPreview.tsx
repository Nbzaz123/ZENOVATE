'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function ServicesPreview() {
  const previewServices = services.slice(0, 6);

  return (
    <section className="py-24 bg-bg-light">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="WHAT WE DO"
            title="Services Built for Growth"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {previewServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.id} delay={i * 0.08}>
                <GlassCard className="p-8 h-full">
                  <Icon size={28} className="text-primary mb-4" />
                  <h3 className="font-semibold text-navy text-lg mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray text-sm leading-relaxed">
                    {service.shortDescription}
                  </p>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
            >
              View all services
              <ArrowRight size={18} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
