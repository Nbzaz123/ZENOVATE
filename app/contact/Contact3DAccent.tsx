'use client';

import dynamic from 'next/dynamic';

const ThreeCanvas = dynamic(() => import('@/components/three/ThreeCanvas'), {
  ssr: false,
});
const FloatingShape = dynamic(
  () => import('@/components/three/FloatingShape'),
  { ssr: false }
);

export default function Contact3DAccent() {
  return (
    <div className="hidden lg:block h-64 rounded-2xl overflow-hidden relative">
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(46,75,255,0.06), rgba(5,10,36,0.03))',
        }}
      />
      <ThreeCanvas>
        <FloatingShape />
      </ThreeCanvas>
    </div>
  );
}
