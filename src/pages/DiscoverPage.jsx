import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import {
  Briefcase, Dumbbell, BookOpen, Cpu, Palette, Rocket, Sprout, TrendingUp,
  Users, Search, Check,
} from 'lucide-react'
import CTASection from '../components/CTASection'
import './DiscoverPage.css'

const categories = [
  { name: 'Business & Marketing', Icon: Briefcase, count: '2.4k communities' },
  { name: 'Health & Fitness', Icon: Dumbbell, count: '1.8k communities' },
  { name: 'Education & Courses', Icon: BookOpen, count: '3.1k communities' },
  { name: 'Technology', Icon: Cpu, count: '1.2k communities' },
  { name: 'Creative Arts', Icon: Palette, count: '900 communities' },
  { name: 'Entrepreneurship', Icon: Rocket, count: '1.5k communities' },
  { name: 'Personal Development', Icon: Sprout, count: '2.2k communities' },
  { name: 'Finance & Investing', Icon: TrendingUp, count: '780 communities' },
]

const communities = [
  { name: 'Marketing Mastery Hub', members: '12.4k', category: 'Marketing', Icon: Briefcase, verified: true },
  { name: 'The Fitness Collective', members: '8.7k', category: 'Health', Icon: Dumbbell, verified: true },
  { name: 'Creators Circle', members: '15.2k', category: 'Creative', Icon: Palette, verified: true },
  { name: 'Tech Founders Network', members: '6.1k', category: 'Technology', Icon: Cpu, verified: false },
  { name: 'Wealth Building Academy', members: '9.3k', category: 'Finance', Icon: TrendingUp, verified: true },
  { name: 'Mindful Growth Community', members: '11.5k', category: 'Development', Icon: Sprout, verified: false },
]

export default function DiscoverPage() {
  const { openModal } = useOutletContext()
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState(null)

  const filtered = communities.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = !selectedCat || c.category.toLowerCase().includes(selectedCat.toLowerCase().slice(0, 4))
    return matchSearch && matchCat
  })

  return (
    <div className="discover-page">
      <div className="discover-hero">
        <div className="hero-orb hero-orb-1"></div>
        <div className="container discover-hero-content">
          <p className="section-label reveal">Discover</p>
          <h1 className="section-heading reveal reveal-delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', textAlign: 'center', letterSpacing: '-0.03em' }}>
            Find your community
          </h1>
          <p className="section-subheading reveal reveal-delay-2" style={{ margin: '0 auto', textAlign: 'center' }}>
            Explore thousands of communities across every niche. Find your people.
          </p>
          <div className="discover-search reveal reveal-delay-3">
            <div className="search-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <input
              type="text"
              className="search-input"
              placeholder="Search communities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Categories */}
        <section className="section" style={{ paddingTop: 'var(--space-12)' }}>
          <h2 className="discover-section-title reveal">Browse by category</h2>
          <div className="categories-grid reveal">
            {categories.map(({ name, Icon, count }) => (
              <button
                key={name}
                className={`category-card ${selectedCat === name ? 'active' : ''}`}
                onClick={() => setSelectedCat(selectedCat === name ? null : name)}
              >
                <span className="category-icon"><Icon size={22} strokeWidth={1.5} /></span>
                <div>
                  <div className="category-name">{name}</div>
                  <div className="category-count">{count}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Communities */}
        <section className="section" style={{ paddingTop: 0 }}>
          <h2 className="discover-section-title reveal">
            {selectedCat ? `${selectedCat} communities` : 'Featured communities'}
          </h2>
          {filtered.length === 0 ? (
            <div className="no-results reveal">
              <span className="no-results-icon"><Search size={40} strokeWidth={1.5} /></span>
              <p>No communities found. Try a different search.</p>
            </div>
          ) : (
            <div className="communities-grid reveal">
              {filtered.map((comm) => {
                const AvatarIcon = comm.Icon
                return (
                  <div key={comm.name} className="community-card card">
                    <div className="community-avatar"><AvatarIcon size={24} strokeWidth={1.5} /></div>
                    <div className="community-info">
                      <div className="community-header">
                        <h3 className="community-name">{comm.name}</h3>
                        {comm.verified && (
                          <span className="verified-badge" aria-label="Verified">
                            <Check size={11} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <div className="community-meta">
                        <span className="community-category">{comm.category}</span>
                        <span className="community-members">
                          <Users size={13} strokeWidth={1.75} />
                          {comm.members} members
                        </span>
                      </div>
                      <button className="btn-ghost community-cta" onClick={openModal}>
                        Join community →
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>

      <CTASection />
    </div>
  )
}
