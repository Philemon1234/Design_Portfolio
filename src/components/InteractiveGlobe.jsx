import { useEffect, useMemo, useRef } from 'react'
import { AdaptiveDpr, Line, OrbitControls, Text } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const RING_PHRASE = 'CREATIVE CODING • DIGITAL DESIGN'

function makeCodeTexture() {
  const size = 2048
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')

  context.fillStyle = '#060102'
  context.fillRect(0, 0, size, size)

  context.font = '28px "Nunito", monospace'
  context.textBaseline = 'top'

  const codeLines = [
    'const earth = new Globe({',
    "  surface: 'network-grid',",
    "  glow: '#ff3b33',",
    "  textRing: 'CREATIVE CODING • DIGITAL DESIGN',",
    '  rotationDamping: 0.08,',
    '})',
    '',
    'async function syncNodes() {',
    '  const response = await fetch("/api/connections")',
    '  if (!response.ok) throw new Error("Signal lost")',
    '  return response.json()',
    '}',
    '',
    'class NetworkLayer {',
    '  constructor(points = []) {',
    '    this.points = points',
    '  }',
    '  update(delta) {',
    '    this.rotation += delta * 0.1',
    '  }',
    '}',
    '',
    'function renderOrbit(glow) {',
    '  return glow * 0.45',
    '}',
  ]

  for (let row = 0; row < 24; row += 1) {
    const baseY = row * 84
    context.fillStyle = row % 2 === 0 ? 'rgba(255,82,68,0.4)' : 'rgba(255,122,110,0.23)'
    codeLines.forEach((line, index) => {
      const offsetX = row % 2 === 0 ? 80 : 150
      context.fillText(line, offsetX, baseY + index * 28)
    })
  }

  context.strokeStyle = 'rgba(255,70,56,0.18)'
  context.lineWidth = 2
  for (let y = 48; y < size; y += 56) {
    context.beginPath()
    context.moveTo(0, y)
    context.lineTo(size, y)
    context.stroke()
  }

  context.fillStyle = 'rgba(255,98,82,0.42)'
  const dots = [
    [0.19, 0.29], [0.24, 0.36], [0.28, 0.52], [0.38, 0.24], [0.42, 0.62],
    [0.53, 0.21], [0.61, 0.33], [0.67, 0.49], [0.74, 0.28], [0.8, 0.58],
  ]

  dots.forEach(([x, y]) => {
    context.beginPath()
    context.arc(size * x, size * y, 10, 0, Math.PI * 2)
    context.fill()
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1.6, 1.2)
  texture.needsUpdate = true
  return texture
}

function latLngToVector(lat, lng, radius = 1) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

function buildArcPoints(start, end) {
  const points = []
  const mid = start.clone().add(end).multiplyScalar(0.5)
  const elevation = start.distanceTo(end) * 0.18 + 0.2
  mid.normalize().multiplyScalar(1.15 + elevation)
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end)

  for (let i = 0; i <= 44; i += 1) {
    points.push(curve.getPoint(i / 44))
  }

  return points
}

