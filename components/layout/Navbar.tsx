'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';
import MagneticButton from '@/components/ui/MagneticButton';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? 'glass bg-[#050816]/75 backdrop-blur-xl border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-[1440px] mx-auto flex items-center justify-between py-4 px-6 md:px-10 lg:px-16">
        {/* Logo */}
        <Link href="/" className="relative z-10 shrink-0 flex items-center gap-2 md:gap-3">
          <Image
            src="/logo.png"
            alt="Zenovate Solutions Logo"
            width={36}
            height={36}
            className="w-9 h-9 object-contain"
            priority
          />
          <span className="font-display text-lg md:text-xl font-black tracking-[0.2em] select-none text-white">
            ZENO<span className="text-[#0A56FF]">VATE</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors relative group py-2"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0A56FF] to-[#A855F7] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <MagneticButton variant="primary" href="#contact">
            Get Started
          </MagneticButton>
        </div>

        {/* Mobile controls & CTA (Always visible on mobile next to menu toggle) */}
        <div className="flex md:hidden items-center gap-3 relative z-10">
          <ThemeToggle />
          <MagneticButton variant="primary" href="#contact" size="sm">
            Get Started
          </MagneticButton>
          <button
            className="p-1.5 text-white cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="fixed inset-0 top-0 z-[90] bg-[#050816]/90 backdrop-blur-3xl md:hidden flex flex-col justify-center px-8"
          >
            <div className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, type: 'spring', stiffness: 200 }}
                  className="w-full text-center"
                >
                  <Link
                    href={link.href}
                    className="text-2xl font-bold font-display text-[#94A3B8] hover:text-white transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + NAV_LINKS.length * 0.05 }}
                className="mt-6 flex flex-col items-center gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#94A3B8] font-medium">Theme:</span>
                  <ThemeToggle />
                </div>
                <MagneticButton
                  variant="primary"
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center"
                >
                  Get Started
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
