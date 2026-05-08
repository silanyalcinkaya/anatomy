import { useState } from 'react'

const screenshots = [
  { src: '/screenshots/screenshot1.jpg', label: 'In-Game View 1' },
  { src: '/screenshots/screenshot2.jpg', label: 'In-Game View 2' },
  { src: '/screenshots/screenshot3.jpg', label: 'In-Game View 3' },
  { src: '/screenshots/screenshot4.jpg', label: 'In-Game View 4' },
  { src: '/screenshots/screenshot5.jpg', label: 'In-Game View 5' },
]

function Shot({ shot, onClick, className = '', style = {} }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden cursor-pointer group ${className}`}
      style={style}
      onClick={onClick}
    >
      <img
        src={shot.src}
        alt={shot.label}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#04020E]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
      <div className="absolute bottom-3 left-4 text-xs font-display text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {shot.label}
      </div>
      {/* Corner expand icon */}
      <div className="absolute top-3 right-3 w-7 h-7 glass-card rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  const prev = () => setLightbox((l) => (l - 1 + screenshots.length) % screenshots.length)
  const next = () => setLightbox((l) => (l + 1) % screenshots.length)

  return (
    <section id="gallery" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#06B6D4] mb-4 px-4 py-1.5 rounded-full border border-[rgba(6,182,212,0.3)] bg-[rgba(6,182,212,0.05)]">
            In-App Experience
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">
            See It in{' '}
            <span style={{ color: '#06B6D4' }} className="glow-text">Action</span>
          </h2>
          <p className="text-[#94A3B8] text-lg mt-6 max-w-xl mx-auto">
            Real screenshots from inside ANATOMIQ VR — as seen through the headset.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="reveal grid grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Large hero shot */}
          <Shot
            shot={screenshots[0]}
            onClick={() => setLightbox(0)}
            className="col-span-2 lg:col-span-2"
            style={{ minHeight: '320px' }}
          />
          {/* Tall right shot */}
          <Shot
            shot={screenshots[1]}
            onClick={() => setLightbox(1)}
            style={{ minHeight: '320px' }}
          />
          {/* Bottom 3 equal */}
          {screenshots.slice(2).map((shot, i) => (
            <Shot
              key={i}
              shot={shot}
              onClick={() => setLightbox(i + 2)}
              style={{ minHeight: '200px' }}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <img
            src={screenshots[lightbox].src}
            alt={screenshots[lightbox].label}
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Nav buttons */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white cursor-pointer hover:text-[#38BDF8] transition-colors"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white cursor-pointer hover:text-[#38BDF8] transition-colors"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-card rounded-full px-4 py-1.5 text-xs text-[#94A3B8] font-display">
            {lightbox + 1} / {screenshots.length}
          </div>

          {/* Close */}
          <button
            className="absolute top-4 right-4 w-10 h-10 glass-card rounded-full flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
