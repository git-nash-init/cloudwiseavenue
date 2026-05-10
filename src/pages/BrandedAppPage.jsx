import { useOutletContext } from 'react-router-dom'
import { Smartphone, Bell, Store, Palette, Wallet, Zap } from 'lucide-react'
import CTASection from '../components/CTASection'
import './BrandedAppPage.css'

const appFeatures = [
  { Icon: Smartphone, title: 'Fully Native Experience', desc: 'Built natively for iOS and Android — not a wrapped web app.' },
  { Icon: Bell, title: 'Push Notifications', desc: 'Keep members engaged with rich, targeted push notifications.' },
  { Icon: Store, title: 'App Store Listed', desc: 'Get discovered on Apple App Store and Google Play Store.' },
  { Icon: Palette, title: 'Your Brand, Fully Custom', desc: 'Your logo, colors, name — no CloudWise Avenue branding.' },
  { Icon: Wallet, title: 'Charge a Premium', desc: 'Command higher prices with a polished, professional app.' },
  { Icon: Zap, title: 'Launch in Days', desc: 'We handle App Store submission. You go live in days.' },
]

export default function BrandedAppPage() {
  const { openModal } = useOutletContext()

  return (
    <div className="branded-app-page">
      <div className="app-hero">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="container app-hero-content">
          <p className="section-label reveal">Branded App</p>
          <h1 className="section-heading reveal reveal-delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em', textAlign: 'center' }}>
            Your community.
            <br />
            <span className="gradient-text">Your app. Your brand.</span>
          </h1>
          <p className="section-subheading reveal reveal-delay-2" style={{ margin: '0 auto', textAlign: 'center' }}>
            Earn more by launching your own branded iOS and Android app — powered by CloudWise Avenue.
          </p>
          <div className="app-ctas reveal reveal-delay-3">
            <button className="btn-primary btn-lg" onClick={openModal}>Start free trial</button>
            <button className="btn-ghost btn-lg" onClick={openModal}>Learn more</button>
          </div>
        </div>
      </div>

      {/* App mockup */}
      <section className="section">
        <div className="container">
          <div className="app-mockup-section reveal">
            <div className="app-mockup-image">
              <img src="/images/branded-app.png" alt="CloudWise Avenue branded mobile app" />
            </div>
            <div className="app-mockup-content">
              <h2 className="section-heading">
                A mobile app that's
                <br />
                <span className="gradient-text">100% yours</span>
              </h2>
              <p className="section-subheading">
                Increase brand visibility, build trust, and create a direct line to your members with your own mobile app.
              </p>
              <ul className="app-feature-list">
                {appFeatures.slice(0, 3).map(({ Icon, title, desc }) => (
                  <li key={title} className="app-feature-item">
                    <span className="app-feature-icon"><Icon size={22} strokeWidth={1.5} /></span>
                    <div>
                      <div className="app-feature-title">{title}</div>
                      <div className="app-feature-desc">{desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center reveal">
            <h2 className="section-heading">Everything you need in a branded app</h2>
          </div>
          <div className="app-features-grid reveal">
            {appFeatures.map(({ Icon, title, desc }) => (
              <div key={title} className="card app-feat-card">
                <span className="app-feat-icon"><Icon size={26} strokeWidth={1.5} /></span>
                <h3 className="app-feat-title">{title}</h3>
                <p className="app-feat-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
