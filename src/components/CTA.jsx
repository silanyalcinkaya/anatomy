import { useState, Suspense } from 'react'
import GLBViewer from '../canvas/GLBViewer'

export default function CTA() {
  const [form, setForm] = useState({ name: '', institution: '', email: '', role: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Deep glow bg */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.08) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — 3D + text */}
          <div className="reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-6 px-4 py-1.5 rounded-full border border-[rgba(14,165,233,0.3)] bg-[rgba(14,165,233,0.05)]">
              Get Started
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Ready to Transform{' '}
              <span className="section-title">Your Anatomy Lab?</span>
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-10">
              Book a 30-minute live demo with our team. We'll show you ANATOMIQ running
              inside your institution's VR setup — or on ours if you don't have one yet.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              {[
                { icon: '●', text: 'Free 30-minute live demo, no commitment' },
                { icon: '●', text: 'Custom content mapping to your curriculum' },
                { icon: '●', text: 'Pricing tailored to your student count' },
                { icon: '●', text: 'Full technical support during pilot period' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[#38BDF8] text-xs">◆</span>
                  <span className="text-[#94A3B8] text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Mini 3D model */}
            <div className="relative h-[280px] rounded-2xl overflow-hidden border border-[rgba(14,165,233,0.15)]"
              style={{ background: 'radial-gradient(ellipse at center, rgba(14,165,233,0.06), transparent)' }}>
              <Suspense fallback={null}>
                <GLBViewer url="/models/vascular.glb" scale={1.2} autoRotate={true} height="100%" controls={false} floatIntensity={0.8} />
              </Suspense>
              <div className="absolute top-3 left-3 glass-card rounded-lg px-2.5 py-1 text-xs font-display text-[#FB923C]">
                VASCULAR SYSTEM
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="reveal">
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 glow-border"
              >
                <h3 className="font-display font-bold text-2xl text-white mb-2">Request a Live Demo</h3>
                <p className="text-[#64748B] text-sm mb-8">We'll reach out within 24 hours to schedule your session.</p>

                <div className="flex flex-col gap-5">
                  {[
                    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Dr. Jane Smith' },
                    { key: 'institution', label: 'Institution', type: 'text', placeholder: 'University of Medicine' },
                    { key: 'email', label: 'Work Email', type: 'email', placeholder: 'jane@university.edu' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        required
                        className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(14,165,233,0.2)] rounded-xl px-4 py-3 text-white text-sm placeholder-[#334155] focus:outline-none focus:border-[rgba(14,165,233,0.5)] focus:bg-[rgba(14,165,233,0.04)] transition-all duration-200"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-2">
                      Your Role
                    </label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      required
                      className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(14,165,233,0.2)] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[rgba(14,165,233,0.5)] transition-all duration-200 cursor-pointer"
                    >
                      <option value="" className="bg-[#04020E]">Select your role...</option>
                      <option value="faculty" className="bg-[#04020E]">Faculty / Instructor</option>
                      <option value="dean" className="bg-[#04020E]">Dean / Department Head</option>
                      <option value="admin" className="bg-[#04020E]">Administrator / IT</option>
                      <option value="research" className="bg-[#04020E]">Researcher</option>
                      <option value="other" className="bg-[#04020E]">Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="neon-btn w-full py-4 rounded-xl font-display font-bold text-white cursor-pointer text-sm tracking-wide mt-2"
                    style={{
                      background: 'linear-gradient(135deg, #0EA5E9, #8B5CF6)',
                      boxShadow: '0 0 30px rgba(14,165,233,0.35)',
                    }}
                  >
                    Book My Free Demo
                  </button>
                </div>

                <p className="text-center text-xs text-[#334155] mt-4">
                  No spam. No sales pressure. Just anatomy in VR.
                </p>
              </form>
            ) : (
              <div className="glass-card rounded-2xl p-12 text-center glow-border">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                  style={{ background: 'rgba(14,165,233,0.15)' }}>
                  <svg className="w-10 h-10 text-[#38BDF8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-4">Request Received!</h3>
                <p className="text-[#94A3B8] leading-relaxed">
                  Thank you, {form.name}. Our team will contact you at{' '}
                  <span className="text-[#38BDF8]">{form.email}</span> within 24 hours to schedule your demo.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
