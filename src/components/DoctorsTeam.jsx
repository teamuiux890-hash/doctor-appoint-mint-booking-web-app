import { motion } from 'framer-motion'
import { Linkedin, Twitter, Mail } from 'lucide-react'

const translations = {
  it: {
    label: 'IL NOSTRO TEAM',
    title: 'Medici ed Esperti di Livello Internazionale',
    description: 'Un team affiatato di specialisti dedicati a offrire cure dentali personalizzate e all\'avanguardia con il massimo comfort.',
    doctors: [
      {
        name: 'Dr. Alessandro Vega',
        role: 'Specialista in Implantologia',
        initials: 'AV',
        gradient: 'from-blue-500 to-teal-400',
        bio: 'Oltre 15 anni di esperienza in chirurgia implantare avanzata, rigenerazione ossea e riabilitazioni a carico immediato.',
        social: { linkedin: '#', twitter: '#', mail: 'a.vega@appointmint.it' }
      },
      {
        name: 'Dr.ssa Sofia Navarra',
        role: 'Odontoiatria Estetica',
        initials: 'SN',
        gradient: 'from-teal-400 to-cyan-500',
        bio: 'Esperta in estetica del sorriso, applicazione di faccette in ceramica, intarsi e trattamenti di sbiancamento mini-invasivi.',
        social: { linkedin: '#', twitter: '#', mail: 's.navarra@appointmint.it' }
      },
      {
        name: 'Dr. Marco Delgado',
        role: 'Ortodonzia e Allineamento',
        initials: 'MD',
        gradient: 'from-blue-600 to-indigo-500',
        bio: 'Provider Certificato Diamond Invisalign® con più di 2.000 casi risolti con successo tra bambini, adolescenti e adulti.',
        social: { linkedin: '#', twitter: '#', mail: 'm.delgado@appointmint.it' }
      },
      {
        name: 'Dr.ssa Isabella Riccardi',
        role: 'Odontoiatria Pediatrica',
        initials: 'IR',
        gradient: 'from-purple-500 to-pink-500',
        bio: 'Specializzata in pedodonzia. Dedicata a creare un\'esperienza serena, divertente e priva di paura per i piccoli pazienti.',
        social: { linkedin: '#', twitter: '#', mail: 'i.riccardi@appointmint.it' }
      }
    ]
  },
  en: {
    label: 'OUR TEAM',
    title: 'World-Class Medical Experts',
    description: 'A close-knit team of specialists dedicated to providing advanced, personalized dental treatments with maximum comfort.',
    doctors: [
      {
        name: 'Dr. Alessandro Vega',
        role: 'Implantology Specialist',
        initials: 'AV',
        gradient: 'from-blue-500 to-teal-400',
        bio: 'Over 15 years of experience in advanced implant surgery, bone grafts, and immediate load full-mouth restorations.',
        social: { linkedin: '#', twitter: '#', mail: 'a.vega@appointmint.it' }
      },
      {
        name: 'Dr. Sofia Navarra',
        role: 'Cosmetic Dentistry',
        initials: 'SN',
        gradient: 'from-teal-400 to-cyan-500',
        bio: 'Expert in smile design, ceramic veneers, inlays, and customized mini-invasive whitening treatments.',
        social: { linkedin: '#', twitter: '#', mail: 's.navarra@appointmint.it' }
      },
      {
        name: 'Dr. Marco Delgado',
        role: 'Orthodontics Specialist',
        initials: 'MD',
        gradient: 'from-blue-600 to-indigo-500',
        bio: 'Invisalign® Diamond Provider with over 2,000 successful cases aligned across children, teens, and adults.',
        social: { linkedin: '#', twitter: '#', mail: 'm.delgado@appointmint.it' }
      },
      {
        name: 'Dr. Isabella Riccardi',
        role: 'Pediatric Dentistry',
        initials: 'IR',
        gradient: 'from-purple-500 to-pink-500',
        bio: 'Specialized in pedodontics. Dedicated to creating a calm, fun, and fear-free dental experience for children.',
        social: { linkedin: '#', twitter: '#', mail: 'i.riccardi@appointmint.it' }
      }
    ]
  }
}

export default function DoctorsTeam({ lang }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  const t = translations[lang] || translations.it

  return (
    <section id="team" className="section-padding bg-white relative overflow-hidden">
      <div className="container-main relative px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">{t.label}</span>
          <h2 className="section-title mt-2">{t.title}</h2>
          <p className="section-description mt-4">
            {t.description}
          </p>
        </div>

        {/* Doctors Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {t.doctors.map((doc, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="card bg-white border border-border p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-card-hover"
            >
              {/* Avatar circle with initials */}
              <div className={`w-24 h-24 rounded-full bg-gradient-to-tr ${doc.gradient} flex items-center justify-center text-white text-3xl font-bold font-heading mb-6 shadow-md`}>
                {doc.initials}
              </div>

              {/* Doctor Details */}
              <h3 className="font-heading font-bold text-lg text-secondary-900 mb-1">
                {doc.name}
              </h3>
              <p className="text-primary-500 text-sm font-semibold mb-4 font-body">
                {doc.role}
              </p>
              <p className="text-secondary-500 text-sm leading-relaxed mb-6 font-body flex-grow">
                {doc.bio}
              </p>

              {/* Social links */}
              <div className="flex items-center gap-3.5 mt-auto pt-4 border-t border-border w-full justify-center">
                <a
                  href={doc.social.linkedin}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-secondary-400 hover:text-primary-500 hover:border-primary-500 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href={doc.social.twitter}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-secondary-400 hover:text-primary-500 hover:border-primary-500 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={15} />
                </a>
                <a
                  href={`mailto:${doc.social.mail}`}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-secondary-400 hover:text-primary-500 hover:border-primary-500 transition-colors"
                  aria-label="Email"
                >
                  <Mail size={15} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
