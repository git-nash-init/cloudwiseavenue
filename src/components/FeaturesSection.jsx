import { useState } from 'react'
import { features } from '../data/features'
import './FeaturesSection.css'

export default function FeaturesSection() {
  const [active, setActive] = useState(features[0].id)

  const activeFeature = features.find((f) => f.id === active)

  return (
    <section className="features-section section">
      <div className="container">
        <div className="text-center reveal">
          <p className="section-label">Where all-in-one meets best-in-class</p>
          <h2 className="section-heading">
            You don't need another tool.<br />
            You need a platform to power your vision.
          </h2>
        </div>

        {/* Tab bar */}
        <div className="features-tabs reveal">
          <div className="features-tabs-scroll">
            {features.map((f) => (
              <button
                key={f.id}
                className={`feature-tab ${active === f.id ? 'active' : ''}`}
                onClick={() => setActive(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feature content */}
        <div className="feature-content reveal">
          <div className="feature-info">
            <h3 className="feature-content-heading">{activeFeature.heading}</h3>
            <ul className="feature-bullets">
              {activeFeature.bullets.map((b, i) => (
                <li key={i} className="feature-bullet">
                  <span className="bullet-check">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="feature-image-box">
            <img
              key={active}
              src={activeFeature.image}
              alt={activeFeature.label}
              className="feature-screenshot"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
