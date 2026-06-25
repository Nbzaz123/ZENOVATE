'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  ADOBE_PRODUCTS,
  PRODUCT_CATEGORIES,
  type AdobeProduct,
} from '@/lib/constants';

export default function SoftwareShowcase() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered: AdobeProduct[] =
    activeCategory === 'all'
      ? ADOBE_PRODUCTS
      : ADOBE_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="software" className="section-padding relative bg-[#050816]">
      <div className="section-container">
        <SectionHeading
          label="SOFTWARE COLLECTION"
          title="Complete Adobe Creative Suite"
          subtitle="Access every professional creative tool in the Adobe ecosystem with flexible subscription plans."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mt-10 mb-14">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-[#0A56FF] to-[#A855F7] text-white shadow-lg shadow-[#0A56FF]/20'
                  : 'glass text-[#94A3B8] hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="h-full animate-stretch"
              >
                <ScrollReveal delay={i * 0.04} className="h-full">
                  <div
                    className="glow-card rounded-2xl p-5 md:p-6 cursor-pointer group h-full flex flex-col justify-between"
                    style={
                      {
                        '--hover-glow': product.color,
                      } as React.CSSProperties
                    }
                  >
                    <div className="glow-inner" />
                    <div className="relative z-[2] flex flex-col h-full justify-between">
                      <div>
                        {/* Adobe icon */}
                        <div
                          className="w-[72px] h-[72px] md:w-16 md:h-16 rounded-2xl flex items-center justify-center font-display font-black text-3xl md:text-2xl select-none mb-6 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: '#000000',
                            color: product.color,
                            border: `2px solid ${product.color}`,
                            boxShadow: `0 0 15px ${product.color}50`,
                          }}
                        >
                          {product.abbr}
                        </div>

                        <h3 className="font-display font-semibold text-white text-[22px] md:text-lg group-hover:text-white transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-[#94A3B8] text-sm mt-1.5 font-medium">
                          {product.tagline}
                        </p>
                        <p className="text-[#94A3B8]/80 text-base md:text-xs mt-3.5 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
