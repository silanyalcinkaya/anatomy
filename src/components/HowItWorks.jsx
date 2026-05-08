const steps = [
  {
    num: '01',
    title: 'Institution Onboards',
    desc: 'Your institution receives dedicated VR lab setup support, LMS integration, and staff training within 2 weeks. We handle everything — hardware, software, and curriculum mapping.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Students Enter the Body',
    desc: 'Students put on a VR headset and are instantly transported inside a photorealistic human body. Instructors guide exploration in real time, highlighting structures and triggering dissection views.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Assess & Progress',
    desc: 'Built-in assessments measure retention in real time. Instructors receive per-student analytics dashboards. Students track their own mastery of each anatomical system.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-4 px-4 py-1.5 rounded-full border border-[rgba(14,165,233,0.3)] bg-[rgba(14,165,233,0.05)]">
            How It Works
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">
            From Signup to{' '}
            <span className="glow-text text-[#38BDF8]">Day One</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            Implementation is fast, guided, and built around your institution's existing workflow.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[60px] left-1/2 -translate-x-1/2 w-3/4 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.3), rgba(139,92,246,0.3), transparent)' }} />

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, i) => (
              <div key={i} className="reveal flex flex-col items-center text-center" style={{ transitionDelay: `${i * 150}ms` }}>
                {/* Step number circle */}
                <div className="relative mb-8">
                  <div className="animated-border rounded-full p-[2px]">
                    <div className="w-[120px] h-[120px] rounded-full bg-[#04020E] flex flex-col items-center justify-center gap-1">
                      <div className="text-[#38BDF8]">{step.icon}</div>
                      <span className="font-display font-bold text-xs text-[#64748B]">{step.num}</span>
                    </div>
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-4">{step.title}</h3>
                <p className="text-[#94A3B8] leading-relaxed text-sm max-w-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA pill */}
        <div className="reveal mt-20 flex justify-center">
          <div className="glass-card rounded-2xl px-8 py-5 flex items-center gap-6 glow-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[#94A3B8] text-sm">Average onboarding:</span>
              <span className="text-white font-semibold text-sm">14 days</span>
            </div>
            <div className="w-px h-5 bg-[rgba(14,165,233,0.2)]" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span className="text-[#94A3B8] text-sm">Support:</span>
              <span className="text-white font-semibold text-sm">24/7 dedicated team</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
