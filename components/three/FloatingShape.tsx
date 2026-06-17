'use client'

import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Sphere, Torus, Float } from '@react-three/drei'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
type ShapeKind = 'sphere' | 'torus' | 'octahedron'

interface FloatingShapeProps {
  shape?: ShapeKind
  color?: string
  size?: number
  position?: [number, number, number]
  speed?: number
}

/* ------------------------------------------------------------------ */
/*  Shared material props                                              */
/* ------------------------------------------------------------------ */
function makeMaterialProps(color: string) {
  return {
    color,
    metalness: 0.8,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1,
  } as const
}

/* ------------------------------------------------------------------ */
/*  Geometry renderers                                                 */
/* ------------------------------------------------------------------ */
function ShapeGeometry({
  shape,
  size,
  color,
  meshRef,
}: {
  shape: ShapeKind
  size: number
  color: string
  meshRef: React.RefObject<THREE.Mesh | null>
}) {
  const mat = makeMaterialProps(color)

  switch (shape) {
    case 'torus':
      return (
        <Torus ref={meshRef} args={[size, size * 0.3, 16, 48]}>
          <meshPhysicalMaterial {...mat} />
        </Torus>
      )

    case 'octahedron':
      return (
        <mesh ref={meshRef}>
          <octahedronGeometry args={[size, 0]} />
          <meshPhysicalMaterial {...mat} />
        </mesh>
      )

    case 'sphere':
    default:
      return (
        <Sphere ref={meshRef} args={[size, 32, 32]}>
          <meshPhysicalMaterial {...mat} />
        </Sphere>
      )
  }
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
export default function FloatingShape({
  shape = 'sphere',
  color = '#1733E6',
  size = 0.5,
  position = [0, 0, 0],
  speed = 1,
}: FloatingShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame(({ clock }) => {
    if (!meshRef.current) return

    const t = clock.getElapsedTime() * speed

    // gentle rotation
    meshRef.current.rotation.x += 0.004 * speed
    meshRef.current.rotation.y += 0.006 * speed

    // subtle floating
    meshRef.current.position.y = position[1] + Math.sin(t * 0.6) * 0.08
  })

  return (
    <Float speed={speed * 2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group position={position}>
        <ShapeGeometry
          shape={shape}
          size={size}
          color={color}
          meshRef={meshRef}
        />
      </group>
    </Float>
  )
}
