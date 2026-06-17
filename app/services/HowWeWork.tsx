'use client';

import { processSteps } from '@/lib/constants';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function HowWeWork() {
  return (
    <section className="py-24 bg-navy text-white">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-label-caps text-primary inline-block mb-4">
              HOW WE WORK
            </span>
            <h2 className="text-headline-lg text-white">
              Our Proven Process
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.1}>
              <div className="glass-dark rounded-2xl p-8 h-full">
                <span className="text-headline-lg text-primary/50 font-bold block mb-4">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
