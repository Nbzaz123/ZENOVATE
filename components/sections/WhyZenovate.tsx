'use client';

import { features } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function WhyZenovate() {
  return (
    <section className="py-24 bg-white">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="WHY ZENOVATE"
            title="The Zenovate Edge"
          />
        </ScrollReveal>

        <div className="mt-20 space-y-20 lg:space-y-28">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const isReversed = i % 2 !== 0;

            return (
              <ScrollReveal key={feature.title} delay={0.1}>
                <div
                  className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Icon + Text */}
                  <div className="flex-1 max-w-xl">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ background: 'var(--gradient)' }}
                    >
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-headline-md text-navy mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-body-lg text-gray">
                      {feature.description}
                    </p>
                  </div>

                  {/* Decorative Element */}
                  <div className="flex-1 flex justify-center">
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                      {/* Outer glow ring */}
                      <div
                        className="absolute inset-0 rounded-3xl opacity-10 animate-pulse-glow"
                        style={{ background: 'var(--gradient)' }}
                      />
                      {/* Inner shape */}
                      <div
                        className="absolute inset-4 rounded-2xl flex items-center justify-center"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(46,75,255,0.08), rgba(5,10,36,0.04))',
                        }}
                      >
                        <Icon
                          size={64}
                          className="text-primary/20"
                          strokeWidth={1}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
