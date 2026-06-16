import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, Globe } from 'lucide-react'

const translations = {
  it: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Servizi', href: '#services' },
      { label: 'Chi Siamo', href: '#about' },
      { label: 'Specialisti', href: '#team' },
      { label: 'Recensioni', href: '#reviews' },
    ],
    cta: 'Prenota Ora',
    phoneLabel: '+39 02 8412 5678',
  },
  en: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Services', href: '#services' },
      { label: 'About Us', href: '#about' },
      { label: 'Specialists', href: '#team' },
      { label: 'Reviews', href: '#reviews' },
    ],
    cta: 'Book Now',
    phoneLabel: '+39 02 8412 5678',
  }
}

export default function Navbar({ lang, onLanguageChange }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const t = translations[lang] || translations.it

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const offset = 80
      const y = el.getBoundingClientRect().top + window.pageYOffset - offset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const toggleLanguage = () => {
    const nextLang = lang === 'it' ? 'en' : 'it'
    onLanguageChange(nextLang)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-nav'
            : 'bg-white'
        }`}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-[72px] px-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2.5 group" onClick={(e) => handleNavClick(e, '#home')}>
              <div className="w-9 h-9 bg-primary-500 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C9.5 2 7 4 7 7.5c0 2 .8 3.7 2 4.8V20a2 2 0 002 2h2a2 2 0 002-2v-7.7c1.2-1.1 2-2.8 2-4.8C17 4 14.5 2 12 2z" fill="white" fillOpacity="0.95"/>
                  <circle cx="10.5" cy="7.5" r="1" fill="#1E88E5"/>
                  <circle cx="13.5" cy="7.5" r="1" fill="#1E88E5"/>
                </svg>
              </div>
              <span className="font-heading font-bold text-xl text-secondary-900 tracking-tight">
                Appoint<span className="text-primary-500">Mint</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {t.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-2 text-[15px] font-medium text-secondary-600 hover:text-primary-500 transition-colors duration-200 rounded-lg hover:bg-primary-50/50 font-body"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop Right */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+390284125678"
                className="flex items-center gap-2 text-secondary-600 hover:text-primary-500 transition-colors duration-200 font-body"
              >
                <Phone size={16} strokeWidth={2} />
                <span className="text-[15px] font-medium">{t.phoneLabel}</span>
              </a>
              
              {/* Language Switcher pill */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold text-secondary-700 hover:text-primary-500 border border-border hover:border-primary-500 transition-all rounded-btn font-heading bg-white"
              >
                <Globe size={14} />
                <span className="uppercase">{lang === 'it' ? 'English' : 'Italiano'}</span>
              </button>

              <a
                href="#booking"
                onClick={(e) => handleNavClick(e, '#booking')}
                className="btn-primary !py-2.5 !px-5 !text-sm"
              >
                {t.cta}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-secondary-700 hover:text-primary-500 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-secondary-900/20 mobile-menu-overlay lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-white shadow-2xl lg:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-5 border-b border-border">
                  <span className="font-heading font-bold text-lg text-secondary-900">
                    Appoint<span className="text-primary-500">Mint</span>
                  </span>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1.5 text-secondary-500 hover:text-secondary-700"
                  >
                    <X size={20} />
                  </button>
                </div>
                <nav className="flex-1 py-4 px-3">
                  {t.links.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center px-4 py-3 text-[15px] font-medium text-secondary-700 hover:text-primary-500 hover:bg-primary-50/50 rounded-lg transition-colors font-body"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
                <div className="p-5 border-t border-border space-y-3">
                  <button
                    onClick={() => {
                      toggleLanguage()
                    }}
                    className="flex items-center justify-center gap-2 py-3 border border-border hover:border-primary-500 hover:text-primary-500 rounded-btn w-full font-heading font-semibold text-sm transition-all text-secondary-700"
                  >
                    <Globe size={16} />
                    <span className="uppercase">{lang === 'it' ? 'English' : 'Italiano'}</span>
                  </button>
                  <a
                    href="tel:+390284125678"
                    className="flex items-center justify-center gap-2 py-3 text-secondary-600 font-medium text-sm font-body"
                  >
                    <Phone size={16} />
                    {t.phoneLabel}
                  </a>
                  <a
                    href="#booking"
                    onClick={(e) => handleNavClick(e, '#booking')}
                    className="btn-primary w-full text-center"
                  >
                    {t.cta}
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
