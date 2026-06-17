'use client';

import { values } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function ValuesGrid() {
  return (
    <section className="py-24 bg-bg-light">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="OUR VALUES"
            title="Our Core Values"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 max-w-4xl mx-auto">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <GlassCard className="p-8 h-full">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: 'var(--gradient)' }}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-navy text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray text-sm leading-relaxed">
                    {value.description}
                  </p>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
