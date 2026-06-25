'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/constants';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding relative overflow-hidden bg-[#050816]">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-[#0A56FF]/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[300px] h-[300px] rounded-full bg-[#A855F7]/3 blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10">
        <ScrollReveal>
          <SectionHeading
            label="SUPPORT"
            title="Frequently Asked Questions"
            subtitle="Got questions about our Adobe Creative Cloud subscriptions? We have answers. If you don't find what you are looking for, contact our support team."
            align="center"
            gradient={true}
          />
        </ScrollReveal>

        <div className="mt-16 max-w-3xl mx-auto flex flex-col gap-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={index} delay={index * 0.05}>
                <div
                  className="accordion-item bg-white/[0.02] border border-white/5"
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <button
                    className="accordion-trigger flex items-center justify-between text-left"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="pr-4 font-display font-semibold text-white/90 hover:text-white transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#94A3B8] transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#0A56FF]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="accordion-content"
                      >
                        <p className="text-[#94A3B8] text-sm md:text-base leading-relaxed pb-5 pr-4 border-t border-white/5 pt-4">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
