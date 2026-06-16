import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Puzzle, Sparkles, SmilePlus, HeartPulse, ArrowRight } from 'lucide-react';

const translations = {
  it: {
    label: 'I NOSTRI SERVIZI',
    title: 'Soluzioni Complete per la Cura dei Denti',
    description: 'Dall\'igiene orale di routine alla chirurgia estetica e implantare avanzata, offriamo trattamenti odontoiatrici esclusivi per garantirti un sorriso sano, forte e smagliante.',
    cta: 'Scopri di più',
    services: [
      {
        title: 'Impianti Dentali',
        description: 'Soluzioni implantari avanzate in titanio per la sostituzione permanente dei denti con risultati estremamente naturali.',
      },
      {
        title: 'Sbiancamento Dentale',
        description: 'Trattamenti sbiancanti professionali per rendere il tuo sorriso fino a 8 tonalità più bianco in una sola seduta.',
      },
      {
        title: 'Ortodonzia',
        description: 'Allineatori trasparenti moderni e apparecchi tradizionali per denti perfettamente allineati, adatti al tuo stile di vita.',
      },
      {
        title: 'Odontoiatria Generale',
        description: 'Controlli periodici completi, igiene dentale professionale e cure preventive per mantenere la salute orale ottimale.',
      },
    ]
  },
  en: {
    label: 'OUR SERVICES',
    title: 'Comprehensive Dental Care Solutions',
    description: 'From routine cleanings to advanced cosmetic and implant procedures, our clinic delivers premium dental services tailored to help you achieve a confident, healthy smile.',
    cta: 'Learn More',
    services: [
      {
        title: 'Dental Implants',
        description: 'Advanced titanium implant solutions for permanent tooth replacement with highly natural-looking results.',
      },
      {
        title: 'Teeth Whitening',
        description: 'Professional whitening treatments to brighten your smile up to 8 shades lighter in a single visit.',
      },
      {
        title: 'Orthodontics',
        description: 'Modern clear aligners and braces for perfectly aligned teeth, tailored to your daily lifestyle.',
      },
      {
        title: 'General Dentistry',
        description: 'Comprehensive check-ups, professional cleanings, and preventive care to maintain optimal oral health.',
      },
    ]
  }
}

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Services({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const t = translations[lang] || translations.it

  return (
    <section id="services" className="section-padding bg-white" ref={sectionRef}>
      <div className="container-main">
        {/* ── Header ── */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.p className="section-label" variants={headingVariants}>
            {t.label}
          </motion.p>
          <motion.h2 className="section-title mt-2" variants={headingVariants}>
            {t.title}
          </motion.h2>
          <motion.p
            className="section-description mt-5 mx-auto"
            variants={headingVariants}
          >
            {t.description}
          </motion.p>
        </motion.div>

        {/* ── Cards Grid ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {t.services.map((service, index) => {
            const icons = [Puzzle, Sparkles, SmilePlus, HeartPulse]
            const Icon = icons[index];

            return (
              <motion.div
                key={service.title}
                className="card group p-8 flex flex-col items-start hover:-translate-y-1.5"
                variants={cardVariants}
              >
                {/* Icon Circle */}
                <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 group-hover:bg-primary-100 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-primary-500" strokeWidth={1.75} />
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-lg text-secondary-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-body text-secondary-500 text-[15px] leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>

                {/* Link */}
                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-primary-500 font-semibold text-sm font-body group/link hover:gap-2.5 transition-all duration-300"
                >
                  {t.cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
