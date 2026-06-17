'use client';

import { processSteps } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function ProcessTimeline() {
  return (
    <section className="py-24 bg-bg-light">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="OUR PROCESS"
            title="From Vision to Reality"
          />
        </ScrollReveal>

        {/* Desktop: horizontal layout */}
        <div className="hidden md:grid grid-cols-4 gap-0 mt-16 relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-outline-variant/30" />

          {processSteps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.15}>
              <div className="flex flex-col items-center text-center px-4 relative">
                {/* Number circle */}
                <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center bg-white mb-6 shadow-md"
                  style={{
                    border: '2px solid transparent',
                    backgroundClip: 'padding-box',
                    boxShadow: '0 0 0 2px var(--primary)',
                  }}
                >
                  <span className="text-headline-md text-primary font-bold text-sm">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-gray text-sm leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile: vertical layout */}
        <div className="md:hidden mt-12 space-y-0 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-8 top-8 bottom-8 w-px bg-outline-variant/30" />

          {processSteps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.12}>
              <div className="flex gap-6 py-6 relative">
                {/* Number circle */}
                <div
                  className="flex-shrink-0 relative z-10 w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-md"
                  style={{ boxShadow: '0 0 0 2px var(--primary)' }}
                >
                  <span className="text-primary font-bold">
                    {step.number}
                  </span>
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-navy text-lg mb-1">
                    {step.title}
                  </h3>
                  <p className="text-gray text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
