import './TrustBar.css'

const logos = [
  { name: 'Artisan Labs', abbr: 'AL' },
  { name: 'Nova Community', abbr: 'NC' },
  { name: 'Sphere Hub', abbr: 'SH' },
  { name: 'Peak Academy', abbr: 'PA' },
  { name: 'Vibe Network', abbr: 'VN' },
  { name: 'Zenith Club', abbr: 'ZC' },
  { name: 'Crest Group', abbr: 'CG' },
  { name: 'Luminary Co', abbr: 'LC' },
]

export default function TrustBar() {
  return (
    <section className="trust-bar">
      <p className="trust-label">Trusted by the world's top communities</p>
      <div className="trust-carousel-wrapper">
        <div className="trust-gradient-left"></div>
        <div className="trust-carousel">
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="trust-logo">
              <div className="trust-logo-icon">{logo.abbr}</div>
              <span className="trust-logo-name">{logo.name}</span>
            </div>
          ))}
        </div>
        <div className="trust-gradient-right"></div>
      </div>
    </section>
  )
}
