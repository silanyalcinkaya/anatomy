const features = [
  {
    title: 'Real-time 3D Dissection',
    desc: 'Layer-by-layer exploration of every anatomical system. Peel away skin, muscle, and tissue to reveal underlying structures with a single controller gesture.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
      </svg>
    ),
    size: 'large',
    color: '#0EA5E9',
  },
  {
    title: 'AI-Powered Labeling',
    desc: 'Every structure auto-labeled in real time. Hover over any tissue and receive instant identification, clinical significance, and related pathologies.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    size: 'small',
    color: '#8B5CF6',
  },
  {
    title: 'Multi-user Sessions',
    desc: 'Instructors and up to 30 students share the same VR space simultaneously.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    size: 'small',
    color: '#06B6D4',
  },
  {
    title: 'Pathology Simulation',
    desc: 'Switch between healthy and diseased states. Visualize cancer, fractures, vascular blockages, and neurological damage side-by-side with normal anatomy.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    size: 'large',
    color: '#F43F5E',
  },
  {
    title: 'LMS Integration',
    desc: 'Direct sync with Moodle, Canvas, and Blackboard. Grades and progress flow automatically.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    size: 'small',
    color: '#10B981',
  },
  {
    title: 'Procedure Training',
    desc: 'Surgical simulations from basic suturing to complex laparoscopic procedures — with haptic feedback support.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    size: 'small',
    color: '#FB923C',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute left-0 top-1/2 w-96 h-96 rounded-full opacity-8 blur-3xl -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.12), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-4 px-4 py-1.5 rounded-full border border-[rgba(14,165,233,0.3)] bg-[rgba(14,165,233,0.05)]">
            Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">
            Built for{' '}
            <span className="section-title">Medical Excellence</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            Every feature engineered in collaboration with anatomists, surgeons, and medical educators.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className={`reveal glass-card rounded-2xl p-7 group cursor-default transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                f.size === 'large' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{
                borderColor: `${f.color}25`,
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${f.color}15`, color: f.color }}
              >
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-3">{f.title}</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{f.desc}</p>

              {/* Bottom accent line */}
              <div className="mt-5 h-px" style={{ background: `linear-gradient(90deg, ${f.color}50, transparent)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
