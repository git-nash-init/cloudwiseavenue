import { testimonials } from '../data/testimonials'
import './TestimonialsSection.css'

export default function TestimonialsSection() {
  const featured = testimonials.filter((t) => t.featured)

  return (
    <section className="testimonials-section section">
      <div className="container">
        <div className="text-center reveal">
          <p className="section-label">Built for pros. Chosen by the best.</p>
          <h2 className="section-heading">Loved by the best</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Recognized as a G2 Leader, CloudWise Avenue is where the best go to build.
          </p>
        </div>

        <div className="testimonials-grid reveal">
          {featured.map((t) => (
            <div key={t.id} className="testimonial-card card">
              <div className="testimonial-stars">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                  </svg>
                ))}
              </div>
              <blockquote className="testimonial-quote">"{t.quote}"</blockquote>
              <div className="testimonial-author">
                <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-title">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* G2 recognition */}
        <div className="g2-strip reveal">
          <div className="g2-badges">
            {['Leader', 'Best Support', 'Easiest Setup', 'Highest Rated', 'Most Popular'].map((badge) => (
              <div key={badge} className="g2-badge">
                <div className="g2-badge-icon">G2</div>
                <div className="g2-badge-text">
                  <div className="g2-badge-label">{badge}</div>
                  <div className="g2-badge-sub">2025</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
