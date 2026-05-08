const features = [
  {
    title: 'Interactive Extraction',
    desc: 'Use your virtual hands to grab, extract, and closely examine individual organs or complete skeletal systems. Snap them back perfectly into place when done.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
    color: '#0EA5E9',
  },
  {
    title: 'Contextual Info Cards',
    desc: 'Hold any anatomical structure to instantly trigger floating information panels containing the organ\'s name, biological system, and detailed functions.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    color: '#8B5CF6',
  },
  {
    title: '3D Free Navigation',
    desc: 'Freely rotate and navigate around life-sized, high-fidelity anatomical models to explore the complexities of the human body from every possible angle.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    color: '#F43F5E',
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
            Core{' '}
            <span className="section-title">VR Mechanics</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            Designed specifically for immersive interaction and intuitive anatomical discovery.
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
