'use client';

import {
  Palette,
  Film,
  Globe,
  Share2,
  Send,
} from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { ECOSYSTEM_STEPS } from '@/lib/constants';

const ICON_MAP: Record<string, React.ElementType> = {
  palette: Palette,
  film: Film,
  globe: Globe,
  'share-2': Share2,
  send: Send,
};

export default function CreativeEcosystem() {
  return (
    <section
      id="ecosystem"
      className="section-padding relative overflow-hidden bg-[#050816]"
    >
      <div className="section-container">
        <SectionHeading
          label="CREATIVE ECOSYSTEM"
          title="Your Complete Creative Workflow"
        />

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical gradient line — desktop centered, mobile left */}
          <div className="hidden md:block timeline-line" />
          <div
            className="md:hidden absolute left-6 top-0 bottom-0 w-0.5"
            style={{
              background:
                'linear-gradient(to bottom, transparent, #0A56FF, #A855F7, #FF0000, #FF9966, transparent)',
            }}
          />

          {/* Animated flowing particles along the line */}
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="hidden md:block absolute left-1/2 w-2 h-2 rounded-full -translate-x-1/2"
              style={{
                background: '#0A56FF',
                boxShadow: '0 0 8px rgba(10,86,255,0.6)',
                animation: `particle-float ${8 + idx * 2}s linear infinite`,
                animationDelay: `${idx * 2}s`,
                top: '0%',
              }}
            />
          ))}

          <div className="space-y-4 md:space-y-16">
            {ECOSYSTEM_STEPS.map((step, i) => {
              const Icon = (ICON_MAP[step.icon] || Palette) as any;
              const isEven = i % 2 === 0;

              return (
                <ScrollReveal
                  key={step.title}
                  delay={i * 0.1}
                  direction={isEven ? 'left' : 'right'}
                >
                  {/* Desktop: alternating layout */}
                  <div className="hidden md:flex items-center gap-8">
                    {/* Left content */}
                    <div
                      className={`flex-1 ${
                        isEven ? 'text-right' : 'order-3 text-left'
                      }`}
                    >
                      {isEven && (
                        <div className="glass-card rounded-2xl p-6 inline-block max-w-md ml-auto">
                          <div className="flex items-center gap-3 justify-end mb-3">
                            <h3 className="font-display font-semibold text-white text-lg">
                              {step.title}
                            </h3>
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{ background: step.color }}
                            >
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                          </div>
                          <p className="text-sm text-[#94A3B8]">
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="flex-shrink-0 order-2 relative z-10">
                      <div
                        className="timeline-dot"
                        style={{
                          background: step.color,
                          boxShadow: `0 0 20px ${step.color}60`,
                        }}
                      />
                    </div>

                    {/* Right content */}
                    <div
                      className={`flex-1 ${
                        !isEven ? 'text-left' : 'order-3'
                      }`}
                    >
                      {!isEven && (
                        <div className="glass-card rounded-2xl p-6 inline-block max-w-md">
                          <div className="flex items-center gap-3 mb-3">
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{ background: step.color }}
                            >
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="font-display font-semibold text-white text-lg">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm text-[#94A3B8]">
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mobile: all left-aligned */}
                  <div className="md:hidden flex items-start gap-6">
                    <div className="flex-shrink-0 relative z-10 mt-3">
                      <div
                        className="w-3.5 h-3.5 rounded-full"
                        style={{
                          background: step.color,
                          boxShadow: `0 0 12px ${step.color}60`,
                        }}
                      />
                    </div>
                    <div className="glass-card rounded-2xl p-5 md:p-6 flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: step.color }}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-display font-semibold text-white text-lg">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-[#94A3B8] text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
