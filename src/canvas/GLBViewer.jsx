import { Suspense, useRef, useState, useEffect, Component } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, OrbitControls, Environment, Float } from '@react-three/drei'

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error("WebGL Error caught:", error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[rgba(255,0,0,0.05)] border border-red-500/20 rounded-2xl p-4 text-center">
          <svg className="w-8 h-8 text-red-500 mb-2 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-red-400 font-display text-sm font-medium">GPU Memory Full</span>
          <span className="text-[#94A3B8] text-xs mt-1">Lütfen arkaplandaki diğer 3D sekmeleri (Tinkercad, Haritalar vb.) kapatın.</span>
        </div>
      )
    }
    return this.props.children
  }
}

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

  // Auto-loading is temporarily disabled to prevent WebGL crash on weak GPUs.
  // User must click the button to load the model.

  return (
    <div ref={containerRef} style={{ height, width: '100%', position: 'relative' }}>
      {!visible && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer hover:bg-[rgba(56,189,248,0.05)] transition-colors rounded-2xl"
          onClick={() => setVisible(true)}
        >
          <div className="w-12 h-12 rounded-full border border-[#38BDF8] flex items-center justify-center mb-3">
            <svg className="w-6 h-6 text-[#38BDF8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-[#38BDF8] font-display text-sm font-medium">Click to Load 3D Model</span>
          <span className="text-[#64748B] text-xs mt-1">Saves GPU Memory</span>
        </div>
      )}
      
      {visible && (
        <CanvasErrorBoundary>
          <Canvas
            camera={{ position: [0, 0, 3.5], fov: 45 }}
            style={{ height: '100%', width: '100%', background: 'transparent' }}
          >
            <Scene url={url} autoRotate={autoRotate} floatIntensity={floatIntensity} controls={controls} />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  )
}
