'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function GlobalCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    // Set initial offscreen position
    gsap.set(glow, { xPercent: -50, yPercent: -50, x: -500, y: -500 });

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Animate the glow position smoothly with a slight lag (weighty feel)
      gsap.to(glow, {
        x: mouseRef.current.x,
        y: mouseRef.current.y,
        duration: 1.2,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-[1] mix-blend-screen opacity-[0.28] blur-[150px] will-change-transform"
    >
      {/* Electric Blue Layer */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, #0A56FF 0%, rgba(10,86,255,0.5) 45%, transparent 70%)',
          animation: 'glow-fade-blue 10s ease infinite',
        }}
      />
      {/* Adobe Red Layer */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, #FF3B30 0%, rgba(255,59,48,0.5) 45%, transparent 70%)',
          animation: 'glow-fade-red 10s ease infinite',
        }}
      />
      {/* Purple Layer */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, #A855F7 0%, rgba(168,85,247,0.5) 45%, transparent 70%)',
          animation: 'glow-fade-purple 10s ease infinite',
        }}
      />
    </div>
  );
}
