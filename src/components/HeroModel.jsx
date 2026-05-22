import { Component, Suspense, useEffect, useMemo, useRef } from 'react'
import { Clone, Html, OrbitControls, useAnimations, useGLTF } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import pcGamerModelUrl from '../assets/3d/pc_gamer_animation.glb?url'

const isDevelopment = import.meta.env.DEV
const MODEL_DEFAULT_ROTATION = [0.02, -2.58, -0.015]
const MODEL_DEFAULT_OFFSET = [0.28, -0.04, 0]
const MODEL_TARGET = [0.24, 0.06, 0]
const CAMERA_POSITION = [0.24, 0.56, 5.65]

class HeroModelErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'The 3D model could not be rendered.',
    }
  }

  componentDidCatch(error, info) {
    if (isDevelopment) {
      console.error('HeroModel failed to render:', error, info)
    }
  }

  render() {
    if (this.state.hasError) {
      return <HeroModelPlaceholder message={this.state.message} />
    }

    return this.props.children
  }
}

function HeroModelPlaceholder({ message = '3D preview unavailable' }) {
  return (
    <div className="hero-model hero-model--fallback" role="img" aria-label="3D model preview unavailable">
      <div className="hero-model__glow hero-model__glow--outer" />
      <div className="hero-model__glow hero-model__glow--inner" />
      <div className="hero-model__fallback-content">
        <span className="hero-model__fallback-mark">3D</span>
        <span className="hero-model__fallback-copy">{isDevelopment ? message : 'Preview unavailable'}</span>
      </div>
    </div>
  )
}

function HeroModelLoader() {
  return (
    <Html center className="hero-model__loader">
      Loading
    </Html>
  )
}

function normalizeObject(object) {
  const box = new THREE.Box3().setFromObject(object)
  const size = new THREE.Vector3()
  const center = new THREE.Vector3()
  box.getSize(size)
  box.getCenter(center)

  const maxAxis = Math.max(size.x, size.y, size.z)
  const scale = Number.isFinite(maxAxis) && maxAxis > 0 ? 2.35 / maxAxis : 1

  return {
    position: [
      -center.x * scale + MODEL_DEFAULT_OFFSET[0],
      -center.y * scale + MODEL_DEFAULT_OFFSET[1],
      -center.z * scale + MODEL_DEFAULT_OFFSET[2],
    ],
    scale,
  }
}

function PcGamerModel({ playAnimation = true }) {
  const groupRef = useRef(null)
  const gltf = useGLTF(pcGamerModelUrl)
  const scene = gltf?.scene
  const animations = useMemo(
    () => (Array.isArray(gltf?.animations) ? gltf.animations.filter((clip) => clip?.tracks?.length > 0) : []),
    [gltf],
  )
  const { actions } = useAnimations(animations, groupRef)
  const transform = useMemo(() => (scene ? normalizeObject(scene) : { position: [0, 0, 0], scale: 1 }), [scene])

  useFrame((state) => {
    const group = groupRef.current
    if (!group) return

    const targetX = MODEL_DEFAULT_ROTATION[0] - state.pointer.y * 0.08
    const targetY = MODEL_DEFAULT_ROTATION[1] + state.pointer.x * 0.26
    const targetZ = MODEL_DEFAULT_ROTATION[2] - state.pointer.x * 0.025

    group.rotation.x += (targetX - group.rotation.x) * 0.08
    group.rotation.y += (targetY - group.rotation.y) * 0.08
    group.rotation.z += (targetZ - group.rotation.z) * 0.08
  })

  useEffect(() => {
    if (!scene) return undefined

    scene.traverse((child) => {
      if (!child?.isMesh) return
      child.frustumCulled = false

      const materials = Array.isArray(child.material) ? child.material : [child.material]
      materials.filter(Boolean).forEach((material) => {
        if ('envMapIntensity' in material) material.envMapIntensity = 0.55
        material.needsUpdate = true
      })
    })

    return undefined
  }, [scene])

  useEffect(() => {
    if (!playAnimation || !animations.length || !actions) return undefined

    const playableActions = Object.values(actions).filter((action) => {
      return action && typeof action.reset === 'function' && typeof action.play === 'function'
    })

    if (!playableActions.length) {
      if (isDevelopment) {
        console.info('HeroModel loaded without playable animation actions; rendering statically.')
      }
      return undefined
    }

    playableActions.forEach((action) => {
      action.reset()
      action.enabled = true
      action.setLoop(THREE.LoopRepeat, Infinity)
      action.clampWhenFinished = false
      action.fadeIn(0.25)
      action.play()
    })

    return () => {
      playableActions.forEach((action) => {
        if (typeof action.fadeOut === 'function') action.fadeOut(0.18)
        if (typeof action.stop === 'function') action.stop()
      })
    }
  }, [actions, animations.length, playAnimation])

  if (!scene) return null

  return (
    <group ref={groupRef} position={transform.position} scale={transform.scale} rotation={MODEL_DEFAULT_ROTATION}>
      <Clone object={scene} />
    </group>
  )
}

function HeroModelCanvas() {
  const controlsRef = useRef(null)

  useEffect(() => {
    if (!controlsRef.current) return
    controlsRef.current.target.set(...MODEL_TARGET)
    controlsRef.current.update()
  }, [])

  return (
    <div className="hero-model" aria-label="Animated PC gamer 3D model">
      <div className="hero-model__glow hero-model__glow--outer" />
      <div className="hero-model__glow hero-model__glow--inner" />
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: CAMERA_POSITION, fov: 34 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, camera }) => {
          gl.setClearColor(0x000000, 0)
          camera.lookAt(...MODEL_TARGET)
          camera.updateProjectionMatrix()
        }}
      >
        <Suspense fallback={<HeroModelLoader />}>
          <ambientLight intensity={0.95} />
          <hemisphereLight args={['#fff4ef', '#130304', 1.1]} />
          <directionalLight position={[3.2, 4.2, 4]} intensity={1.7} color="#fff2ee" />
          <pointLight position={[-2.8, 1.2, 2.2]} intensity={1.2} color="#ff4a3f" />
          <pointLight position={[2.8, -1.1, -1.4]} intensity={0.55} color="#7f1d1d" />

          <PcGamerModel playAnimation />

          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.09}
            rotateSpeed={0.62}
            target={MODEL_TARGET}
            minPolarAngle={Math.PI * 0.16}
            maxPolarAngle={Math.PI * 0.82}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default function HeroModel() {
  return (
    <HeroModelErrorBoundary>
      <HeroModelCanvas />
    </HeroModelErrorBoundary>
  )
}

useGLTF.preload(pcGamerModelUrl)
