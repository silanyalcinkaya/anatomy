const problems = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: 'Limited Access to Cadavers',
    desc: 'Cadaver-based anatomy education is expensive, ethically complex, and increasingly unavailable. Many institutions can only offer minimal hands-on time per student.',
    color: '#F43F5E',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Low Retention from Static Methods',
    desc: 'Traditional textbooks, 2D diagrams, and passive lectures result in retention rates as low as 10%. Students forget critical anatomy details before entering clinical practice.',
    color: '#FB923C',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Prohibitive Training Costs',
    desc: 'Building and maintaining anatomy labs costs millions. Consumables, safety compliance, and specialized staff create financial barriers for emerging institutions worldwide.',
    color: '#A78BFA',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#F43F5E] mb-4 px-4 py-1.5 rounded-full border border-[rgba(244,63,94,0.3)] bg-[rgba(244,63,94,0.05)]">
            The Problem
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">
            Traditional Anatomy Education{' '}
            <span style={{ color: '#F43F5E' }}>Is Broken</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Medical educators worldwide face the same critical challenges — outdated methods
            that fail students when it matters most.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p, i) => (
            <div
              key={i}
              className="reveal glass-card rounded-2xl p-8 group cursor-default transition-all duration-300 hover:scale-[1.02]"
              style={{
                borderColor: `rgba(${p.color === '#F43F5E' ? '244,63,94' : p.color === '#FB923C' ? '251,146,60' : '167,139,250'},0.2)`,
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `rgba(${p.color === '#F43F5E' ? '244,63,94' : p.color === '#FB923C' ? '251,146,60' : '167,139,250'},0.1)`, color: p.color }}
              >
                {p.icon}
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-4">{p.title}</h3>
              <p className="text-[#94A3B8] leading-relaxed text-sm">{p.desc}</p>

              <div className="mt-6 h-px w-full" style={{ background: `linear-gradient(90deg, ${p.color}40, transparent)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
