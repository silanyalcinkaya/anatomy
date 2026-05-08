import { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, OrbitControls, Environment, Float } from '@react-three/drei'

function Model({ url, autoRotate }) {
  const { scene } = useGLTF(url)
  const ref = useRef()
  useFrame((_, delta) => {
    if (autoRotate && ref.current) ref.current.rotation.y += delta * 0.35
  })
  return <primitive ref={ref} object={scene} scale={1} position={[0, -0.5, 0]} />
}

function Loader() {
  return (
    <mesh>
      <torusGeometry args={[0.4, 0.08, 16, 32]} />
      <meshStandardMaterial color="#0EA5E9" wireframe />
    </mesh>
  )
}

function Scene({ url, autoRotate, floatIntensity, controls }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#38BDF8" />
      <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#8B5CF6" />
      <pointLight position={[0, 4, 0]} intensity={0.6} color="#06B6D4" />
      <Suspense fallback={<Loader />}>
        {floatIntensity > 0 ? (
          <Float floatIntensity={floatIntensity} rotationIntensity={0.15} speed={2}>
            <Model url={url} autoRotate={false} />
          </Float>
        ) : (
          <Model url={url} autoRotate={autoRotate} />
        )}
        <Environment preset="city" />
      </Suspense>
      {controls && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2}
          maxDistance={8}
          autoRotate={autoRotate && floatIntensity === 0}
          autoRotateSpeed={0.8}
        />
      )}
    </>
  )
}

export default function GLBViewer({
  url,
  autoRotate = true,
  height = '100%',
  controls = true,
  floatIntensity = 0,
}) {
  const containerRef = useRef()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={containerRef} style={{ height, width: '100%' }}>
      {visible && (
        <Canvas
          camera={{ position: [0, 0, 3.5], fov: 45 }}
          style={{ height: '100%', background: 'transparent' }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Scene url={url} autoRotate={autoRotate} floatIntensity={floatIntensity} controls={controls} />
        </Canvas>
      )}
    </div>
  )
}
