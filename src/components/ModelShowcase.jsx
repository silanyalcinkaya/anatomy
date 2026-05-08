import { useState, Suspense } from 'react'
import GLBViewer from '../canvas/GLBViewer'

const featuredModels = [
  {
    id: 'skeleton',
    label: 'Human Skeleton',
    file: '/models/skeleton.glb',
    desc: 'Complete 206-bone skeletal system with full joint articulation.',
    tag: 'Skeletal System',
    color: '#38BDF8',
    scale: 1.2,
  },
  {
    id: 'musculature',
    label: 'Musculature',
    file: '/models/musculature.glb',
    desc: 'Over 650 skeletal muscles with origin, insertion, and action data.',
    tag: 'Muscular System',
    color: '#F43F5E',
    scale: 1.3,
  },
  {
    id: 'vascular',
    label: 'Vascular Blueprint',
    file: '/models/vascular.glb',
    desc: 'Full arterial and venous tree from aorta to capillary-level detail.',
    tag: 'Cardiovascular',
    color: '#FB923C',
    scale: 1.2,
  },
  {
    id: 'heart',
    label: 'Anatomical Heart',
    file: '/models/heart.glb',
    desc: 'Detailed four-chamber heart model with coronary vessels and valves.',
    tag: 'Cardiovascular',
    color: '#F43F5E',
    scale: 1.4,
  },
  {
    id: 'lung',
    label: 'Lungs',
    file: '/models/lung.glb',
    desc: 'Bilateral lung model with bronchial tree and alveolar detail.',
    tag: 'Respiratory System',
    color: '#A78BFA',
    scale: 1.3,
  },
  {
    id: 'liver',
    label: 'Liver',
    file: '/models/liver.glb',
    desc: 'Detailed liver model with hepatic vasculature and lobar anatomy.',
    tag: 'Digestive System',
    color: '#FB923C',
    scale: 1.4,
  },
]

const allModels = [
  { id: 'skeleton',     label: 'Human Skeleton',    file: '/models/skeleton.glb',     tag: 'Skeletal',      color: '#38BDF8' },
  { id: 'musculature',  label: 'Musculature',        file: '/models/musculature.glb',  tag: 'Muscular',      color: '#F43F5E' },
  { id: 'vascular',     label: 'Vascular System',    file: '/models/vascular.glb',     tag: 'Cardiovascular',color: '#FB923C' },
  { id: 'male_figure',  label: 'Full Male Figure',   file: '/models/male_figure.glb',  tag: 'Full Anatomy',  color: '#8B5CF6' },
  { id: 'heart',        label: 'Anatomical Heart',   file: '/models/heart.glb',        tag: 'Cardiovascular',color: '#F43F5E' },
  { id: 'intestines',   label: 'Intestines',         file: '/models/intestines.glb',   tag: 'Digestive',     color: '#10B981' },
  { id: 'colon',        label: 'Colon & Rectum',     file: '/models/colon.glb',        tag: 'Digestive',     color: '#10B981' },
  { id: 'lung',         label: 'Lungs',              file: '/models/lung.glb',         tag: 'Respiratory',   color: '#A78BFA' },
  { id: 'lung_surface', label: 'Lung Surface',       file: '/models/lung_surface.glb', tag: 'Respiratory',   color: '#A78BFA' },
  { id: 'liver',        label: 'Liver',              file: '/models/liver.glb',        tag: 'Digestive',     color: '#FB923C' },
  { id: 'stomach',      label: 'Stomach & Esophagus',file: '/models/stomach.glb',      tag: 'Digestive',     color: '#10B981' },
  { id: 'dragon_head',  label: 'VR World Asset',     file: '/models/dragon_head.glb',  tag: 'Game Asset',    color: '#F59E0B' },
]

