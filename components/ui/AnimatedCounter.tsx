'use client';

import { useEffect, useRef } from 'react';
import {
  useInView,
  useMotionValue,
  useTransform,
  animate,
  motion,
} from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label?: string;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  label,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.25, 0.1, 0.25, 1],
    });
    return () => controls.stop();
  }, [isInView, value, duration, motionValue]);

  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => {
      if (ref.current) {
        const span = ref.current.querySelector('[data-counter]');
        if (span) span.textContent = String(latest);
      }
    });
    return () => unsubscribe();
  }, [rounded]);

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div
        className={
          className ||
          'text-4xl md:text-5xl font-bold text-white tracking-tight font-display'
        }
      >
        {prefix && <span>{prefix}</span>}
        <span data-counter>0</span>
        {suffix && (
          <span className="text-gradient-brand">{suffix}</span>
        )}
      </div>
      {label && (
        <p className="text-secondary text-sm mt-2">{label}</p>
      )}
    </motion.div>
  );
}
