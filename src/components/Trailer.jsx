export default function Trailer() {
  return (
    <section id="trailer" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.05) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#8B5CF6] mb-3 px-4 py-1.5 rounded-full border border-[rgba(139,92,246,0.3)] bg-[rgba(139,92,246,0.05)]">
            Official Trailer
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-2">
            Step Into the <span className="text-[#8B5CF6]" style={{ textShadow: '0 0 20px rgba(139,92,246,0.5)' }}>Virtual Lab</span>
          </h2>
        </div>

        <div className="reveal relative aspect-video rounded-2xl overflow-hidden glass-card border border-[rgba(139,92,246,0.2)] p-1 md:p-2"
          style={{ boxShadow: '0 0 40px rgba(139,92,246,0.1)' }}>
          <video 
            src="/screenshots/trailer3.mp4" 
            controls 
            autoPlay 
            muted 
            loop
            playsInline
            className="w-full h-full object-cover rounded-xl"
            poster="/screenshots/screenshot1.jpg"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}
