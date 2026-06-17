'use client';

import { CheckCircle } from 'lucide-react';
import { services } from '@/lib/constants';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function ServiceBlocks() {
  return (
    <section className="py-16 bg-white">
      <div className="section-container">
        {services.map((service, i) => {
          const Icon = service.icon;
          const isEven = i % 2 === 0;

          return (
            <ScrollReveal key={service.id}>
              <div
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 py-16 ${
                  i < services.length - 1
                    ? 'border-b border-outline-variant/20'
                    : ''
                } ${isEven ? '' : 'lg:flex-row-reverse'}`}
              >
                {/* Visual: Decorative Card */}
                <div className="flex-1 flex justify-center">
                  <div
                    className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-3xl flex items-center justify-center"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(46,75,255,0.08), rgba(10,31,140,0.05))',
                    }}
                  >
                    {/* Gradient border glow */}
                    <div
                      className="absolute -inset-px rounded-3xl opacity-30"
                      style={{
                        background: 'var(--gradient)',
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        WebkitMaskComposite: 'xor',
                        padding: '1px',
                      }}
                    />
                    <Icon
                      size={80}
                      className="text-primary/30"
                      strokeWidth={1}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: 'var(--gradient)' }}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h2 className="text-headline-md text-navy mb-4">
                    {service.title}
                  </h2>
                  <p className="text-body-lg text-gray mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-navy"
                      >
                        <CheckCircle
                          size={18}
                          className="text-primary flex-shrink-0 mt-0.5"
                        />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
