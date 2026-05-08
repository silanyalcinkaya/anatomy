import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Suspense } from 'react'
import GLBViewer from '../canvas/GLBViewer'

function Stars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 80 }).map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            width: Math.random() * 2 + 1 + 'px',
            height: Math.random() * 2 + 1 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            '--duration': Math.random() * 3 + 2 + 's',
            '--delay': Math.random() * 3 + 's',
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const titleRef = useRef()
  const subtitleRef = useRef()
  const ctaRef = useRef()
  const badgeRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(badgeRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.3 })
        .fromTo(titleRef.current.children, { opacity: 0, y: 60 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.9 }, '-=0.2')
        .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
        .fromTo(ctaRef.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 }, '-=0.3')
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="relative min-h-screen grid-bg flex items-center overflow-hidden">
      <Stars />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #0EA5E9, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left content */}
          <div className="flex flex-col gap-8 z-10">
            <div ref={badgeRef} className="flex items-center gap-2">
              <div className="animated-border rounded-full p-[1px]">
                <span className="block bg-[#04020E] rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-[#38BDF8] uppercase">
                  VR Medical Education Platform
                </span>
              </div>
            </div>

            <div ref={titleRef} className="flex flex-col gap-2">
              <h1 className="font-display font-black leading-none tracking-tight">
                <span className="block text-5xl md:text-7xl section-title">ANATOMIQ</span>
                <span className="block text-3xl md:text-5xl text-white mt-2">
                  Dissect. Explore.{' '}
                  <span className="glow-text text-[#38BDF8]">Master.</span>
                </span>
              </h1>
            </div>

            <p ref={subtitleRef} className="text-[#94A3B8] text-lg md:text-xl leading-relaxed max-w-lg">
              The world's most immersive VR anatomy platform — built for universities, medical schools,
              and healthcare institutions. Real-time 3D dissection. Zero cadavers required.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="neon-btn px-8 py-4 rounded-xl font-semibold text-white cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #0EA5E9, #8B5CF6)',
                  boxShadow: '0 0 30px rgba(14,165,233,0.4)',
                }}
              >
                Request a Demo
              </a>
              <a
                href="#trailer"
                className="neon-btn px-8 py-4 rounded-xl font-semibold text-[#38BDF8] border border-[rgba(14,165,233,0.4)] cursor-pointer flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Watch How It Works
              </a>
            </div>

            {/* Stats mini row */}
            <div className="flex gap-8 pt-4 border-t border-[rgba(14,165,233,0.1)]">
              {[
                { value: '40+', label: 'Anatomy Systems' },
                { value: '200+', label: 'Institutions' },
                { value: '4.9★', label: 'Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-bold text-2xl text-[#38BDF8]">{stat.value}</div>
                  <div className="text-xs text-[#64748B] uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — 3D Model */}
          <div className="relative h-[500px] lg:h-[650px] w-full">
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(14,165,233,0.12) 0%, transparent 70%)',
              }}
            />
            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-[rgba(14,165,233,0.1)] glow-border">
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-[#38BDF8] font-display text-sm animate-pulse">Loading 3D Model...</div>
                </div>
              }>
                <GLBViewer
                  url="/models/skeleton.glb"
                  scale={1.2}
                  autoRotate={true}
                  height="100%"
                  floatIntensity={0.5}
                />
              </Suspense>
            </div>
            {/* HUD overlay */}
            <div className="absolute top-4 left-4 glass-card rounded-lg px-3 py-2 text-xs font-display text-[#38BDF8]">
              LIVE 3D — HUMAN SKELETON
            </div>
            <div className="absolute bottom-4 right-4 glass-card rounded-lg px-3 py-2 text-xs text-[#64748B]">
              Drag to rotate • Scroll to zoom
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-[#38BDF8] to-transparent" />
        <span className="text-xs text-[#64748B] uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  )
}
