import { Link } from 'react-router-dom'
import { Lock, Shield, BadgeCheck, CreditCard } from 'lucide-react'
import './Footer.css'

const footerLinks = {
  Website: [
    { label: 'Home', to: '/' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Careers', to: '#' },
    { label: 'Affiliate Program', to: '#' },
    { label: 'Partner Program', to: '#' },
  ],
  Community: [
    { label: 'Discussions', to: '/features' },
    { label: 'Courses', to: '/features' },
    { label: 'Events', to: '/features' },
    { label: 'Chat', to: '/features' },
    { label: 'Customization', to: '/features' },
    { label: 'Gamification', to: '/features' },
  ],
  'Grow & Earn': [
    { label: 'Website Builder', to: '/features' },
    { label: 'Email Marketing', to: '/features' },
    { label: 'Payments', to: '/features' },
    { label: 'Analytics', to: '/features' },
    { label: 'Branded App', to: '/branded-app' },
  ],
  'AI & Automation': [
    { label: 'AI Agents', to: '/features' },
    { label: 'AI Copilot', to: '/features' },
    { label: 'AI Workflows', to: '/features' },
    { label: 'Workflows', to: '/features' },
    { label: 'Integrations', to: '/features' },
  ],
  'Learn More': [
    { label: 'Blog', to: '#' },
    { label: 'Customer Stories', to: '#' },
    { label: 'Event Hub', to: '#' },
    { label: 'Community Launch Guide', to: '#' },
    { label: 'ROI Calculator', to: '#' },
    { label: 'Academy', to: '#' },
  ],
  'Get Help': [
    { label: 'Community', to: '#' },
    { label: 'Knowledge Base', to: '#' },
    { label: 'Customer Success', to: '#' },
    { label: 'Payment Migration', to: '#' },
    { label: 'Email Migration', to: '#' },
    { label: 'CWA Experts', to: '#' },
  ],
}

const badges = [
  { label: 'SOC 2\nCertified', Icon: Lock },
  { label: 'GDPR\nCompliant', Icon: Shield },
  { label: 'CCPA\nCompliant', Icon: BadgeCheck },
  { label: 'PCI SAQ\nCompliant', Icon: CreditCard },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          {/* Brand + Social */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">CW</span>
              <span>CloudWise Avenue</span>
            </Link>
            <p className="footer-tagline">The complete community platform</p>
            <div className="footer-social">
              <a href="#" aria-label="X (Twitter)" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.258 5.625L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links grid */}
          <div className="footer-links">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section} className="footer-col">
                <h4 className="footer-col-title">{section}</h4>
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="footer-link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-badges">
            {badges.map(({ label, Icon }) => (
              <div key={label} className="compliance-badge">
                <span className="badge-icon"><Icon size={18} strokeWidth={1.75} /></span>
                <span className="badge-label">{label}</span>
              </div>
            ))}
          </div>
          <div className="footer-legal">
            <span>© 2026 CloudWise Avenue. All rights reserved.</span>
            <div className="legal-links">
              <a href="#" className="legal-link">99.9% Uptime</a>
              <a href="#" className="legal-link">Privacy Policy</a>
              <a href="#" className="legal-link">Terms</a>
              <a href="#" className="legal-link">Cookie Policy</a>
              <a href="#" className="legal-link">Trust & Safety</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
