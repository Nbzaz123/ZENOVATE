'use client';

import { stats } from '@/lib/constants';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function StatsStrip() {
  return (
    <section className="py-12 bg-navy text-white">
      <div className="section-container">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="text-display-hero-mobile text-white font-bold"
                />
                <p className="text-label-caps text-gray mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
