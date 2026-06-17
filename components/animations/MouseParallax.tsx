'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface MouseParallaxProps {
  children: ReactNode;
  intensity?: number;
  className?: string;
}

export default function MouseParallax({
  children,
  intensity = 0.02,
  className = '',
}: MouseParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const x = (e.clientX - centerX) * intensity;
      const y = (e.clientY - centerY) * intensity;
      ref.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [intensity]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: 'transform 0.3s ease-out' }}
    >
      {children}
    </div>
  );
}
