import { useState, useEffect } from 'react'

const navLinks = ['Problem', 'Solution', 'Features', 'Models', 'Gallery', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#04020E]/90 backdrop-blur-xl border-b border-[rgba(14,165,233,0.2)] py-3'
          : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-lg animated-border p-[2px]">
              <div className="w-full h-full bg-[#04020E] rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#38BDF8]" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a7 7 0 110 14A7 7 0 0112 5zm0 2a5 5 0 100 10A5 5 0 0012 7zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
                </svg>
              </div>
            </div>
          </div>
          <span
            className="font-display font-bold text-xl tracking-widest"
            style={{
              background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ANATOMIQ
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-[#94A3B8] hover:text-[#38BDF8] transition-colors duration-200 cursor-pointer tracking-wide uppercase"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="neon-btn px-5 py-2 rounded-lg border border-[rgba(14,165,233,0.4)] text-[#38BDF8] text-sm font-semibold tracking-wide cursor-pointer"
          >
            Get Demo
          </a>
        </div>

        {/* Mobile menu btn */}
        <button
          className="md:hidden cursor-pointer text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass-card mx-4 mt-2 rounded-xl p-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors py-2 cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
