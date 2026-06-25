'use client';

import {
  Tag,
  Headphones,
  Rocket,
  Award,
} from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { ADVANTAGES } from '@/lib/constants';

const ICON_MAP: Record<string, React.ElementType> = {
  tag: Tag,
  headphones: Headphones,
  rocket: Rocket,
  award: Award,
};

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="section-padding relative bg-[#0A0F24]"
      style={{
        background:
          'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(10,86,255,0.05) 0%, transparent 70%)',
      }}
    >
      <div className="section-container">
        <SectionHeading
          label="WHY CHOOSE US"
          title="The Zenovate Advantage"
        />

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mt-14">
          {ADVANTAGES.map((adv, i) => {
             const Icon = (ICON_MAP[adv.icon] || Tag) as any;
             return (
               <ScrollReveal key={adv.title} delay={i * 0.1}>
                 <div className="glow-card rounded-2xl p-5 md:p-8 h-full">
                  <div className="glow-inner" />
                  <div className="relative z-[2]">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{ background: adv.gradient }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-xl font-display font-semibold text-white mt-6">
                      {adv.title}
                    </h3>
                    <p className="text-body-md text-[#94A3B8] mt-3">
                      {adv.description}
                    </p>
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
