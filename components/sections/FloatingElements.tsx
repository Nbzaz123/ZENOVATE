'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, Zap, Gift, X } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';

export default function FloatingElements() {
  const [showSticky, setShowSticky] = useState(false);
  const [dismissedSticky, setDismissedSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissedSticky) return;
      // Show sticky CTA after scrolling down 600px
      if (window.scrollY > 600) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissedSticky]);

  const handleDismiss = () => {
    setShowSticky(false);
    setDismissedSticky(true);
  };

  useEffect(() => {
    if (showSticky) {
      document.body.style.paddingBottom = '80px';
    } else {
      document.body.style.paddingBottom = '0px';
    }
    return () => {
      document.body.style.paddingBottom = '0px';
    };
  }, [showSticky]);

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/message/ZENOVATE" 
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float flex items-center justify-center text-white transition-all duration-300"
        style={{
          bottom: showSticky ? '106px' : '2rem',
        }}
        aria-label="Chat with us on WhatsApp"
      >
        <MessageSquare className="w-7.5 h-7.5 fill-white text-[#25D366]" />
      </a>

      {/* Sticky Bottom CTA Bar */}
      <div className={`sticky-cta shadow-2xl ${showSticky ? 'visible' : ''}`}>
        <div className="section-container flex items-center justify-between gap-3 sm:gap-6 py-1 sm:py-2">
          {/* Discount Tag & Message */}
          <div className="flex items-center gap-2 sm:gap-3 shrink min-w-0">
            <div className="hidden sm:flex w-9 h-9 rounded-lg bg-[#FF9966]/10 border border-[#FF9966]/20 items-center justify-center text-[#FF9966] shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs sm:text-sm font-semibold tracking-tight leading-tight truncate">
                Adobe CC Promo Pricing Active
              </p>
              <p className="text-[#94A3B8] text-[10px] sm:text-xs font-medium truncate">
                Genuine activation, save up to 60%.
              </p>
            </div>
          </div>

          {/* CTA Button and Dismiss */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <MagneticButton variant="primary" href="#special-offer" size="sm" className="whitespace-nowrap">
              Claim Discount <Zap className="w-3 h-3 fill-white inline ml-0.5" />
            </MagneticButton>
            <button
              onClick={handleDismiss}
              className="p-1 text-[#64748B] hover:text-white transition-colors cursor-pointer"
              aria-label="Close promotion bar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
