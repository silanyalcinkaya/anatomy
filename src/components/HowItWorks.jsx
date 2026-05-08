const steps = [
  {
    num: '01',
    title: 'Navigate & Rotate',
    desc: 'Use the analog joystick on your left controller to smoothly adjust your viewing angle and find the perfect perspective around the anatomical model.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Grab & Extract',
    desc: 'Using your right hand, press the wide index trigger button to grab specific organs. Pull them out of the skeletal system to inspect them closely.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Discover Details',
    desc: 'While holding any organ, simply press your right thumb button. A detailed, floating information card will instantly appear for that structure.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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
            Intuitive VR{' '}
            <span className="glow-text text-[#38BDF8]">Controls</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            Master your virtual environment using simple, precise hand movements and gestures.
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

      </div>
    </section>
  )
}
