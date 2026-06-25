'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/constants';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.4 },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
    scale: 0.95,
    transition: {
      x: { duration: 0.3 },
      opacity: { duration: 0.2 },
    },
  }),
};

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    },
    [currentIndex]
  );

  // Auto-advance every 6 seconds
  useEffect(() => {
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [goToNext]);

  const dragEndHandler = (event: any, info: any) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      goToNext();
    } else if (info.offset.x > swipeThreshold) {
      goToPrev();
    }
  };

  const item = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#A855F7]/5 blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <ScrollReveal>
          <SectionHeading
            label="REVIEWS"
            title="Trusted by 5,000+ Creators"
            subtitle="Read how design agencies, video production houses, and freelance creators scale their work with Zenovate."
            align="center"
            gradient={true}
          />
        </ScrollReveal>

        <div className="mt-16 max-w-4xl mx-auto relative px-4 md:px-12">
          {/* Main Card Area with AnimatePresence */}
          <div className="relative min-h-[360px] sm:min-h-[280px] md:min-h-[260px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={dragEndHandler}
                className="w-full glass-card rounded-2xl p-6 md:p-12 border border-white/5 relative bg-white/[0.02] cursor-grab active:cursor-grabbing touch-pan-y"
              >
                {/* Quote Icon Background */}
                <Quote className="absolute right-8 top-8 w-24 h-24 text-white/[0.01] pointer-events-none" />

                <div className="flex flex-col gap-6">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FF9966] text-[#FF9966]" />
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="text-lg md:text-xl text-[#CBD5E1] font-medium leading-relaxed italic">
                    &ldquo;{item.content}&rdquo;
                  </blockquote>

                  {/* Profile info */}
                  <div className="flex items-center gap-4 mt-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0A56FF] to-[#A855F7] flex items-center justify-center font-bold text-white shadow-md">
                      {item.avatar}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-base">
                        {item.name}
                      </p>
                      <p className="text-[#94A3B8] text-sm md:text-xs mt-0.5">
                        {item.role} &bull; <span className="text-white/60">{item.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-10">
            {/* Dots indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToIndex(index)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentIndex
                      ? 'w-8 h-2 bg-gradient-to-r from-[#0A56FF] to-[#A855F7]'
                      : 'w-2 h-2 bg-white/10 hover:bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-4">
              <button
                onClick={goToPrev}
                className="w-11 h-11 rounded-xl glass bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-white/20 transition-all duration-300 cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNext}
                className="w-11 h-11 rounded-xl glass bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-white/20 transition-all duration-300 cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
