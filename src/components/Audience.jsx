const audiences = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    title: 'Medical Schools',
    desc: 'Replace or supplement cadaver labs. ANATOMIQ delivers the same tactile understanding digitally — at a fraction of the cost, with zero ethical complexity.',
    metrics: ['Anatomy I & II', 'Gross Dissection', 'Histology', 'Neuroanatomy'],
    color: '#38BDF8',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Health Sciences Programs',
    desc: 'Nursing, physiotherapy, dentistry, pharmacy — any program requiring anatomical knowledge benefits from immersive, repeatable 3D exploration.',
    metrics: ['Nursing', 'Physiotherapy', 'Dentistry', 'Pharmacy'],
    color: '#8B5CF6',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Hospital Training Centers',
    desc: 'Onboard new residents and train surgical teams without interrupting live patient care. Simulate rare pathologies on demand.',
    metrics: ['Resident Training', 'Surgical Prep', 'Continuing Ed', 'Team Simulation'],
    color: '#10B981',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Global & Emerging Markets',
    desc: 'Where physical anatomy labs are impossible due to cost or infrastructure, ANATOMIQ delivers world-class education through a single VR headset.',
    metrics: ['Remote Programs', 'NGO Partnerships', 'Global MOOCs', 'Field Training'],
    color: '#FB923C',
  },
]

export default function Audience() {
  return (
    <section id="audience" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#FB923C] mb-4 px-4 py-1.5 rounded-full border border-[rgba(251,146,60,0.3)] bg-[rgba(251,146,60,0.05)]">
            Who It's For
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">
            Built for{' '}
            <span className="section-title">Institutions That Care</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            ANATOMIQ scales from a single classroom to an entire university network.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {audiences.map((a, i) => (
            <div
              key={i}
              className="reveal glass-card rounded-2xl p-8 group cursor-default hover:scale-[1.01] transition-all duration-300"
              style={{ borderColor: `${a.color}20`, transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start gap-5 mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${a.color}12`, color: a.color }}
                >
                  {a.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">{a.title}</h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed">{a.desc}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {a.metrics.map((m) => (
                  <span
                    key={m}
                    className="text-xs px-3 py-1.5 rounded-full font-medium"
                    style={{ background: `${a.color}12`, color: a.color }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
