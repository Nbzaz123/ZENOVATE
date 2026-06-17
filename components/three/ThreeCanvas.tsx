'use client'

import { Suspense, type ReactNode } from 'react'
import dynamic from 'next/dynamic'

const Canvas = dynamic(
  () => import('@react-three/fiber').then((mod) => mod.Canvas),
  { ssr: false }
)

/* ------------------------------------------------------------------ */
/*  Loading fallback — pulsing blue circle                            */
/* ------------------------------------------------------------------ */
function CanvasLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex items-center justify-center">
        {/* outer glow ring */}
        <span className="absolute h-16 w-16 animate-ping rounded-full bg-primary/30" />
        {/* solid core */}
        <span className="relative h-10 w-10 rounded-full bg-primary animate-pulse" />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */
interface ThreeCanvasProps {
  children: ReactNode
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function ThreeCanvas({ children, className }: ThreeCanvasProps) {
  return (
    <div className={className}>
      <Suspense fallback={<CanvasLoader />}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 7.5], fov: 45 }}
          style={{ background: 'transparent' }}
        >
          {/* base lighting */}
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />

          {children}
        </Canvas>
      </Suspense>
    </div>
  )
}
