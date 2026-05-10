import { Users, MessageSquare, ClipboardList, Calendar, Radio, GraduationCap, Bot, Mail, CreditCard, Globe } from 'lucide-react'
import { features } from '../data/features'
import FeatureCard from '../components/FeatureCard'
import { featureDetails } from '../data/features'
import CTASection from '../components/CTASection'
import './FeaturesPage.css'

const featureIconMap = {
  community: Users,
  chat: MessageSquare,
  crm: ClipboardList,
  events: Calendar,
  live: Radio,
  courses: GraduationCap,
  ai: Bot,
  email: Mail,
  payments: CreditCard,
  website: Globe,
}

export default function FeaturesPage() {
  return (
    <div className="features-page">
      <div className="features-page-hero">
        <div className="hero-orb hero-orb-1"></div>
        <div className="container features-hero-content">
          <p className="section-label reveal">Complete platform</p>
          <h1 className="section-heading reveal reveal-delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em', textAlign: 'center' }}>
            Everything you need to build
            <br />
            <span className="gradient-text">a thriving community</span>
          </h1>
          <p className="section-subheading reveal reveal-delay-2" style={{ margin: '0 auto', textAlign: 'center' }}>
            From community to courses, events to email — CloudWise Avenue is the only platform you'll ever need.
          </p>
        </div>
      </div>

      {/* Feature overview grid */}
      <section className="section">
        <div className="container">
          <div className="features-overview-grid reveal">
            {features.map((f) => {
              const Icon = featureIconMap[f.id]
              return (
                <div key={f.id} className="feature-overview-card card">
                  <div className="feature-overview-icon">
                    {Icon && <Icon size={24} strokeWidth={1.5} />}
                  </div>
                  <h3 className="feature-overview-name">{f.label}</h3>
                  <p className="feature-overview-desc">{f.heading}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Detailed feature cards */}
      <section className="section" style={{ background: 'var(--bg-secondary)', paddingTop: 0 }}>
        <div className="container">
          {featureDetails.map((detail, i) => (
            <div key={detail.id} className="reveal">
              <FeatureCard detail={detail} reversed={i % 2 !== 0} />
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  )
}