function GlobeSurface({ reducedMotion }) {
  const globeRef = useRef(null)
  const codeSphereRef = useRef(null)
  const auraRef = useRef(null)
  const codeTexture = useMemo(() => makeCodeTexture(), [])

  const nodes = useMemo(() => [
    { lat: 40.7, lng: -74 },
    { lat: 34.1, lng: -118.2 },
    { lat: 51.5, lng: -0.1 },
    { lat: 48.8, lng: 2.3 },
    { lat: 19.4, lng: -99.1 },
    { lat: 25.2, lng: 55.3 },
    { lat: 1.3, lng: 103.8 },
    { lat: 35.6, lng: 139.7 },
    { lat: -1.3, lng: 36.8 },
    { lat: -23.5, lng: -46.6 },
  ], [])

  const arcs = useMemo(() => {
    const pairs = [
      [0, 2], [0, 7], [1, 3], [2, 5], [2, 8], [3, 6], [4, 0], [5, 7], [8, 9], [6, 7],
    ]

    return pairs.map(([startIndex, endIndex]) => {
      const start = latLngToVector(nodes[startIndex].lat, nodes[startIndex].lng, 1.01)
      const end = latLngToVector(nodes[endIndex].lat, nodes[endIndex].lng, 1.01)
      return buildArcPoints(start, end)
    })
  }, [nodes])

  const dotPositions = useMemo(() => {
    const positions = []
    for (let lat = -70; lat <= 70; lat += 10) {
      for (let lng = -180; lng < 180; lng += 10) {
        const bandWeight = Math.cos((lat * Math.PI) / 180)
        const selector = Math.sin((lng * 0.21)) + Math.cos((lat * 0.34))
        if (bandWeight > 0.24 && selector > -0.18) {
          const point = latLngToVector(lat, lng, 1.003)
          positions.push(point.x, point.y, point.z)
        }
      }
    }
    return new Float32Array(positions)
  }, [])

  useFrame((_, delta) => {
    if (!reducedMotion) {
      if (globeRef.current) globeRef.current.rotation.x += delta * 0.22
      if (codeSphereRef.current) codeSphereRef.current.rotation.x += delta * 0.18
      if (auraRef.current) auraRef.current.rotation.x -= delta * 0.08
    }
    const materialTexture = codeSphereRef.current?.material?.map
    if (materialTexture) {
      materialTexture.offset.x = (materialTexture.offset.x + delta * 0.009) % 1
      materialTexture.needsUpdate = true
    }
  })

  useEffect(() => () => codeTexture.dispose(), [codeTexture])

  return (
    <group>
      <mesh ref={auraRef} scale={1.55}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color="#ff342d" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>

      <group ref={globeRef}>
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            color="#0e0505"
            emissive="#4b0d0d"
            emissiveIntensity={0.32}
            metalness={0.18}
            roughness={0.38}
          />
        </mesh>

        <mesh ref={codeSphereRef} scale={1.006}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            map={codeTexture}
            transparent
            opacity={0.62}
            color="#ff8476"
            emissive="#ff4339"
            emissiveIntensity={0.42}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[dotPositions, 3]}
              count={dotPositions.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#ff6756"
            size={0.012}
            transparent
            opacity={0.78}
            sizeAttenuation
          />
        </points>

        {nodes.map((node) => {
          const position = latLngToVector(node.lat, node.lng, 1.025)
          return (
            <group key={`${node.lat}-${node.lng}`} position={position}>
              <mesh>
                <sphereGeometry args={[0.018, 14, 14]} />
                <meshBasicMaterial color="#fff2ef" />
              </mesh>
              <mesh scale={1.9}>
                <sphereGeometry args={[0.018, 14, 14]} />
                <meshBasicMaterial color="#ff493f" transparent opacity={0.34} />
              </mesh>
            </group>
          )
        })}

        {arcs.map((points, index) => (
          <Line
            key={`arc-${index}`}
            points={points}
            color="#ff7165"
            transparent
            opacity={0.7}
            lineWidth={1.25}
          />
        ))}
      </group>

      <mesh scale={1.07}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color="#ff453c" transparent opacity={0.09} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}

function GlobeTextRing({ reducedMotion }) {
  const ringRef = useRef(null)
  const glyphs = useMemo(() => RING_PHRASE.split(''), [])
  const radius = 1.58

  useFrame((_, delta) => {
    if (!reducedMotion && ringRef.current) {
      ringRef.current.rotation.x += delta * 0.32
    }
  })

  return (
    <group ref={ringRef} rotation={[0.18, 0, -0.08]}>
      {glyphs.map((glyph, index) => {
        const angle = (index / glyphs.length) * Math.PI * 2
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        return (
          <Text
            key={`${glyph}-${index}`}
            position={[x, 0, z]}
            rotation={[0, -angle + Math.PI / 2, 0]}
            fontSize={0.155}
            color="#fff7f5"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.008}
            outlineColor="#ff4238"
          >
            {glyph}
          </Text>
        )
      })}
    </group>
  )
}

function GlobeScene({ reducedMotion }) {
  return (
    <>
      <AdaptiveDpr pixelated />
      <fog attach="fog" args={['#120304', 4, 8.5]} />
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#ff6d5e', '#090203', 0.4]} />
      <directionalLight position={[2.5, 1.5, 2.8]} intensity={1.35} color="#ff7062" />
      <pointLight position={[-2.4, -1.2, 2]} intensity={1.1} color="#ff2f29" />
      <pointLight position={[0, 0, 2.5]} intensity={0.4} color="#fff6f2" />

      <group position={[0, 0.02, 0]}>
        <GlobeSurface reducedMotion={reducedMotion} />
        <GlobeTextRing reducedMotion={reducedMotion} />
      </group>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.72}
        minDistance={3.9}
        maxDistance={3.9}
      />
    </>
  )
}

export default function InteractiveGlobe({ reducedMotion = false }) {
  return (
    <div className="hero-globe">
      <div className="hero-globe__halo hero-globe__halo--outer" />
      <div className="hero-globe__halo hero-globe__halo--inner" />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.08, 3.9], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <GlobeScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
