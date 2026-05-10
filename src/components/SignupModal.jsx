import { useState } from 'react'
import { Check } from 'lucide-react'
import './SignupModal.css'

export default function SignupModal({ onClose }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email required'
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    setErrors({})
    // Simulate async signup
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSuccess(true)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {success ? (
          <div className="modal-success">
            <div className="success-icon" aria-hidden="true">
              <Check size={32} strokeWidth={2.5} />
            </div>
            <h2 className="modal-title">Welcome to CloudWise Avenue!</h2>
            <p className="modal-subtitle">Your free trial has started. Check your email to verify your account.</p>
            <button className="btn-primary btn-lg" onClick={onClose} style={{ marginTop: 24, width: '100%' }}>
              Get Started
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header">
            <div className="modal-logo-text">CW</div>
            <h2 className="modal-title">Start your free trial</h2>
            <p className="modal-subtitle">14 days free. No credit card required.</p>
          </div>

            <form className="modal-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="signup-name" className="form-label">Full name</label>
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="signup-email" className="form-label">Email address</label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="signup-password" className="form-label">Password</label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Minimum 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <button
                type="submit"
                className={`btn-primary btn-lg modal-submit ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <span className="spinner"></span>
                ) : (
                  'Create free account'
                )}
              </button>
            </form>

            <p className="modal-terms">
              By signing up, you agree to our{' '}
              <a href="#" className="modal-link">Terms of Service</a> and{' '}
              <a href="#" className="modal-link">Privacy Policy</a>.
            </p>

            <div className="modal-divider">
              <span>Already have an account?</span>
            </div>

            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'center' }} onClick={onClose}>
              Log in instead
            </button>
          </>
        )}
      </div>
    </div>
  )
}
