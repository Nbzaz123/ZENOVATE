'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Brush,
  PenTool,
  Video,
  FileText,
  Cloud,
  Building,
  Sparkles,
} from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import MagneticButton from '@/components/ui/MagneticButton';
import { ABOUT_FEATURES } from '@/lib/constants';

const ICON_MAP: Record<string, React.ElementType> = {
  brush: Brush,
  'pen-tool': PenTool,
  video: Video,
  'file-text': FileText,
  cloud: Cloud,
  building: Building,
};

interface OrbitIcon {
  abbr: string;
  name: string;
  color: string;
  bg: string;
  tooltip: string;
}

const ORBIT_ICONS: OrbitIcon[] = [
  { abbr: 'Ps', name: 'Photoshop', color: '#00F0FF', bg: '#011E30', tooltip: 'Image Design' },
  { abbr: 'Ai', name: 'Illustrator', color: '#FF9A00', bg: '#261300', tooltip: 'Vector Graphics' },
  { abbr: 'Pr', name: 'Premiere Pro', color: '#A855F7', bg: '#16002C', tooltip: 'Video Editing' },
  { abbr: 'Ae', name: 'After Effects', color: '#9999FF', bg: '#11002C', tooltip: 'Motion Graphics' },
  { abbr: 'Id', name: 'InDesign', color: '#FF3366', bg: '#2C0016', tooltip: 'Layout & Publishing' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredIconIndex, setHoveredIconIndex] = useState<number | null>(null);

  // Sync state to refs so the animation loop runs independently without restarting
  const isHoveredRef = useRef(false);
  const hoveredIconIndexRef = useRef<number | null>(null);

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    hoveredIconIndexRef.current = hoveredIconIndex;
  }, [hoveredIconIndex]);

  // Orbit angle ref
  const orbitAngle = useRef(0);
  
  // Dynamic orbit radius calculation for mobile-first responsiveness
  const radiusRef = useRef(140);
  useEffect(() => {
    const updateRadius = () => {
      const width = window.innerWidth;
      if (width < 480) {
        radiusRef.current = 70;
      } else if (width < 768) {
        radiusRef.current = 95;
      } else if (width < 1025) {
        radiusRef.current = 110;
      } else {
        radiusRef.current = 140;
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);
  
  // 3D Tilt state refs (damped physics)
  const targetTiltX = useRef(0);
  const targetTiltY = useRef(0);
  const currentTiltX = useRef(0);
  const currentTiltY = useRef(0);

  // High performance 3D loop and Mouse Tilt handler
  useEffect(() => {
    let frameId: number;

    const animateLoop = () => {
      // Damped 3D Tilt
      currentTiltX.current += (targetTiltX.current - currentTiltX.current) * 0.08;
      currentTiltY.current += (targetTiltY.current - currentTiltY.current) * 0.08;
      
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `rotateY(${currentTiltX.current}deg) rotateX(${currentTiltY.current}deg)`;
      }

      // Continuous orbit rotation
      orbitAngle.current += 0.0035;

      // Position and size orbiting icons in 3D perspective
      ORBIT_ICONS.forEach((icon, idx) => {
        const iconEl = iconRefs.current[idx];
        if (!iconEl) return;

        // Angle offset
        const angle = orbitAngle.current + (idx * Math.PI * 2) / ORBIT_ICONS.length;
        
        // 3D coordinate calculation
        const x = radiusRef.current * Math.cos(angle);
        const y = radiusRef.current * Math.sin(angle) * 0.45;
        const z = radiusRef.current * Math.sin(angle) * 0.9;

        // Perspective scaling and opacity
        const orbitScale = 0.85 + (z / radiusRef.current) * 0.15;
        const opacity = 0.3 + ((z + radiusRef.current) / (radiusRef.current * 2)) * 0.7;
        const blurAmount = z < 0 ? Math.min(2, Math.abs(z) / (radiusRef.current / 2)) : 0;

        // Scale up on hover
        const isHoveredIcon = hoveredIconIndexRef.current === idx;
        const finalScale = isHoveredIcon ? orbitScale * 1.25 : orbitScale;

        iconEl.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${finalScale})`;
        iconEl.style.opacity = `${opacity}`;
        iconEl.style.filter = blurAmount > 0 ? `blur(${blurAmount}px)` : 'none';
        
        iconEl.style.zIndex = z > 0 ? '30' : '5';
      });

      frameId = requestAnimationFrame(animateLoop);
    };

    frameId = requestAnimationFrame(animateLoop);

    // Mouse tilt tracking
    const handleMouseMove = (e: MouseEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      targetTiltX.current = (x / (rect.width / 2)) * 12;
      targetTiltY.current = -(y / (rect.height / 2)) * 12;
    };

    const handleMouseLeave = () => {
      targetTiltX.current = 0;
      targetTiltY.current = 0;
    };

    const sectionEl = sectionRef.current;
    if (sectionEl) {
      sectionEl.addEventListener('mousemove', handleMouseMove);
      sectionEl.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      cancelAnimationFrame(frameId);
      if (sectionEl) {
        sectionEl.removeEventListener('mousemove', handleMouseMove);
        sectionEl.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding relative overflow-hidden bg-bg-primary"
    >
      {/* Background radial glows */}
      <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] bg-radial from-[#0A56FF]/3 via-[#A855F7]/2 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Interactive 3D Sphere (visual replacement for the box) */}
          <ScrollReveal direction="left">
            <div className="w-full flex justify-center items-center relative overflow-visible mt-0 mb-6 lg:my-0">
              <div
                ref={containerRef}
                className="about-universe relative flex items-center justify-center cursor-pointer select-none origin-center shrink-0"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{ perspective: '1000px' }}
              >
                {/* Tilted 3D Space Wrapper */}
                <div
                  ref={wrapperRef}
                  className="relative w-full h-full flex items-center justify-center transition-all duration-300 ease-out"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  
                  {/* 1. Orbit Ring 1 (tilted horizontal) */}
                  <div
                    className="absolute rounded-full border-[2.5px] border-[#0A56FF] pointer-events-none transition-opacity duration-500"
                    style={{
                      width: 'var(--ring-connect-w)',
                      height: 'var(--ring-connect-h)',
                      transform: 'rotateX(75deg) rotateY(0deg)',
                      boxShadow: '0 0 12px rgba(10,86,255,0.5), inset 0 0 12px rgba(10,86,255,0.3)',
                      opacity: isHovered ? 0.9 : 0.35,
                    }}
                  />

                  {/* 2. Orbit Ring 2 (tilted vertical center) */}
                  <div
                    className="absolute rounded-full border-[2.5px] border-[#0A56FF] pointer-events-none transition-opacity duration-500 animate-spin-ring-1"
                    style={{
                      width: 'var(--ring-center-size)',
                      height: 'var(--ring-center-size)',
                      boxShadow: '0 0 15px rgba(10,86,255,0.5), inset 0 0 15px rgba(10,86,255,0.3)',
                      opacity: isHovered ? 0.9 : 0.25,
                    }}
                  />

                  {/* 3. Central Large Specular Sphere */}
                  <div
                    className="relative rounded-full z-10 transition-all duration-500 flex items-center justify-center"
                    style={{
                      width: 'var(--sphere-center-size)',
                      height: 'var(--sphere-center-size)',
                      background: 'radial-gradient(circle at 35% 35%, #8ba3ff 0%, #0A56FF 25%, #001f80 60%, #000c33 100%)',
                      border: '1.5px solid rgba(255, 255, 255, 0.45)',
                      boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.9), inset 14px 14px 25px rgba(255,255,255,0.5), 0 15px 35px rgba(10,86,255,0.3), 0 0 25px rgba(10,86,255,0.2)',
                      transform: 'translate3d(0, 0, 0)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* spec reflections */}
                    <div className="absolute top-[8%] left-[10%] w-[55%] h-[25%] bg-gradient-to-b from-white/40 to-transparent rounded-[50%_50%_15%_15%] blur-[0.5px] rotate-[-15deg] pointer-events-none" />
                    <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[15%] bg-gradient-to-t from-white/15 to-transparent rounded-[10%_10%_50%_50%] blur-[1.5px] rotate-[-15deg] pointer-events-none" />

                    {/* inner core glow */}
                    <div
                      className="absolute w-20 h-20 rounded-full blur-2xl opacity-60 transition-colors duration-1000"
                      style={{
                        background: isHovered 
                          ? 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)' 
                          : 'radial-gradient(circle, rgba(10,86,255,0.4) 0%, transparent 70%)',
                      }}
                    />

                    {/* indicator */}
                    {!isHovered && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                        <Sparkles className="w-5 h-5 text-white animate-pulse mb-1" />
                        <span className="text-[9px] text-white/80 font-bold tracking-widest uppercase animate-pulse">
                          Explore CC
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 4. Orbiting Adobe Product Icons */}
                  {ORBIT_ICONS.map((icon, idx) => {
                    const isHoveredIcon = hoveredIconIndex === idx;
                    return (
                      <div
                        key={icon.abbr}
                        ref={(el) => {
                          iconRefs.current[idx] = el;
                        }}
                        className="absolute w-12 h-12 rounded-xl flex items-center justify-center font-sans font-bold text-lg select-none cursor-pointer group transition-all duration-300 will-change-transform"
                        style={{
                          backgroundColor: icon.bg,
                          color: icon.color,
                          border: isHoveredIcon ? `2px solid ${icon.color}` : `1.5px solid ${icon.color}aa`,
                          boxShadow: isHoveredIcon 
                            ? `0 0 20px ${icon.color}, inset 0 0 8px ${icon.color}40`
                            : `0 0 10px ${icon.color}20`,
                        }}
                        onMouseEnter={() => setHoveredIconIndex(idx)}
                        onMouseLeave={() => setHoveredIconIndex(null)}
                      >
                        {icon.abbr}

                        {/* Tooltip */}
                        <div className="absolute -top-11 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-md px-2.5 py-1.2 rounded-lg text-[10px] text-white border border-white/10 opacity-0 scale-95 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 whitespace-nowrap z-[100] shadow-xl">
                          <span className="font-bold text-white mr-1">{icon.name}</span>
                        </div>

                        {/* Particle Burst */}
                        {isHoveredIcon && (
                          <div className="absolute inset-0 pointer-events-none z-[-1]">
                            {[...Array(6)].map((_, pIdx) => (
                              <div
                                key={pIdx}
                                className="absolute w-1 h-1 rounded-full"
                                style={{
                                  top: '50%',
                                  left: '50%',
                                  background: icon.color,
                                  filter: `drop-shadow(0 0 2px ${icon.color})`,
                                  animation: `particle-burst-${pIdx} 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Content */}
          <div>
            <SectionHeading
              label="ABOUT US"
              title="Creative Solutions Built for Modern Creators"
              align="center"
              className="lg:text-left lg:items-start"
            />

            <ScrollReveal delay={0.1}>
              <p className="text-body-lg text-text-secondary mt-6 mb-10 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
                Zenovate Solutions provides seamless access to the complete Adobe
                Creative Cloud ecosystem. We connect creative professionals,
                designers, editors, marketers, and businesses with the
                industry-standard tools they need to bring their vision to life —
                with affordable pricing, instant activation, and dedicated
                support.
              </p>
            </ScrollReveal>

            <div className="space-y-8 max-w-md mx-auto lg:mx-0">
              {ABOUT_FEATURES.map((feature, i) => {
                const Icon = (ICON_MAP[feature.icon] || Brush) as any;
                return (
                  <ScrollReveal key={feature.title} delay={0.15 + i * 0.08}>
                    <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center sm:text-left">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background:
                            'linear-gradient(135deg, #0A56FF, #A855F7)',
                        }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-text-primary text-base">
                          {feature.title}
                        </h4>
                        <p className="text-text-secondary text-sm mt-1">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Mobile-only CTA & Desktop alignment */}
            <div className="mt-12 flex justify-center lg:justify-start">
              <MagneticButton href="#contact" variant="primary" className="w-full sm:w-auto text-center justify-center">
                Get Started
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
