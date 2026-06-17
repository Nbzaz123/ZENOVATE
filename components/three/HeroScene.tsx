'use client'

import { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import {
  Sphere,
  Torus,
  Environment,
  ContactShadows,
} from '@react-three/drei'

/* ------------------------------------------------------------------ */
/*  Props for SingleSphere                                             */
/* ------------------------------------------------------------------ */
interface SingleSphereProps {
  position: [number, number, number]
  sphereScale: number
  hasOuterRing?: boolean
  ring1Tilt: [number, number, number]
  ring2Tilt?: [number, number, number]
  sphereRotationSpeed: number
  ring1RotationSpeed: number
  ring2RotationSpeed?: number
  floatSpeed: number
  floatIntensity: number
  floatPhase: number
  reducedMotion: boolean
}

/* ------------------------------------------------------------------ */
/*  Individual Sphere Component                                        */
/* ------------------------------------------------------------------ */
export function SingleSphere({
  position,
  sphereScale,
  hasOuterRing = false,
  ring1Tilt,
  ring2Tilt = [0, 0, 0],
  sphereRotationSpeed,
  ring1RotationSpeed,
  ring2RotationSpeed = 0,
  floatSpeed,
  floatIntensity,
  floatPhase,
  reducedMotion,
}: SingleSphereProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const sphereRef = useRef<THREE.Mesh>(null!)
  const ring1Ref = useRef<THREE.Mesh>(null!)
  const ring2Ref = useRef<THREE.Mesh>(null!)

  useFrame(({ clock }) => {
    if (reducedMotion) return

    const t = clock.getElapsedTime()

    // Float animation (applied to local group)
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * floatSpeed + floatPhase) * floatIntensity
    }

    // Sphere auto-rotation on Y axis
    if (sphereRef.current) {
      sphereRef.current.rotation.y += sphereRotationSpeed
    }

    // Ring 1 rotation on Z axis
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += ring1RotationSpeed
    }

    // Ring 2 rotation on Z axis (if present)
    if (hasOuterRing && ring2Ref.current) {
      ring2Ref.current.rotation.z += ring2RotationSpeed
    }
  })

  return (
    <group ref={groupRef} position={[position[0], position[1], position[2]]}>
      {/* Glossy Sphere */}
      <Sphere ref={sphereRef} args={[sphereScale, 64, 64]}>
        <meshPhysicalMaterial
          color="#1733E6"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.5}
        />
      </Sphere>

      {/* Orbit Ring 1 */}
      <Torus
        ref={ring1Ref}
        args={[sphereScale * 1.8, sphereScale * 0.03, 16, 100]}
        rotation={ring1Tilt}
      >
        <meshPhysicalMaterial
          color="#2E4BFF"
          metalness={0.9}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.2}
        />
      </Torus>

      {/* Orbit Ring 2 (Optional) */}
      {hasOuterRing && (
        <Torus
          ref={ring2Ref}
          args={[sphereScale * 2.4, sphereScale * 0.02, 16, 120]}
          rotation={ring2Tilt}
        >
          <meshPhysicalMaterial
            color="#0A1F8C"
            metalness={0.85}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.15}
            envMapIntensity={1.0}
          />
        </Torus>
      )}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Hero Scene Component                                          */
/* ------------------------------------------------------------------ */
export default function HeroScene() {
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
  // A width of ~5.2 units fits all orbit rings nicely with margin.
  const responsiveScale = Math.min(1.0, viewport.width / 5.2)

  return (
    <group ref={mainGroupRef}>
      {/* Environment lighting */}
      <Environment preset="city" />

      {/* Stacked Spheres Group */}
      <group scale={[responsiveScale, responsiveScale, responsiveScale]}>
        {/* TOP SPHERE (Smaller, single ring, tilted, floats with offset) */}
        <SingleSphere
          position={[0, 1.8, 0]}
          sphereScale={0.65}
          ring1Tilt={[Math.PI / 4, 0, Math.PI / 6]}
          sphereRotationSpeed={0.004}
          ring1RotationSpeed={0.006}
          floatSpeed={1.8}
          floatIntensity={0.08}
          floatPhase={0}
          reducedMotion={reducedMotion}
        />

        {/* MIDDLE SPHERE (Main, largest, dual rings, float phase offset) */}
        <SingleSphere
          position={[0, 0, 0]}
          sphereScale={0.9}
          hasOuterRing={true}
          ring1Tilt={[Math.PI / 3, 0, Math.PI / 6]}
          ring2Tilt={[-Math.PI / 4, Math.PI / 5, 0]}
          sphereRotationSpeed={0.002}
          ring1RotationSpeed={0.004}
          ring2RotationSpeed={-0.002}
          floatSpeed={1.5}
          floatIntensity={0.1}
          floatPhase={Math.PI / 3}
          reducedMotion={reducedMotion}
        />

        {/* BOTTOM SPHERE (Smaller, single ring, tilted differently, float phase offset) */}
        <SingleSphere
          position={[0, -1.8, 0]}
          sphereScale={0.65}
          ring1Tilt={[-Math.PI / 3, Math.PI / 4, Math.PI / 12]}
          sphereRotationSpeed={0.005}
          ring1RotationSpeed={-0.005}
          floatSpeed={1.6}
          floatIntensity={0.08}
          floatPhase={Math.PI * (2 / 3)}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Ground Contact Shadows */}
      <ContactShadows
        position={[0, -2.6, 0]}
        opacity={0.3}
        scale={10}
        blur={3.5}
        far={3.0}
      />
    </group>
  )
}
