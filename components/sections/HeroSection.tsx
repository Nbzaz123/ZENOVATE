'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import AuroraBackground from '@/components/animations/AuroraBackground';
import { Zap, Sparkles } from 'lucide-react';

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
  { abbr: 'Ac', name: 'Acrobat', color: '#FF0000', bg: '#2A0000', tooltip: 'PDF Solutions' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredIconIndex, setHoveredIconIndex] = useState<number | null>(null);

  // Sync state to refs so the requestAnimationFrame loop can access them without restarting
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
  
  // 3D Tilt state refs (damped physics)
  const targetTiltX = useRef(0);
  const targetTiltY = useRef(0);
  const currentTiltX = useRef(0);
  const currentTiltY = useRef(0);

  // Text reveal GSAP refs
  const labelRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Dynamic orbit radius calculation for mobile-first responsiveness
  const radiusRef = useRef(180);
  useEffect(() => {
    const updateRadius = () => {
      const width = window.innerWidth;
      if (width < 480) {
        radiusRef.current = 90;
      } else if (width < 768) {
        radiusRef.current = 110;
      } else if (width < 1025) {
        radiusRef.current = 135;
      } else {
        radiusRef.current = 180;
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // 1. Staggered text and 3D scene entrance (RUNS EXACTLY ONCE ON LOAD)
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(labelRef.current, { y: 30, opacity: 0, duration: 0.6 })
      .from(headingRef.current, { y: 60, opacity: 0, duration: 1 }, '-=0.3')
      .from(subRef.current, { y: 40, opacity: 0, duration: 0.8 }, '-=0.5')
      .from(ctaRef.current, { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
      .from(containerRef.current, { scale: 0.85, opacity: 0, duration: 1.2 }, '-=1');
  }, []);

  // 2. High performance 3D loop and Mouse Tilt handler (RUNS CONTINUOUSLY IN BACKGROUND)
  useEffect(() => {
    let frameId: number;

    const animateLoop = () => {
      // Damped 3D Tilt for container
      currentTiltX.current += (targetTiltX.current - currentTiltX.current) * 0.08;
      currentTiltY.current += (targetTiltY.current - currentTiltY.current) * 0.08;
      
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `rotateY(${currentTiltX.current}deg) rotateX(${currentTiltY.current}deg)`;
      }

      // Increment orbit angle continuously (stable planet-like rotation)
      orbitAngle.current += 0.0035;

      // Position and size orbiting icons in 3D perspective
      ORBIT_ICONS.forEach((icon, idx) => {
        const iconEl = iconRefs.current[idx];
        if (!iconEl) return;

        // Angle offset for each icon
        const angle = orbitAngle.current + (idx * Math.PI * 2) / ORBIT_ICONS.length;
        
        // 3D coordinate calculation
        const x = radiusRef.current * Math.cos(angle);
        const y = radiusRef.current * Math.sin(angle) * 0.45;
        const z = radiusRef.current * Math.sin(angle) * 0.9;

        // Perspective scaling and opacity based on depth Z
        const orbitScale = 0.85 + (z / radiusRef.current) * 0.15;
        const opacity = 0.3 + ((z + radiusRef.current) / (radiusRef.current * 2)) * 0.7;
        const blurAmount = z < 0 ? Math.min(2, Math.abs(z) / (radiusRef.current / 2)) : 0;

        // Scale up on hover, otherwise keep orbit scale
        const isHoveredIcon = hoveredIconIndexRef.current === idx;
        const finalScale = isHoveredIcon ? orbitScale * 1.25 : orbitScale;

        iconEl.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${finalScale})`;
        iconEl.style.opacity = `${opacity}`;
        iconEl.style.filter = blurAmount > 0 ? `blur(${blurAmount}px)` : 'none';
        
        // Dynamic Z-indexing (bring forward when in front of sphere, behind when back)
        iconEl.style.zIndex = z > 0 ? '30' : '5';
      });

      frameId = requestAnimationFrame(animateLoop);
    };

    frameId = requestAnimationFrame(animateLoop);

    // Section-wide Weighted Tilt mouse handler
    const handleHeroMouseMove = (e: MouseEvent) => {
      const hero = sectionRef.current;
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Subtle & weighty 3D perspective shift
      targetTiltX.current = (x / (rect.width / 2)) * 14;
      targetTiltY.current = -(y / (rect.height / 2)) * 14;
    };

    const handleHeroMouseLeave = () => {
      targetTiltX.current = 0;
      targetTiltY.current = 0;
    };

    const heroEl = sectionRef.current;
    if (heroEl) {
      heroEl.addEventListener('mousemove', handleHeroMouseMove);
      heroEl.addEventListener('mouseleave', handleHeroMouseLeave);
    }

    return () => {
      cancelAnimationFrame(frameId);
      if (heroEl) {
        heroEl.removeEventListener('mousemove', handleHeroMouseMove);
        heroEl.removeEventListener('mouseleave', handleHeroMouseLeave);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex items-center overflow-hidden bg-[#050816] pt-28 pb-20 lg:min-h-screen lg:pt-24 lg:pb-0"
    >
      <AuroraBackground />

      {/* Soft Nebula Background Glows */}
      <div className="absolute top-[10%] right-[10%] w-[450px] h-[450px] bg-radial from-[#0A56FF]/5 via-[#A855F7]/3 to-transparent rounded-full blur-[90px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[5%] w-[550px] h-[550px] bg-radial from-[#FF3B30]/3 via-[#FF9A00]/2 to-transparent rounded-full blur-[110px] pointer-events-none z-0" />

      {/* Decorative Light Streaks */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[-10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-[#0A56FF]/15 to-transparent rotate-12 blur-[1px]" />
        <div className="absolute bottom-[30%] left-[-10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/15 to-transparent -rotate-12 blur-[1px]" />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-8">
          
          {/* Left: Text Content (55%) */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center text-center lg:text-left px-4 sm:px-6 lg:px-0 max-w-2xl lg:max-w-none mx-auto lg:mx-0">
            <span
              ref={labelRef}
              className="text-label-caps text-[#0A56FF] tracking-[0.25em] inline-block mb-8 lg:mb-6 font-semibold"
            >
              ZENOVATE SOLUTIONS
            </span>

            <h1 ref={headingRef} className="text-display-hero text-white mb-8 lg:mb-6">
              Unlock the Full Power of
              <span className="text-gradient-aurora block mt-3 lg:mt-2 leading-none py-1">
                Adobe Creative Cloud
              </span>
            </h1>

            <p
              ref={subRef}
              className="text-body-lg text-[#94A3B8] max-w-xl mx-auto lg:mx-0 mb-12 lg:mb-10 leading-relaxed font-normal"
            >
              Access verified Adobe Creative Cloud subscriptions with instant setup, 24/7 technology support, and seamless license updates tailored for creators.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-5 items-stretch sm:items-center justify-center lg:justify-start w-full max-w-md mx-auto lg:mx-0">
              <a
                href="#contact"
                className="btn-magnetic btn-magnetic-primary px-8 py-4 text-center justify-center font-extrabold tracking-wide w-full sm:w-auto"
              >
                Get Adobe CC Now <Zap className="w-4 h-4 fill-white shrink-0 ml-1" />
              </a>
              <a
                href="#software"
                className="btn-magnetic btn-magnetic-secondary px-8 py-4 hover:border-white/40 w-full sm:w-auto text-center justify-center"
              >
                View Software Collection
              </a>
            </div>
          </div>

          {/* Right: Interactive 3D Scene (45%) */}
          <div className="w-full lg:w-[45%] flex justify-center items-center relative overflow-visible mt-6 mb-0 lg:my-0">
            <div
              ref={containerRef}
              className="hero-universe relative flex items-center justify-center cursor-pointer select-none origin-center shrink-0"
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
                
                {/* 1. Horizontal connecting ring (linking the 3 spheres) */}
                <div
                  className="absolute rounded-full border-[3px] border-[#0A56FF] pointer-events-none transition-opacity duration-500"
                  style={{
                    width: 'var(--ring-connect-w)',
                    height: 'var(--ring-connect-h)',
                    transform: 'rotateX(75deg) rotateY(0deg)',
                    boxShadow: '0 0 15px rgba(10,86,255,0.6), inset 0 0 15px rgba(10,86,255,0.4)',
                    opacity: isHovered ? 0.95 : 0.4,
                  }}
                />

                {/* 2. Main vertical center ring */}
                <div
                  className="absolute rounded-full border-[3px] border-[#0A56FF] pointer-events-none transition-opacity duration-500 animate-spin-ring-1"
                  style={{
                    width: 'var(--ring-center-size)',
                    height: 'var(--ring-center-size)',
                    boxShadow: '0 0 20px rgba(10,86,255,0.6), inset 0 0 20px rgba(10,86,255,0.4)',
                    opacity: isHovered ? 0.95 : 0.3,
                  }}
                />

                {/* 3. Left vertical ring (translated left, rotating child) */}
                <div
                  className="absolute pointer-events-none transition-opacity duration-500"
                  style={{
                    transform: 'translate3d(calc(-1 * var(--sphere-offset)), 0px, 10px)',
                    transformStyle: 'preserve-3d',
                    opacity: isHovered ? 0.85 : 0.25,
                  }}
                >
                  <div
                    className="rounded-full border-[3px] border-[#0A56FF] animate-spin-child-left"
                    style={{
                      width: 'var(--ring-side-size)',
                      height: 'var(--ring-side-size)',
                      boxShadow: '0 0 15px rgba(10,86,255,0.5), inset 0 0 15px rgba(10,86,255,0.3)',
                    }}
                  />
                </div>

                {/* 4. Right vertical ring (translated right, rotating child) */}
                <div
                  className="absolute pointer-events-none transition-opacity duration-500"
                  style={{
                    transform: 'translate3d(var(--sphere-offset), 0px, 10px)',
                    transformStyle: 'preserve-3d',
                    opacity: isHovered ? 0.85 : 0.25,
                  }}
                >
                  <div
                    className="rounded-full border-[3px] border-[#0A56FF] animate-spin-child-right"
                    style={{
                      width: 'var(--ring-side-size)',
                      height: 'var(--ring-side-size)',
                      boxShadow: '0 0 15px rgba(10,86,255,0.5), inset 0 0 15px rgba(10,86,255,0.3)',
                    }}
                  />
                </div>

                {/* 5. Left Bobbing Specular Sphere */}
                <div
                  className="absolute rounded-full z-10 flex items-center justify-center animate-float-slow"
                  style={{
                    width: 'var(--sphere-side-size)',
                    height: 'var(--sphere-side-size)',
                    transform: 'translate3d(calc(-1 * var(--sphere-offset)), 0px, 20px)',
                    background: 'radial-gradient(circle at 35% 35%, #8ba3ff 0%, #0A56FF 25%, #001f80 60%, #000c33 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    boxShadow: 'inset -6px -6px 15px rgba(0,0,0,0.85), inset 8px 8px 16px rgba(255,255,255,0.45), 0 15px 35px rgba(10,86,255,0.25), 0 0 20px rgba(10,86,255,0.2)',
                  }}
                >
                  {/* Glare specs */}
                  <div className="absolute top-[8%] left-[10%] w-[55%] h-[25%] bg-gradient-to-b from-white/35 to-transparent rounded-[50%_50%_15%_15%] blur-[0.5px] rotate-[-15deg] pointer-events-none" />
                  <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[15%] bg-gradient-to-t from-white/15 to-transparent rounded-[10%_10%_50%_50%] blur-[1px] rotate-[-15deg] pointer-events-none" />
                </div>

                {/* 6. Central Large Specular Sphere */}
                <div
                  className="relative rounded-full z-10 transition-all duration-500 flex items-center justify-center"
                  style={{
                    width: 'var(--sphere-center-size)',
                    height: 'var(--sphere-center-size)',
                    background: 'radial-gradient(circle at 35% 35%, #8ba3ff 0%, #0A56FF 25%, #001f80 60%, #000c33 100%)',
                    border: '1.5px solid rgba(255, 255, 255, 0.45)',
                    boxShadow: 'inset -12px -12px 25px rgba(0,0,0,0.9), inset 16px 16px 30px rgba(255,255,255,0.5), 0 20px 45px rgba(10,86,255,0.35), 0 0 35px rgba(10,86,255,0.25)',
                    transform: 'translate3d(0, 0, 0)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Specular reflection skyline arcs */}
                  <div className="absolute top-[8%] left-[10%] w-[55%] h-[25%] bg-gradient-to-b from-white/45 to-transparent rounded-[50%_50%_15%_15%] blur-[0.5px] rotate-[-15deg] pointer-events-none" />
                  <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[15%] bg-gradient-to-t from-white/15 to-transparent rounded-[10%_10%_50%_50%] blur-[1.5px] rotate-[-15deg] pointer-events-none" />

                  {/* Inner ambient glowing light */}
                  <div
                    className="absolute w-24 h-24 rounded-full blur-2xl opacity-60 transition-colors duration-1000"
                    style={{
                      background: isHovered 
                        ? 'radial-gradient(circle, rgba(168,85,247,0.45) 0%, transparent 70%)' 
                        : 'radial-gradient(circle, rgba(10,86,255,0.45) 0%, transparent 70%)',
                    }}
                  />

                  {/* Hint indicator when not hovered */}
                  {!isHovered && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                      <Sparkles className="w-6 h-6 text-white animate-pulse mb-1" />
                      <span className="text-[10px] text-white/80 font-bold tracking-widest uppercase animate-pulse">
                        Hover Universe
                      </span>
                    </div>
                  )}
                </div>

                {/* 7. Right Bobbing Specular Sphere */}
                <div
                  className="absolute rounded-full z-10 flex items-center justify-center animate-float-delayed"
                  style={{
                    width: 'var(--sphere-side-size)',
                    height: 'var(--sphere-side-size)',
                    transform: 'translate3d(var(--sphere-offset), 0px, 20px)',
                    background: 'radial-gradient(circle at 35% 35%, #8ba3ff 0%, #0A56FF 25%, #001f80 60%, #000c33 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    boxShadow: 'inset -6px -6px 15px rgba(0,0,0,0.85), inset 8px 8px 16px rgba(255,255,255,0.45), 0 15px 35px rgba(10,86,255,0.25), 0 0 20px rgba(10,86,255,0.2)',
                  }}
                >
                  {/* Glare specs */}
                  <div className="absolute top-[8%] left-[10%] w-[55%] h-[25%] bg-gradient-to-b from-white/35 to-transparent rounded-[50%_50%_15%_15%] blur-[0.5px] rotate-[-15deg] pointer-events-none" />
                  <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[15%] bg-gradient-to-t from-white/15 to-transparent rounded-[10%_10%_50%_50%] blur-[1px] rotate-[-15deg] pointer-events-none" />
                </div>

                {/* 8. Orbiting Adobe Product Icons */}
                {ORBIT_ICONS.map((icon, idx) => {
                  const isHoveredIcon = hoveredIconIndex === idx;
                  return (
                    <div
                      key={icon.abbr}
                      ref={(el) => {
                        iconRefs.current[idx] = el;
                      }}
                      className="absolute w-14 h-14 rounded-xl flex items-center justify-center font-sans font-bold text-xl select-none cursor-pointer group transition-all duration-300 will-change-transform"
                      style={{
                        backgroundColor: icon.bg,
                        color: icon.color,
                        border: isHoveredIcon ? `2.5px solid ${icon.color}` : `2px solid ${icon.color}`,
                        boxShadow: isHoveredIcon 
                          ? `0 0 25px ${icon.color}, inset 0 0 10px ${icon.color}40`
                          : `0 0 12px ${icon.color}40`,
                      }}
                      onMouseEnter={() => setHoveredIconIndex(idx)}
                      onMouseLeave={() => setHoveredIconIndex(null)}
                    >
                      {icon.abbr}

                      {/* Tooltip */}
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs text-white border border-white/10 opacity-0 scale-95 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 whitespace-nowrap z-[100] shadow-xl">
                        <span className="font-bold text-white mr-1">{icon.name}</span>
                        <span className="text-white/60">&bull; {icon.tooltip}</span>
                      </div>

                      {/* Tactile Particle Burst Dots (rendered inside wrapper) */}
                      {isHoveredIcon && (
                        <div className="absolute inset-0 pointer-events-none z-[-1]">
                          {[...Array(6)].map((_, pIdx) => (
                            <div
                              key={pIdx}
                              className="absolute w-1.5 h-1.5 rounded-full"
                              style={{
                                top: '50%',
                                left: '50%',
                                background: icon.color,
                                filter: `drop-shadow(0 0 3px ${icon.color})`,
                                animation: `particle-burst-${pIdx} 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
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

        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050816] to-transparent pointer-events-none z-10" />
    </section>
  );
}
