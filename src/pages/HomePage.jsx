import { useOutletContext } from 'react-router-dom'
import { LayoutGrid, Palette, BarChart3, Radio, Wallet, Bot } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import TrustBar from '../components/TrustBar'
import FeaturesSection from '../components/FeaturesSection'
import FeatureCard from '../components/FeatureCard'
import TestimonialsSection from '../components/TestimonialsSection'
import CTASection from '../components/CTASection'
import { featureDetails } from '../data/features'
import './HomePage.css'

export default function HomePage() {
  const { openModal } = useOutletContext()

  return (
    <div className="home-page">
      <HeroSection />
      <TrustBar />
      <FeaturesSection />

      {/* "Yes, you really can run everything" section */}
      <section className="big-features section">
        <div className="container">
          <div className="text-center reveal">
            <h2 className="section-heading">
              Yes, you really can run everything
              <br />
              <span className="gradient-text">on CloudWise Avenue</span>
            </h2>
            <p className="section-subheading" style={{ margin: '0 auto var(--space-8)' }}>
              The first and last platform you'll ever need.
            </p>
            <button className="btn-primary btn-lg" onClick={openModal}>
              Start free trial
            </button>
          </div>

          <div className="big-features-list">
            {featureDetails.map((detail, i) => (
              <div key={detail.id} className="reveal">
                <FeatureCard detail={detail} reversed={i % 2 !== 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transform section */}
      <section className="transform-section section">
        <div className="container">
          <div className="text-center reveal">
            <h2 className="section-heading">
              Great communities
              <br />
              <span className="gradient-text">transform people</span>
            </h2>
            <p className="section-subheading" style={{ margin: '0 auto var(--space-8)' }}>
              CloudWise Avenue unifies everything you need so you can focus on impact.
            </p>
            <button className="btn-primary btn-lg" onClick={openModal}>
              Start free trial
            </button>
          </div>

          <div className="transform-grid reveal">
            {[
              { Icon: LayoutGrid, text: 'Organize the chaos into one cohesive platform' },
              { Icon: Palette, text: 'Customize to your unique brand, build credibility' },
              { Icon: BarChart3, text: 'Understand your community with analytics' },
              { Icon: Radio, text: 'Engage authentically with live events' },
              { Icon: Wallet, text: 'Drive more revenue with paywalls' },
              { Icon: Bot, text: 'Automate growth with AI agents' },
            ].map(({ Icon, text }, i) => (
              <div key={i} className="transform-card card">
                <span className="transform-icon"><Icon size={28} strokeWidth={1.5} /></span>
                <p className="transform-text">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <CTASection />
    </div>
  )
}
