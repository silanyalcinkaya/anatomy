import { Component, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trailer from './components/Trailer'
import Problem from './components/Problem'
import Solution from './components/Solution'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import ModelShowcase from './components/ModelShowcase'
import Gallery from './components/Gallery'
import Statistics from './components/Statistics'
import Audience from './components/Audience'
import CTA from './components/CTA'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ background: '#04020E', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <div style={{ border: '1px solid rgba(244,63,94,0.3)', background: 'rgba(244,63,94,0.05)', borderRadius: '1rem', padding: '2rem', maxWidth: '600px', color: '#F1F5F9' }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#F43F5E', marginBottom: '1rem' }}>Render Error</h2>
            <pre style={{ fontSize: '0.75rem', color: '#94A3B8', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {this.state.error?.message}
            </pre>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

function ScrollReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    reveals.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('visible'),
      })
    })
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])
  return null
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="relative min-h-screen overflow-x-hidden" style={{ background: '#04020E' }}>
        <ScrollReveal />
        <Navbar />
        <Hero />
        <Trailer />
        <Problem />
        <Solution />
        <HowItWorks />
        <Features />
        <ModelShowcase />
        <Gallery />
        <Statistics />
        <Audience />
        <CTA />
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
