import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import './HeroSection.css'

const ROTATING_WORDS = [
  'community platform',
  'Website & app builder',
  'AI automation services',
  'Service Integration',
  'AI workflow',
  'Finance API development',
  'Digital & Email Marketing',
]

export default function HeroSection() {
  const [email, setEmail] = useState('')
  const { openModal } = useOutletContext()

  // Rotating text state
  const [wordIndex, setWordIndex] = useState(0)
  const [animState, setAnimState] = useState('visible') // 'visible' | 'exit' | 'enter'

  useEffect(() => {
    const VISIBLE_MS = 2400   // how long each phrase stays fully visible
    const EXIT_MS   = 350     // fade-out + slide-up duration
    const ENTER_MS  = 350     // fade-in + slide-up duration

    let exitTimer, enterTimer, nextTimer

    const cycle = () => {
      // 1. trigger exit animation
      setAnimState('exit')

      exitTimer = setTimeout(() => {
        // 2. swap word while invisible
        setWordIndex((i) => (i + 1) % ROTATING_WORDS.length)
        setAnimState('enter')

        enterTimer = setTimeout(() => {
          // 3. settle to fully visible
          setAnimState('visible')

          nextTimer = setTimeout(cycle, VISIBLE_MS)
        }, ENTER_MS)
      }, EXIT_MS)
    }

    const start = setTimeout(cycle, VISIBLE_MS)

    return () => {
      clearTimeout(start)
      clearTimeout(exitTimer)
      clearTimeout(enterTimer)
      clearTimeout(nextTimer)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    openModal()
  }

  return (
    <section className="hero">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>

      <div className="container hero-container">
        {/* Badge */}
        <div className="hero-badge reveal">
          <span className="badge-dot"></span>
          The AI-powered community platform
        </div>

        {/* Heading with rotating text */}
        <h1 className="hero-heading reveal reveal-delay-1">
          The complete
          <br />
          <span className={`gradient-text hero-rotating-text anim-${animState}`}>
            {ROTATING_WORDS[wordIndex]}
          </span>
        </h1>

        {/* Subheading */}
        <p className="hero-sub reveal reveal-delay-2">
          Build a home for your community, events, and courses —<br className="hero-br" />
          all under your own brand.
        </p>

        {/* CTA Form */}
        <form className="hero-form reveal reveal-delay-3" onSubmit={handleSubmit}>
          <input
            type="email"
            className="hero-input"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
          />
          <button type="submit" className="btn-primary btn-lg hero-cta">
            Start for free
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </form>

        <p className="hero-hint reveal reveal-delay-4">14 days free · No credit card required</p>

        {/* Dashboard image */}
        <div className="hero-image-wrapper reveal">
          <div className="hero-image-glow"></div>
          <img
            src="/images/hero-dashboard.png"
            alt="CloudWise Avenue platform dashboard"
            className="hero-image"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}
