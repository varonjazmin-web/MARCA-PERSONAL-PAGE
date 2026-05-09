import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null!)
  const count = 2500

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.04
    ref.current.rotation.x += delta * 0.015
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#84C9D9"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  )
}

function FloatingOrb({ position, color, speed }: { position: [number,number,number], color: string, speed: number }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed
    ref.current.position.y = position[1] + Math.sin(t) * 0.4
    ref.current.rotation.x += 0.005
    ref.current.rotation.z += 0.008
  })
  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[0.6, 2]} />
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ position: 'absolute', inset: 0, background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#5095BF" />
      <pointLight position={[-5, -5, 3]} intensity={0.6} color="#84C9D9" />
      <ParticleField />
      <FloatingOrb position={[3.5, 0.5, -1]} color="#5095BF" speed={0.6} />
      <FloatingOrb position={[-3, -1, -2]} color="#84C9D9" speed={0.4} />
      <FloatingOrb position={[0.5, 2.5, -3]} color="#3370A6" speed={0.8} />
    </Canvas>
  )
}
