import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SignupModal from './components/SignupModal'
import { useState } from 'react'

export default function App() {
  const [showModal, setShowModal] = useState(false)
  const { pathname } = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    const revealEls = document.querySelectorAll('.reveal')
    revealEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <Navbar onCTAClick={() => setShowModal(true)} />
      <main>
        <Outlet context={{ openModal: () => setShowModal(true) }} />
      </main>
      <Footer />
      {showModal && <SignupModal onClose={() => setShowModal(false)} />}
    </>
  )
}
