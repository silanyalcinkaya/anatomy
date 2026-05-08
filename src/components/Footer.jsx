const footerLinks = {
  Platform: ['Features', 'Model Library', 'Pathology Suite', 'Assessment Tools', 'Integrations'],
  Institutions: ['Medical Schools', 'Health Sciences', 'Hospital Training', 'Global Programs'],
  Company: ['About', 'Research', 'Press Kit', 'Careers', 'Contact'],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(14,165,233,0.1)] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="animated-border rounded-lg p-[1.5px]">
                <div className="w-9 h-9 bg-[#04020E] rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#38BDF8]" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a7 7 0 110 14A7 7 0 0112 5zm0 2a5 5 0 100 10A5 5 0 0012 7zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
                  </svg>
                </div>
              </div>
              <span className="font-display font-bold text-lg tracking-widest"
                style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ANATOMIQ
              </span>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed mb-6">
              Immersive VR anatomy education for the world's leading medical institutions.
            </p>
            <div className="flex gap-3">
              {['twitter', 'linkedin', 'youtube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-[#64748B] hover:text-[#38BDF8] hover:border-[rgba(14,165,233,0.3)] transition-all duration-200 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    {s === 'twitter' && <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />}
                    {s === 'linkedin' && <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />}
                    {s === 'youtube' && <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-white text-sm mb-5 tracking-wide">{title}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#64748B] text-sm hover:text-[#38BDF8] transition-colors duration-200 cursor-pointer">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-[rgba(14,165,233,0.08)]">
          <p className="text-[#334155] text-xs">
            © 2025 ANATOMIQ VR. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'GDPR Compliance'].map((link) => (
              <a key={link} href="#" className="text-[#334155] text-xs hover:text-[#64748B] transition-colors cursor-pointer">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
