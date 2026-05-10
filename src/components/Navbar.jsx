import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Smartphone, Bot, CreditCard, Compass, BookOpen, GraduationCap } from 'lucide-react'
import './Navbar.css'

export default function Navbar({ onCTAClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [productOpen, setProductOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const { pathname } = useLocation()
  const productRef = useRef(null)
  const resourcesRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close all dropdowns on route change
  useEffect(() => {
    setMenuOpen(false)
    setProductOpen(false)
    setResourcesOpen(false)
  }, [pathname])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (productRef.current && !productRef.current.contains(e.target)) {
        setProductOpen(false)
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target)) {
        setResourcesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleProduct = () => {
    setProductOpen((prev) => !prev)
    setResourcesOpen(false)
  }

  const toggleResources = () => {
    setResourcesOpen((prev) => !prev)
    setProductOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Text-only Logo */}
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">CW</span>
          <span className="navbar-logo-text">CloudWise Avenue</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-nav">
          {/* Product dropdown — click based */}
          <div className="nav-dropdown-wrapper" ref={productRef}>
            <button
              className={`nav-link nav-link-dropdown ${productOpen ? 'active' : ''}`}
              onClick={toggleProduct}
              aria-expanded={productOpen}
            >
              Product
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
                className={`chevron ${productOpen ? 'open' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            {productOpen && (
              <div className="dropdown-menu">
                <Link to="/features" className="dropdown-item" onClick={() => setProductOpen(false)}>
                  <span className="dropdown-icon"><Sparkles size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">All Features</div>
                    <div className="dropdown-item-desc">Community, courses, events & more</div>
                  </div>
                </Link>
                <Link to="/branded-app" className="dropdown-item" onClick={() => setProductOpen(false)}>
                  <span className="dropdown-icon"><Smartphone size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">Branded App</div>
                    <div className="dropdown-item-desc">Your own iOS & Android app</div>
                  </div>
                </Link>
                <Link to="/features" className="dropdown-item" onClick={() => setProductOpen(false)}>
                  <span className="dropdown-icon"><Bot size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">AI Agents</div>
                    <div className="dropdown-item-desc">Always-on AI for your community</div>
                  </div>
                </Link>
                <Link to="/features" className="dropdown-item" onClick={() => setProductOpen(false)}>
                  <span className="dropdown-icon"><CreditCard size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">Payments</div>
                    <div className="dropdown-item-desc">Built-in checkout and subscriptions</div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Resources dropdown — click based */}
          <div className="nav-dropdown-wrapper" ref={resourcesRef}>
            <button
              className={`nav-link nav-link-dropdown ${resourcesOpen ? 'active' : ''}`}
              onClick={toggleResources}
              aria-expanded={resourcesOpen}
            >
              Resources
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
                className={`chevron ${resourcesOpen ? 'open' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            {resourcesOpen && (
              <div className="dropdown-menu">
                <Link to="/discover" className="dropdown-item" onClick={() => setResourcesOpen(false)}>
                  <span className="dropdown-icon"><Compass size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">Discover</div>
                    <div className="dropdown-item-desc">Explore top communities</div>
                  </div>
                </Link>
                <a href="#" className="dropdown-item" onClick={() => setResourcesOpen(false)}>
                  <span className="dropdown-icon"><BookOpen size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">Blog</div>
                    <div className="dropdown-item-desc">Tips, stories, and guides</div>
                  </div>
                </a>
                <a href="#" className="dropdown-item" onClick={() => setResourcesOpen(false)}>
                  <span className="dropdown-icon"><GraduationCap size={18} strokeWidth={1.75} /></span>
                  <div>
                    <div className="dropdown-item-title">Academy</div>
                    <div className="dropdown-item-desc">Learn community building</div>
                  </div>
                </a>
              </div>
            )}
          </div>

          <Link to="/pricing" className="nav-link">Pricing</Link>
        </nav>

        {/* Desktop CTA */}
        <div className="navbar-actions">
          <button className="nav-link nav-login" onClick={onCTAClick}>Log in</button>
          <button className="btn-primary btn-sm" onClick={onCTAClick}>Start free trial</button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          <Link to="/features" className="mobile-nav-link">Product</Link>
          <Link to="/branded-app" className="mobile-nav-link">Branded App</Link>
          <Link to="/discover" className="mobile-nav-link">Discover</Link>
          <Link to="/pricing" className="mobile-nav-link">Pricing</Link>
          <div className="mobile-nav-divider"></div>
          <button className="mobile-nav-link" onClick={() => { setMenuOpen(false); onCTAClick() }}>Log in</button>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setMenuOpen(false); onCTAClick() }}>
            Start free trial
          </button>
        </div>
      </div>
    </header>
  )
}
