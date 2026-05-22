import { useRef } from 'react'
import { AdaptiveDpr, Float } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'

function TechSculpture() {
  const groupRef = useRef(null)
  const coreRef = useRef(null)
  const ringPrimaryRef = useRef(null)
  const ringSecondaryRef = useRef(null)

  useFrame((state, delta) => {
    const pointerX = state.pointer.x * 0.28
    const pointerY = state.pointer.y * 0.2

    if (groupRef.current) {
      groupRef.current.rotation.x += (pointerY - groupRef.current.rotation.x) * 0.08
      groupRef.current.rotation.y += (pointerX - groupRef.current.rotation.y) * 0.08
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08
    }

    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.18
      coreRef.current.rotation.y += delta * 0.22
    }

    if (ringPrimaryRef.current) {
      ringPrimaryRef.current.rotation.z += delta * 0.2
      ringPrimaryRef.current.rotation.x += delta * 0.05
    }

    if (ringSecondaryRef.current) {
      ringSecondaryRef.current.rotation.z -= delta * 0.15
      ringSecondaryRef.current.rotation.y += delta * 0.06
    }
  })

  return (
    <group ref={groupRef} scale={1.15}>
      <Float speed={1.15} rotationIntensity={0.18} floatIntensity={0.22}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.1, 1]} />
          <meshStandardMaterial
            color="#79e6ff"
            emissive="#2bc2ff"
            emissiveIntensity={0.5}
            metalness={0.28}
            roughness={0.18}
            wireframe
          />
        </mesh>

        <mesh ref={ringPrimaryRef} rotation={[0.8, 0.1, 0.3]}>
          <torusGeometry args={[1.7, 0.03, 16, 180]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#4cc2ff"
            emissiveIntensity={0.7}
            metalness={0.4}
            roughness={0.24}
          />
        </mesh>

        <mesh ref={ringSecondaryRef} rotation={[1.3, 0.7, -0.3]}>
          <torusGeometry args={[1.15, 0.02, 14, 140]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#9b8cff"
            emissiveIntensity={0.55}
            metalness={0.45}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0, -0.1]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#eff6ff"
            emissive="#60a5fa"
            emissiveIntensity={0.4}
            metalness={0.22}
            roughness={0.18}
          />
        </mesh>
      </Float>
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <AdaptiveDpr pixelated />
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#020617', 5.5, 10]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[2, 3, 4]} intensity={1.3} color="#7dd3fc" />
      <pointLight position={[-2, -1, 2]} intensity={0.9} color="#8b5cf6" />
      <pointLight position={[2, 1, -1]} intensity={0.6} color="#67e8f9" />
      <TechSculpture />
    </Canvas>
  )
}
