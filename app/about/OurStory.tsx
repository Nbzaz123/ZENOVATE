'use client';

import dynamic from 'next/dynamic';
import ScrollReveal from '@/components/animations/ScrollReveal';

const ThreeCanvas = dynamic(() => import('@/components/three/ThreeCanvas'), {
  ssr: false,
});
const AboutStoryScene = dynamic(
  () => import('@/components/three/AboutStoryScene'),
  { ssr: false }
);

export default function OurStory() {
  return (
    <section className="py-24 bg-white">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Story Copy */}
          <div className="flex-1">
            <ScrollReveal>
              <h2 className="text-headline-lg text-navy mb-8">Our Story</h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-body-lg text-gray mb-6">
                Zenovate Solutions was born from a simple belief: that great
                brands deserve great craft. Founded by a team of designers,
                developers, and marketers who were tired of the gap between
                &ldquo;good enough&rdquo; and truly exceptional, we set out to
                build an agency that never settles.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-gray mb-6">
                What started as a tight-knit crew of creatives has grown into a
                full-stack digital agency, serving brands across industries —
                from scrappy startups to established enterprises. Every project
                we take on receives the same level of obsessive attention to
                detail.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-body-lg text-gray">
                Our vision is clear: to be the creative and technology partner
                that ambitious brands trust to take them to the next level. We
                combine world-class design with cutting-edge development and
                data-driven marketing to deliver outcomes, not just output.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Decorative 3D Canvas (Transparent, responsive) */}
          <div className="w-full lg:flex-1 h-[320px] sm:h-[400px] lg:h-[450px] relative flex justify-center">
            <ScrollReveal delay={0.2} className="w-full h-full">
              <ThreeCanvas className="w-full h-full">
                <AboutStoryScene />
              </ThreeCanvas>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
