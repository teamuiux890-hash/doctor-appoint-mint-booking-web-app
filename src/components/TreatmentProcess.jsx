import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarCheck, Stethoscope, Zap, Smile } from 'lucide-react';

const translations = {
  it: {
    label: 'COME FUNZIONA',
    title: 'Il Tuo Percorso Verso un Sorriso Perfetto',
    description: 'Dalla prima visita conoscitiva fino alle fasi di controllo post-trattamento, pianifichiamo ogni passaggio con la massima trasparenza e cura dei dettagli.',
    steps: [
      {
        title: 'Prenotazione Online',
        description: 'Prenota la tua visita facilmente tramite il nostro portale o chiamaci direttamente in studio.',
      },
      {
        title: 'Prima Visita',
        description: 'Incontra i nostri specialisti per un esame diagnostico completo e un piano terapeutico su misura.',
      },
      {
        title: 'Trattamento',
        description: 'Ricevi cure dentistiche di altissimo livello supportate da tecnologie 3D e materiali certificati.',
      },
      {
        title: 'Sorriso Perfetto',
        description: 'Concludi il trattamento con un sorriso sano, forte e radioso, accompagnato da un piano di mantenimento.',
      },
    ]
  },
  en: {
    label: 'HOW IT WORKS',
    title: 'Your Journey to a Perfect Smile',
    description: 'From your first consultation to your final results, we make every step comfortable, transparent, and tailored to your needs.',
    steps: [
      {
        title: 'Book Online',
        description: 'Schedule your appointment easily through our online booking form or call us directly.',
      },
      {
        title: 'Consultation',
        description: 'Meet with our medical specialists for a thorough examination and personalized care plan.',
      },
      {
        title: 'Treatment',
        description: 'Receive premium dental care using the latest clinical technologies and modern techniques.',
      },
      {
        title: 'Beautiful Smile',
        description: 'Complete your treatment with a healthy, confident smile and a tailored long-term aftercare plan.',
      },
    ]
  }
}

/* ─── Animation Variants ─── */
const ease = [0.22, 1, 0.36, 1];

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease },
  }),
};

const numberVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.15 + 0.1, ease },
  }),
};

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: (i = 0) => ({
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.15 + 0.25, ease },
  }),
};

const lineVerticalVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: (i = 0) => ({
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.15 + 0.25, ease },
  }),
};

export default function TreatmentProcess({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const t = translations[lang] || translations.it

  return (
    <section
      id="treatment-process"
      className="section-padding bg-white overflow-hidden"
      ref={sectionRef}
    >
      {/* Subtle decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-50/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-accent-50/40 blur-3xl" />
      </div>

      <div className="container-main relative">
        {/* ── Header ── */}
        <motion.div
          className="text-center mb-16 md:mb-20"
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

        {/* ── Desktop Horizontal Timeline ── */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-4 gap-0 items-start">
            {t.steps.map((step, index) => {
              const icons = [CalendarCheck, Stethoscope, Zap, Smile]
              const Icon = icons[index];

              return (
                <div key={step.title} className="relative flex flex-col items-center text-center">
                  {/* Connecting Line (between steps) */}
                  {index < t.steps.length - 1 && (
                    <motion.div
                      className="absolute top-8 left-[calc(50%+2rem)] h-[2px] border-t-2 border-dashed border-primary-200 origin-left"
                      style={{ width: 'calc(100% - 4rem)' }}
                      initial="hidden"
                      animate={isInView ? 'visible' : 'hidden'}
                      custom={index}
                      variants={lineVariants}
                    />
                  )}

                  {/* Number Circle */}
                  <motion.div
                    className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #1E88E5 0%, #1565C0 100%)',
                    }}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    custom={index}
                    variants={numberVariants}
                  >
                    {index + 1}
                    {/* Pulse ring */}
                    <span className="absolute inset-0 rounded-full border-2 border-primary-300/40 animate-ping opacity-20" />
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    className="mt-5 w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    custom={index}
                    variants={stepVariants}
                  >
                    <Icon className="w-5 h-5 text-primary-500" strokeWidth={2} />
                  </motion.div>

                  {/* Text */}
                  <motion.div
                    className="mt-4 px-4"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    custom={index}
                    variants={stepVariants}
                  >
                    <h3 className="font-heading font-semibold text-lg text-secondary-900">
                      {step.title}
                    </h3>
                    <p className="font-body text-secondary-500 text-sm leading-relaxed mt-2 max-w-[220px] mx-auto">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Mobile / Tablet Vertical Timeline ── */}
        <div className="lg:hidden">
          <div className="relative pl-10 sm:pl-14">
            {t.steps.map((step, index) => {
              const icons = [CalendarCheck, Stethoscope, Zap, Smile]
              const Icon = icons[index];

              return (
                <div key={step.title} className="relative pb-12 last:pb-0">
                  {/* Vertical connecting line */}
                  {index < t.steps.length - 1 && (
                    <motion.div
                      className="absolute left-0 top-16 w-[2px] border-l-2 border-dashed border-primary-200 origin-top"
                      style={{ height: 'calc(100% - 2rem)' }}
                      initial="hidden"
                      animate={isInView ? 'visible' : 'hidden'}
                      custom={index}
                      variants={lineVerticalVariants}
                    />
                  )}

                  {/* Number Circle */}
                  <motion.div
                    className="absolute left-0 top-0 -translate-x-1/2 z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white font-heading font-bold text-lg shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #1E88E5 0%, #1565C0 100%)',
                    }}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    custom={index}
                    variants={numberVariants}
                  >
                    {index + 1}
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    className="ml-4 sm:ml-6"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    custom={index}
                    variants={stepVariants}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4.5 h-4.5 text-primary-500" strokeWidth={2} />
                      </div>
                      <h3 className="font-heading font-semibold text-lg text-secondary-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="font-body text-secondary-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
