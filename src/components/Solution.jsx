import { Suspense } from 'react'
import GLBViewer from '../canvas/GLBViewer'

const highlights = [
  { label: 'Full-body VR Anatomy', desc: 'Every organ, muscle, vessel and nerve — explorable in real time' },
  { label: 'Multi-user Classrooms', desc: 'Instructor-led sessions with up to 30 simultaneous students' },
  { label: 'Assessment Built-in', desc: 'Quizzes, timed dissections, and progress tracking per student' },
  { label: 'No Hardware Lock-in', desc: 'Compatible with Meta Quest, PICO, and PC VR headsets' },
]

export default function Solution() {
  return (
    <section id="solution" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-8 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — 3D Model */}
          <div className="relative h-[500px] lg:h-[600px] reveal order-2 lg:order-1">
            <div className="absolute inset-0 rounded-2xl border border-[rgba(139,92,246,0.2)] overflow-hidden"
              style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.08) 0%, transparent 70%)' }}>
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-[#8B5CF6] text-sm animate-pulse font-display">Loading Model...</div>}>
                <GLBViewer url="/models/musculature.glb" scale={1.3} autoRotate={true} height="100%" />
              </Suspense>
            </div>
            <div className="absolute top-4 left-4 glass-card rounded-lg px-3 py-2 text-xs font-display text-[#A78BFA]">
              LIVE 3D — HUMAN MUSCULATURE
            </div>
            {/* Floating info chip */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass-card rounded-full px-6 py-2.5 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs text-[#94A3B8] font-medium">Real-time 3D Rendering</span>
            </div>
          </div>

          {/* Right — Content */}
          <div className="flex flex-col gap-8 order-1 lg:order-2">
            <div className="reveal">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-4 px-4 py-1.5 rounded-full border border-[rgba(14,165,233,0.3)] bg-[rgba(14,165,233,0.05)]">
                The Solution
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
                <span className="section-title">Introducing</span>
                <br />
                <span className="text-white">ANATOMIQ VR</span>
              </h2>
              <p className="text-[#94A3B8] text-lg mt-6 leading-relaxed">
                A fully immersive VR platform that transforms anatomy education.
                Students step inside the human body — exploring, dissecting, and
                understanding like never before.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="reveal glass-card rounded-xl p-5 flex items-start gap-4 group cursor-default hover:border-[rgba(14,165,233,0.3)] transition-all duration-300"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(14,165,233,0.15)' }}>
                    <svg className="w-3 h-3 text-[#38BDF8]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm mb-1">{h.label}</div>
                    <div className="text-[#64748B] text-sm leading-relaxed">{h.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
