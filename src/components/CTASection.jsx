import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import './CTASection.css'

export default function CTASection() {
  const [email, setEmail] = useState('')
  const { openModal } = useOutletContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    openModal()
  }

  return (
    <section className="cta-section">
      <div className="cta-orb cta-orb-1"></div>
      <div className="cta-orb cta-orb-2"></div>
      <div className="container">
        <div className="cta-content reveal">


          <h2 className="cta-heading">
            Join thousands and build your home on
            <br />
            <span className="gradient-text">CloudWise Avenue</span> today
          </h2>

          <form className="cta-form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="hero-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email"
            />
            <button type="submit" className="btn-primary btn-lg">
              Start for free →
            </button>
          </form>

          <p className="cta-hint">14 days free · No credit card required · Cancel anytime</p>
        </div>
      </div>
    </section>
  )
}
