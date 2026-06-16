import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Users, Zap, ShieldCheck, ArrowRight } from 'lucide-react'
import heroDentist from '../assets/hero-dentist.png'

const translations = {
  it: {
    badge: 'Clinica Dentistica Premium a Milano',
    titleStart: 'Cure Dentistiche Di ',
    titleMid: 'Eccellenza',
    titleEnd: ' Per Un ',
    titleLast: 'Sorriso',
    titleRadiant: ' Radioso',
    description: 'Vivi un\'esperienza odontoiatrica esclusiva con tecnologie diagnostiche 3D avanzate e un team di specialisti dedicati alla salute orale e all\'estetica del tuo sorriso.',
    btnPrimary: 'Prenota Ora',
    btnSecondary: 'Chiama in Studio',
    stats: [
      { value: '5000+', label: 'Pazienti Felici' },
      { value: '15+', label: 'Anni di Esperienza' },
      { value: '100%', label: 'Tecnologia Avanzata' },
    ],
    floatingBadgeTitle: 'Studio Certificato',
    floatingBadgeDesc: 'Standard di Eccellenza',
    ratingBadgeText: 'Recensioni Google'
  },
  en: {
    badge: 'Premium Dental Clinic in Milan',
    titleStart: 'Premium Dental Care For A ',
    titleMid: 'Healthy',
    titleEnd: ' And ',
    titleLast: 'Confident',
    titleRadiant: ' Smile',
    description: 'Experience world-class dental care with cutting-edge 3D diagnostic technology and a compassionate team dedicated to your oral health and beautiful smile.',
    btnPrimary: 'Book Now',
    btnSecondary: 'Call Clinic',
    stats: [
      { value: '5000+', label: 'Happy Patients' },
      { value: '15+', label: 'Years Experience' },
      { value: '100%', label: 'Modern Technology' },
    ],
    floatingBadgeTitle: 'Certified Clinic',
    floatingBadgeDesc: 'Excellence Standards',
    ratingBadgeText: 'Google Reviews'
  }
}

export default function Hero({ lang }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const t = translations[lang] || translations.it

  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) {
      const offset = 80
      const y = el.getBoundingClientRect().top + window.pageYOffset - offset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <section id="home" ref={ref} className="relative bg-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-primary-50/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-accent-50/30 rounded-full blur-3xl" />
      </div>

      <div className="relative container-main pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 rounded-full mb-6"
            >
              <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
              <span className="text-primary-600 text-sm font-medium font-body">{t.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] font-bold text-secondary-900 leading-[1.12] font-heading mb-6"
            >
              {t.titleStart}
              <span className="text-primary-500">{t.titleMid}</span>
              {t.titleEnd}
              <span className="text-primary-500">{t.titleLast}</span>
              {t.titleRadiant}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-secondary-500 leading-relaxed mb-8 font-body"
            >
              {t.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button
                onClick={() => handleScroll('#booking')}
                className="btn-primary"
              >
                {t.btnPrimary}
                <ArrowRight size={18} />
              </button>
              <a
                href="tel:+390284125678"
                className="btn-secondary"
              >
                <Phone size={18} />
                {t.btnSecondary}
              </a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-6 sm:gap-8"
            >
              {t.stats.map((item, index) => {
                const iconMap = [Users, ShieldCheck, Zap]
                const Icon = iconMap[index]
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-primary-500" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-secondary-900 font-heading leading-tight">{item.value}</div>
                      <div className="text-xs text-secondary-400 font-body">{item.label}</div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Background shape */}
              <div className="absolute -inset-4 bg-primary-50/50 rounded-[2rem] -rotate-3" />
              
              {/* Main image */}
              <div className="relative rounded-[1.5rem] overflow-hidden shadow-xl">
                <img
                  src={heroDentist}
                  alt="Specialista dentista nello studio AppointMint"
                  className="w-full max-w-lg h-auto object-cover"
                  loading="eager"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-4 -left-4 sm:-left-8 bg-white rounded-2xl shadow-lg p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center">
                    <ShieldCheck size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-secondary-900 font-heading">{t.floatingBadgeTitle}</div>
                    <div className="text-xs text-secondary-400 font-body">{t.floatingBadgeDesc}</div>
                  </div>
                </div>
              </motion.div>

              {/* Rating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="absolute -top-2 -right-2 sm:-right-6 bg-white rounded-2xl shadow-lg p-4 border border-border"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-secondary-900 font-heading">4.9</span>
                </div>
                <div className="text-xs text-secondary-400 mt-0.5 font-body">{t.ratingBadgeText}</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
