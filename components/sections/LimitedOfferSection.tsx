'use client';

import { useState, useEffect } from 'react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { Sparkles, Zap } from 'lucide-react';

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export default function LimitedOfferSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Set target date to 2 days, 4 hours, and 15 minutes from the first visit, or retrieve from localStorage
    const STORAGE_KEY = 'zenovate_promo_deadline';
    let targetTime = localStorage.getItem(STORAGE_KEY);

    if (!targetTime) {
      const now = new Date();
      // Add 2 days, 4 hours, 15 minutes
      const futureDate = new Date(now.getTime() + (2 * 24 * 60 * 60 * 1000) + (4 * 60 * 60 * 1000) + (15 * 60 * 1000));
      targetTime = futureDate.toISOString();
      localStorage.setItem(STORAGE_KEY, targetTime);
    }

    const deadline = new Date(targetTime).getTime();

    const calculateTime = () => {
      const difference = deadline - new Date().getTime();

      if (difference <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const m = Math.floor((difference / 1000 / 60) % 60);
      const s = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: d.toString().padStart(2, '0'),
        hours: h.toString().padStart(2, '0'),
        minutes: m.toString().padStart(2, '0'),
        seconds: s.toString().padStart(2, '0'),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="special-offer" className="section-padding relative overflow-hidden bg-[#050816]">
      {/* Background aurora effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-gradient-to-r from-[#0A56FF]/10 to-[#A855F7]/10 blur-[130px] pointer-events-none" />

      <div className="section-container relative z-10">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto rounded-3xl p-5 md:p-16 border border-white/10 relative overflow-hidden bg-[#0A0F24]/60 backdrop-blur-2xl shadow-2xl">
            {/* Ambient border glow */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0A56FF] to-transparent" />

            {/* Badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider text-[#FF9966] uppercase">
                <Sparkles className="w-3.5 h-3.5" /> Limited Time Promotion
              </span>
            </div>

            {/* Content */}
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-white mb-6 leading-tight">
                Start Creating <br className="sm:hidden" />
                <span className="bg-gradient-to-r from-[#0A56FF] via-[#A855F7] to-[#FF9966] bg-clip-text text-transparent">
                  Without Limits
                </span>
              </h2>
              <p className="text-[#94A3B8] text-base md:text-lg leading-relaxed">
                Unlock full access to the complete Adobe Creative Cloud suite. Authentic activation, 24/7 technical setup assistance, and updates included. Save up to 60% today.
              </p>
            </div>

            {/* Countdown timer */}
            {isMounted && (
              <div className="flex justify-center items-center gap-3 sm:gap-6 mb-12">
                <div className="countdown-unit">
                  <span className="countdown-value">{timeLeft.days}</span>
                  <span className="countdown-label">Days</span>
                </div>
                <span className="countdown-separator">:</span>
                <div className="countdown-unit">
                  <span className="countdown-value">{timeLeft.hours}</span>
                  <span className="countdown-label">Hours</span>
                </div>
                <span className="countdown-separator">:</span>
                <div className="countdown-unit">
                  <span className="countdown-value">{timeLeft.minutes}</span>
                  <span className="countdown-label">Mins</span>
                </div>
                <span className="countdown-separator">:</span>
                <div className="countdown-unit">
                  <span className="countdown-value">{timeLeft.seconds}</span>
                  <span className="countdown-label">Secs</span>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton variant="primary" href="#contact" className="w-full sm:w-auto text-center justify-center">
                Claim Offer Now <Zap className="w-4 h-4 fill-white" />
              </MagneticButton>
              <a
                href="https://wa.me/message/ZENOVATE" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#94A3B8] hover:text-white text-sm font-medium transition-colors border-b border-[#94A3B8]/30 hover:border-white pb-0.5"
              >
                Or consult our enterprise specialists
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
