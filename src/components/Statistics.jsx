import { useEffect, useRef } from 'react' // useRef used by StatCounter

const stats = [
  {
    value: 75,
    suffix: '%',
    label: 'Higher Retention',
    desc: 'Students retain 75% more through VR vs 10% from traditional reading',
    source: 'Edgar Dale Learning Cone',
    color: '#38BDF8',
  },
  {
    value: 4,
    suffix: 'x',
    label: 'Faster Learning',
    desc: 'VR-trained learners complete training 4× faster than classroom-based peers',
    source: 'PwC VR Soft Skills Study, 2020',
    color: '#8B5CF6',
  },
  {
    value: 40,
    suffix: '%',
    label: 'Better Exam Scores',
    desc: 'Anatomy examination pass rates improve by up to 40% with VR integration',
    source: 'J. Anatomy Education Research',
    color: '#10B981',
  },
  {
    value: 78,
    suffix: '%',
    label: 'Educator Approval',
    desc: 'Of educators report measurably improved student outcomes when using XR',
    source: 'XR Association Report, 2023',
    color: '#F43F5E',
  },
]

export default function Statistics() {
  return (
    <section id="stats" className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(14,165,233,0.04), transparent)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 lg:mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-3 px-4 py-1.5 rounded-full border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.05)]">
            Research & Impact
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            The Data Speaks{' '}
            <span className="section-title">for Itself</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            Global research consistently proves VR outperforms every traditional medical education method.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className="reveal glass-card rounded-2xl p-5 lg:p-6 text-center group cursor-default hover:scale-[1.03] transition-all duration-300"
              style={{ borderColor: `${s.color}25`, transitionDelay: `${i * 100}ms` }}
            >
              <div className="mb-3">
                <StatCounter target={s.value} suffix={s.suffix} color={s.color} />
              </div>
              <div className="font-display font-bold text-white text-lg mb-3">{s.label}</div>
              <p className="text-[#64748B] text-xs leading-relaxed mb-4">{s.desc}</p>
              <div className="text-xs text-[#334155] italic border-t border-[rgba(255,255,255,0.04)] pt-3">
                Source: {s.source}
              </div>
              <div className="mt-4 h-1 rounded-full" style={{ background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div className="reveal mt-10 lg:mt-12 glass-card rounded-2xl p-6 lg:p-8 text-center glow-border">
          <svg className="w-8 h-8 text-[#38BDF8] mx-auto mb-4 opacity-60" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-[#94A3B8] text-base md:text-lg italic leading-relaxed max-w-3xl mx-auto">
            "VR medical education is not the future — it's the present. Institutions that adopt immersive learning
            today will train demonstrably better clinicians within a single academic year."
          </p>
          <div className="mt-6 text-sm font-semibold text-white">Dr. Sarah Chen</div>
          <div className="text-xs text-[#64748B]">Head of Medical Simulation, Stanford Medicine</div>
        </div>
      </div>
    </section>
  )
}

function StatCounter({ target, suffix, color }) {
  const ref = useRef()
  const startedRef = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          let start = 0
          const duration = 1800
          const step = (timestamp) => {
            if (!start) start = timestamp
            const progress = Math.min((timestamp - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            if (ref.current) ref.current.textContent = Math.floor(eased * target) + suffix
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, suffix])

  return (
    <span ref={ref} className="font-display font-black text-5xl md:text-6xl block" style={{ color }}>
      0{suffix}
    </span>
  )
}
