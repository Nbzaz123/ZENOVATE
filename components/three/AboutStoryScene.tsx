'use client'

import { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { SingleSphere } from './HeroScene'

export default function AboutStoryScene() {
  const mainGroupRef = useRef<THREE.Group>(null!)
  const { pointer, viewport } = useThree()

  // Track reduced motion media query
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', listener)
    return () => mediaQuery.removeEventListener('change', listener)
  }, [])

  useFrame(() => {
    if (reducedMotion || !mainGroupRef.current) return

    // Apply mouse parallax to the entire group
    mainGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      mainGroupRef.current.rotation.x,
      pointer.y * 0.15,
      0.05
    )
    mainGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      mainGroupRef.current.rotation.y,
      pointer.x * 0.15,
      0.05
    )
  })

  // Dynamic scaling based on viewport width to prevent clipping
  // In the About page column, we want it slightly smaller to sit comfortably.
  const responsiveScale = Math.min(1.0, viewport.width / 4.8)

  return (
    <group ref={mainGroupRef}>
      {/* Environment lighting */}
      <Environment preset="city" />

      {/* Floating Single Sphere with Orbit Rings */}
      <group scale={[responsiveScale, responsiveScale, responsiveScale]}>
        <SingleSphere
          position={[0, 0.1, 0]}
          sphereScale={1.05} // Slightly larger for visual impact since it's a single sphere
          hasOuterRing={true}
          ring1Tilt={[Math.PI / 4, 0, Math.PI / 6]}
          ring2Tilt={[-Math.PI / 4, Math.PI / 5, 0]}
          sphereRotationSpeed={0.003}
          ring1RotationSpeed={0.005}
          ring2RotationSpeed={-0.003}
          floatSpeed={1.5}
          floatIntensity={0.1}
          floatPhase={0}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Ground Contact Shadows - Soft and fully faded */}
      <ContactShadows
        position={[0, -2.0, 0]}
        opacity={0.3}
        scale={8}
        blur={3.5}
        far={3.0}
      />
    </group>
  )
}
