import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import CTASection from '../components/CTASection'
import './PricingPage.css'

const plans = [
  {
    name: 'Basic',
    monthlyPrice: 4099,
    yearlyPrice: 3299,
    description: 'Perfect for getting started with your community.',
    cta: 'Start free trial',
    features: [
      '1 community',
      'Up to 1,000 members',
      'Unlimited courses',
      'Unlimited events',
      'Email support',
      'Basic analytics',
      'Community discussions',
      'File sharing',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    monthlyPrice: 8299,
    yearlyPrice: 6599,
    description: 'For serious community builders ready to scale.',
    cta: 'Start free trial',
    badge: 'Most Popular',
    features: [
      'Everything in Basic',
      'Up to 10,000 members',
      'Custom domain',
      'Advanced analytics',
      'Email marketing hub',
      'AI agents (5 agents)',
      'Gamification & leaderboards',
      'Branded checkout',
      'Priority support',
    ],
    highlighted: true,
  },
  {
    name: 'Business',
    monthlyPrice: 18299,
    yearlyPrice: 14999,
    description: 'For teams and enterprises building at scale.',
    cta: 'Start free trial',
    features: [
      'Everything in Professional',
      'Unlimited members',
      'Branded mobile app',
      'White-label experience',
      'Advanced AI agents (unlimited)',
      'API & headless access',
      'SSO integration',
      'Dedicated success manager',
      'SLA & uptime guarantee',
    ],
    highlighted: false,
  },
]

const faqs = [
  {
    q: 'Is there a free trial?',
    a: 'Yes! All plans come with a 14-day free trial. No credit card required.',
  },
  {
    q: 'Can I change plans later?',
    a: 'Absolutely. You can upgrade or downgrade your plan at any time from your settings.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.',
  },
  {
    q: 'Is there a setup fee?',
    a: 'No setup fees, ever. You only pay the monthly or annual subscription price.',
  },
  {
    q: 'What happens when my trial ends?',
    a: 'When your trial ends, you\'ll be prompted to choose a plan. Your data is always safe.',
  },
]

export default function PricingPage() {
  const { openModal } = useOutletContext()
  const [yearly, setYearly] = useState(true)
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="pricing-page">
      <div className="pricing-hero">
        <div className="hero-orb hero-orb-1"></div>
        <div className="container pricing-hero-content">
          <p className="section-label reveal">Simple, transparent pricing</p>
          <h1 className="section-heading reveal reveal-delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
            Invest in your community,<br />
            <span className="gradient-text">see real returns</span>
          </h1>
          <p className="section-subheading reveal reveal-delay-2" style={{ margin: '0 auto', textAlign: 'center' }}>
            Start free. Upgrade when you're ready.
          </p>

          <div className="billing-toggle reveal reveal-delay-3">
            <button
              className={`toggle-btn ${!yearly ? 'active' : ''}`}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <button
              className={`toggle-btn ${yearly ? 'active' : ''}`}
              onClick={() => setYearly(true)}
            >
              Yearly
              <span className="save-badge">Save 20%</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="pricing-grid reveal">
          {plans.map((plan) => (
            <div key={plan.name} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
              {plan.badge && (
                <div className="plan-badge">{plan.badge}</div>
              )}
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.description}</p>
              </div>
              <div className="plan-price">
                <span className="price-currency">₹</span>
                <span className="price-amount">{(yearly ? plan.yearlyPrice : plan.monthlyPrice).toLocaleString('en-IN')}</span>
                <span className="price-period">/mo</span>
              </div>
              {yearly && (
                <p className="price-billed">Billed annually (₹{((yearly ? plan.yearlyPrice : plan.monthlyPrice) * 12).toLocaleString('en-IN')}/yr)</p>
              )}
              <button
                className={plan.highlighted ? 'btn-primary btn-lg plan-cta' : 'btn-ghost btn-lg plan-cta'}
                onClick={openModal}
              >
                {plan.cta}
              </button>
              <ul className="plan-features">
                {plan.features.map((f, i) => (
                  <li key={i} className="plan-feature">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={plan.highlighted ? '#a78bfa' : '#7c5cff'} strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Enterprise */}
        <div className="enterprise-banner reveal">
          <div className="enterprise-text">
            <h3 className="enterprise-title">Need something custom?</h3>
            <p className="enterprise-desc">Enterprise plans available for large organizations. Custom pricing, dedicated infrastructure, and white-glove support.</p>
          </div>
          <button className="btn-ghost btn-lg" onClick={openModal}>Contact Sales →</button>
        </div>

        {/* FAQ */}
        <div className="faq-section reveal">
          <h2 className="section-heading" style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            Frequently asked questions
          </h2>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="faq-chevron">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                {openFaq === i && (
                  <p className="faq-answer">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  )
}