export default function ModelShowcase() {
  const [active, setActive] = useState(featuredModels[0])

  return (
    <section id="models" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full opacity-6 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#8B5CF6] mb-4 px-4 py-1.5 rounded-full border border-[rgba(139,92,246,0.3)] bg-[rgba(139,92,246,0.05)]">
            3D Model Library
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">
            Interactive{' '}
            <span className="section-title">Anatomy Models</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            12 real-time 3D models — drag to rotate, scroll to zoom. Every structure rendered from our Meshy AI pipeline.
          </p>
        </div>

        {/* Main interactive viewer */}
        <div className="reveal grid lg:grid-cols-5 gap-6 mb-12">
          {/* Tab list */}
          <div className="lg:col-span-1 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:max-h-[520px] lg:overflow-y-auto">
            {featuredModels.map((m) => (
              <button
                key={m.id}
                onClick={() => setActive(m)}
                className={`flex-shrink-0 lg:w-full text-left rounded-xl p-3.5 transition-all duration-300 cursor-pointer border ${
                  active.id === m.id
                    ? 'glass-card'
                    : 'border-transparent hover:bg-[rgba(255,255,255,0.02)]'
                }`}
                style={active.id === m.id ? { borderColor: `${m.color}40` } : { borderColor: 'transparent' }}
              >
                <div className="text-xs font-semibold mb-0.5 font-display"
                  style={{ color: active.id === m.id ? m.color : '#475569' }}>
                  {m.tag}
                </div>
                <div className={`text-sm font-medium leading-snug ${active.id === m.id ? 'text-white' : 'text-[#64748B]'}`}>
                  {m.label}
                </div>
              </button>
            ))}
          </div>

          {/* 3D Canvas */}
          <div className="lg:col-span-3 relative h-[400px] lg:h-[520px]">
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden border"
              style={{
                borderColor: `${active.color}30`,
                background: `radial-gradient(ellipse at center, ${active.color}08 0%, transparent 70%)`,
              }}
            >
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-sm animate-pulse mb-2" style={{ color: active.color }}>
                      Loading {active.label}...
                    </div>
                    <div className="text-xs text-[#64748B]">Preparing geometry</div>
                  </div>
                </div>
              }>
                <GLBViewer
                  key={active.id}
                  url={active.file}
                  autoRotate={false}
                  height="100%"
                  controls={true}
                />
              </Suspense>
            </div>
            <div className="absolute top-3 left-3 glass-card rounded-lg px-3 py-1.5 text-xs font-display"
              style={{ color: active.color }}>
              {active.label.toUpperCase()}
            </div>
            <div className="absolute bottom-3 right-3 glass-card rounded-lg px-3 py-1.5 text-xs text-[#64748B]">
              Drag · Zoom · Explore
            </div>
          </div>

          {/* Info panel */}
          <div className="lg:col-span-1 flex flex-col gap-4 justify-center">
            <div className="glass-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: active.color }}>Viewing</div>
              <div className="font-display font-bold text-white text-base mb-2">{active.label}</div>
              <p className="text-[#64748B] text-xs leading-relaxed">{active.desc}</p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <div className="text-xs text-[#475569] mb-3 uppercase tracking-wide">Controls</div>
              {[['Rotate', 'Drag'], ['Zoom', 'Scroll'], ['Pan', 'Right-drag']].map(([a, k]) => (
                <div key={a} className="flex justify-between py-1.5 border-b border-[rgba(255,255,255,0.04)] last:border-0">
                  <span className="text-xs text-[#94A3B8]">{a}</span>
                  <span className="text-xs font-mono text-[#38BDF8] glass-card rounded px-1.5 py-0.5">{k}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full model grid — all 12 */}
        <div className="reveal">
          <h3 className="font-display font-bold text-white text-lg mb-5 text-center">
            Full Library{' '}
            <span className="text-[#64748B] font-normal text-sm ml-1">12 models</span>
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {allModels.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  const featured = featuredModels.find(f => f.id === m.id)
                  if (featured) {
                    setActive(featured)
                    document.getElementById('models')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  } else {
                    setActive({ ...m, desc: `${m.label} — 3D anatomy model`, scale: 1.3 })
                    document.getElementById('models')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }}
                className={`glass-card rounded-xl p-3 text-center group cursor-pointer hover:scale-105 transition-all duration-200 border ${
                  active.id === m.id ? '' : 'border-transparent'
                }`}
                style={{ borderColor: active.id === m.id ? `${m.color}50` : undefined }}
              >
                <div className="w-8 h-8 rounded-lg mx-auto mb-2 flex items-center justify-center"
                  style={{ background: `${m.color}15` }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: m.color }} />
                </div>
                <div className="text-[10px] font-display font-medium leading-tight"
                  style={{ color: active.id === m.id ? m.color : '#64748B' }}>
                  {m.label}
                </div>
                <div className="text-[9px] text-[#334155] mt-0.5">{m.tag}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
