import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/WhatsApp_Image_2026-06-03_at_2.13.09_PM-removebg-preview.png'

const navLinks = [
  { label: 'Home', to: '/', isHash: false },
  { label: 'About', to: '/about', isHash: false },
  { label: 'Products', to: '/products', isHash: false },
  { label: 'FAQ', to: '/faq', isHash: false },
  { label: 'Contact', to: '/', hash: 'contact', isHash: true },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleContactClick = (e, closeMobile = false) => {
    e.preventDefault()
    if (closeMobile) setMobileOpen(false)
    navigate('/')
    setTimeout(() => {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 150)
  }
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-cream/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
            <img
              src={logo}
              alt="InstaCook Spices"
              className="h-16 md:h-20 w-auto object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) =>
              link.isHash ? (
                <a
                  key={link.label}
                  href="#contact"
                  onClick={handleContactClick}
                  className="text-sm font-semibold transition-colors duration-200 pb-1 border-b-2 border-transparent hover:text-brand-red hover:border-brand-red/50"
                  style={{ color: scrolled ? '#1A0A00' : 'white', fontFamily: '"Outfit", sans-serif' }}
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-semibold transition-colors duration-200 pb-1 border-b-2 ${
                      isActive
                        ? 'text-brand-red border-brand-red'
                        : 'border-transparent hover:text-brand-red hover:border-brand-red/50'
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? '#E8231A' : scrolled ? '#1A0A00' : 'white',
                    fontFamily: '"Outfit", sans-serif',
                  })}
                >
                  {link.label}
                </NavLink>
              )
            )}
            <a
              href="https://wa.me/2348183128429"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 rounded-full text-sm font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg focus:outline-none"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
                style={{ backgroundColor: scrolled ? '#1A0A00' : 'white' }}
              />
              <span
                className={`block h-0.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
                style={{ backgroundColor: scrolled ? '#1A0A00' : 'white' }}
              />
              <span
                className={`block h-0.5 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
                style={{ backgroundColor: scrolled ? '#1A0A00' : 'white' }}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-brand-cream border-t border-brand-cream-dark overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) =>
                link.isHash ? (
                  <a
                    key={link.label}
                    href="#contact"
                    onClick={(e) => handleContactClick(e, true)}
                    className="text-base font-semibold py-2 border-b border-brand-cream-dark text-brand-dark"
                    style={{ fontFamily: '"Outfit", sans-serif' }}
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-semibold py-2 border-b border-brand-cream-dark ${
                        isActive ? 'text-brand-red' : 'text-brand-dark'
                      }`
                    }
                    style={{ fontFamily: '"Outfit", sans-serif' }}
                  >
                    {link.label}
                  </NavLink>
                )
              )}
              <a
                href="https://wa.me/2348183128429"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-3 rounded-full text-sm font-bold text-white mt-2"
                style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
