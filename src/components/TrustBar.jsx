import { motion } from 'framer-motion'
import { ShieldCheck, Star, Award, Heart, CheckCircle, Flame } from 'lucide-react'

const translations = {
  it: [
    { label: 'Certificazione ISO 9001', desc: 'Standard Qualità' },
    { label: 'Membro ANDI', desc: 'Assoc. Dentisti Italiani' },
    { label: '5 Stelle Google', desc: 'Oltre 480 recensioni' },
    { label: 'Albo Odontoiatri', desc: 'Iscritti FNOMCeO' },
    { label: 'Provider Invisalign®', desc: 'Livello Platinum Elite' },
    { label: 'SIDO Associato', desc: 'Società Ortodonzia' }
  ],
  en: [
    { label: 'ISO 9001 Certified', desc: 'Quality Standard' },
    { label: 'ANDI Member', desc: 'Italian Dentists Assoc.' },
    { label: '5-Star Google', desc: '480+ Reviews' },
    { label: 'Dental Board', desc: 'Registered Doctors' },
    { label: 'Invisalign® Provider', desc: 'Platinum Elite Level' },
    { label: 'SIDO Member', desc: 'Italian Orthodontics' }
  ]
}

export default function TrustBar({ lang }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  const items = translations[lang] || translations.it

  return (
    <div className="bg-section border-y border-border py-8 overflow-hidden">
      <div className="container-main px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-6 md:gap-8 overflow-x-auto scrollbar-none"
        >
          {items.map((item, idx) => {
            const icons = [ShieldCheck, Award, Star, Heart, CheckCircle, Flame]
            const Icon = icons[idx]
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex items-center gap-3.5 min-w-[200px] lg:min-w-0 flex-shrink-0 group cursor-default transition-all duration-300 hover:scale-105"
              >
                <div className="w-10 h-10 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center text-primary-500 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div>
                  <p className="font-heading text-xs font-semibold text-secondary-800 tracking-wide uppercase">
                    {item.label}
                  </p>
                  <p className="font-body text-[11px] text-secondary-500">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
