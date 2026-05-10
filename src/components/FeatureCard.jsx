import { useState } from 'react'
import { featureDetails } from '../data/features'
import './FeatureCard.css'

export default function FeatureCard({ detail, reversed }) {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className={`feature-card ${reversed ? 'reversed' : ''}`}>
      <div className="feature-card-content">
        <p className="section-label">{detail.heading}</p>
        <h3 className="feature-card-heading">{detail.subheading}</h3>

        {/* Subtabs */}
        <div className="feature-card-tabs">
          {detail.tabs.map((tab, i) => (
            <button
              key={i}
              className={`feature-card-tab ${activeTab === i ? 'active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bullets */}
        <ul className="feature-card-bullets">
          {detail.bullets.map((b, i) => (
            <li key={i} className="feature-card-bullet">
              <span className="bullet-check">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>
              {b}
            </li>
          ))}
        </ul>

        {/* Quote */}
        <blockquote className="feature-card-quote">
          <p>{detail.quote}</p>
          <footer className="quote-author">
            <img src={detail.quoteAvatar} alt={detail.quoteAuthor} className="quote-avatar" />
            <div>
              <div className="quote-name">{detail.quoteAuthor}</div>
              <div className="quote-title">{detail.quoteTitle}</div>
            </div>
          </footer>
        </blockquote>
      </div>

      <div className="feature-card-image">
        <img src={detail.image} alt={detail.heading} />
      </div>
    </div>
  )
}
