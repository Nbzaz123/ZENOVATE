'use client';

import {
  ShieldCheck,
  Lock,
  Users,
  Headphones,
  Zap,
} from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { TRUST_INDICATORS, STATS } from '@/lib/constants';

const ICON_MAP: Record<string, React.ElementType> = {
  'shield-check': ShieldCheck,
  lock: Lock,
  users: Users,
  headphones: Headphones,
  zap: Zap,
};

export default function TrustBar() {
  return (
    <section className="py-12 border-y border-white/5 bg-[#0A0F24]/50">
      <div className="section-container">
        {/* Trust indicators */}
        <ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap md:justify-center gap-4">
            {TRUST_INDICATORS.map((item) => {
              const Icon = (ICON_MAP[item.icon] || ShieldCheck) as any;
              return (
                <div
                  key={item.label}
                  className="trust-item justify-center text-center rounded-xl sm:rounded-full py-3.5 sm:py-3 px-6"
                >
                  <Icon className="w-4.5 h-4.5 text-[#0A56FF] shrink-0" />
                  <span className="text-sm text-[#94A3B8] font-medium tracking-wide">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Stats counters */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12 text-center max-w-xs sm:max-w-none mx-auto">
            {STATS.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
