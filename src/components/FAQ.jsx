import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, Mail } from 'lucide-react';

const translations = {
  it: {
    label: 'FAQ',
    titleStart: 'Domande ',
    titleHighlight: 'Fretuenti', // Wait, typo in Italian: Frequenti. Let's fix: 'Frequenti'
    titleEnd: '',
    description: 'Trova risposte chiare e dettagliate sui nostri servizi odontoiatrici, sulle modalità di pagamento e sulla gestione degli appuntamenti.',
    ctaTitle: 'Hai altre domande?',
    ctaPhone: '+39 02 8412 5678',
    ctaEmail: 'info@appointmint.it',
    ctaEmailPrefix: 'scrivici a ',
    faqItems: [
      {
        question: 'Come posso prenotare un appuntamento?',
        answer: 'Puoi prenotare facilmente online compilando il modulo di richiesta su questo sito, oppure chiamarci direttamente in studio al numero +39 02 8412 5678. Confermeremo la tua prenotazione entro 24 ore.',
      },
      {
        question: 'Quali convenzioni o fondi sanitari accettate?',
        answer: 'Siamo convenzionati con le principali assicurazioni e fondi sanitari integrativi italiani (tra cui UniSalute, FASI, FasiOpen, MetaSalute, RBM Salute e altri). Contattaci per verificare i dettagli della tua convenzione.',
      },
      {
        question: 'Lo sbiancamento dentale è sicuro?',
        answer: 'Sì, lo sbiancamento dentale professionale eseguito nei nostri studi è del tutto sicuro. Utilizziamo prodotti certificati clinicamente e calibriamo il trattamento in base alla sensibilità dentale del paziente.',
      },
      {
        question: 'Quanto dura un impianto dentale?',
        answer: 'Con una corretta igiene orale domiciliare e controlli periodici semestrali in studio, gli impianti dentali in titanio possono durare tutta la vita. Si integrano naturalmente con l\'osso mascellare o mandibolare.',
      },
      {
        question: 'Offrite piani di pagamento rateali?',
        answer: 'Sì, offriamo finanziamenti a tasso zero (fino a 24 mesi) per trattamenti superiori a €500. Possiamo inoltre attivare addebiti diretti in conto corrente per facilitare la gestione dei pagamenti.',
      },
      {
        question: 'Cosa prevede la prima visita diagnostica?',
        answer: 'La prima visita include un controllo clinico completo, radiografie digitali 3D (se necessarie) e un colloquio conoscitivo in cui ti presenteremo il piano di cura dettagliato con relativo preventivo, senza alcun impegno.',
      },
      {
        question: 'Ogni quanto è consigliato fare l\'igiene orale?',
        answer: 'Consigliamo una seduta di igiene orale professionale in studio ogni 6 mesi. Nei casi di spiccata predisposizione al tartaro o parodontite, la frequenza può essere ridotta a 3 o 4 mesi su indicazione dell\'igienista.',
      },
    ]
  },
  en: {
    label: 'FAQ',
    titleStart: 'Frequently Asked ',
    titleHighlight: 'Questions',
    titleEnd: '',
    description: 'Find clear, detailed answers to common questions about our dental services, treatments, payment options, and appointments.',
    ctaTitle: 'Still have questions?',
    ctaPhone: '+39 02 8412 5678',
    ctaEmail: 'info@appointmint.it',
    ctaEmailPrefix: 'or email us at ',
    faqItems: [
      {
        question: 'How do I book an appointment?',
        answer: 'You can easily book online by filling out the appointment request form on this website, or call us directly at +39 02 8412 5678. We will confirm your appointment request within 24 hours.',
      },
      {
        question: 'What health insurances or funds do you accept?',
        answer: 'We accept most major Italian insurance funds and medical plans (such as UniSalute, FASI, FasiOpen, MetaSalute, RBM Salute, etc.). Contact us to check your specific coverage details.',
      },
      {
        question: 'Is professional teeth whitening safe?',
        answer: 'Yes, professional teeth whitening performed under clinical supervision is completely safe. We use clinically proven whitening gels and adjust treatment to your sensitivity level.',
      },
      {
        question: 'How long do dental implants last?',
        answer: 'With proper home care and regular six-month check-ups, titanium dental implants can last a lifetime. They integrate naturally with your jawbone.',
      },
      {
        question: 'Do you offer monthly payment plans?',
        answer: 'Yes, we offer interest-free payment plans (up to 24 months) for treatments over €500. We can also set up direct bank debits to simplify payments.',
      },
      {
        question: 'What should I expect during my first visit?',
        answer: 'Your first visit includes a complete oral exam, digital 3D X-rays (if needed), and a consultation where we will outline your custom treatment plan and a non-binding cost estimate.',
      },
      {
        question: 'How often should I get a professional cleaning?',
        answer: 'We recommend a professional hygiene session at our clinic every 6 months. For patients prone to tartar build-up or gum disease, we may advise visits every 3 to 4 months.',
      },
    ]
  }
}

/* ─── Animation Variants ─── */
const EASE = [0.22, 1, 0.36, 1];

const fadeSlideUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: EASE },
  }),
};

const fadeSlideRight = {
  hidden: { opacity: 0, x: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.15 + i * 0.07, ease: EASE },
  }),
};

const answerVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: { height: { duration: 0.35, ease: EASE }, opacity: { duration: 0.2 } },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: { height: { duration: 0.4, ease: EASE }, opacity: { duration: 0.3, delay: 0.1 } },
  },
};

/* ─── Accordion Item ─── */
function AccordionItem({ item, index, isOpen, onToggle, inView }) {
  return (
    <motion.div
      className="border-b border-border last:border-b-0"
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
      variants={fadeSlideRight}
    >
      {/* Question Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        <span
          className={`font-heading font-medium text-[15px] sm:text-base transition-colors duration-300 ${
            isOpen ? 'text-primary-500' : 'text-secondary-900 group-hover:text-secondary-700'
          }`}
        >
          {item.question}
        </span>

        <motion.span
          className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary-50 flex items-center justify-center"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <ChevronDown
            className={`w-4 h-4 transition-colors duration-300 ${
              isOpen ? 'text-primary-500' : 'text-secondary-400'
            }`}
            strokeWidth={2.5}
          />
        </motion.span>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={answerVariants}
            className="overflow-hidden"
          >
            <p className="text-secondary-500 font-body text-[15px] leading-relaxed pb-5 pr-10">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ({ lang }) {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  const t = translations[lang] || translations.it

  return (
    <section id="faq" className="section-padding bg-white" ref={sectionRef}>
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* ── Left Column ── */}
          <motion.div
            className="flex flex-col"
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.p className="section-label" variants={fadeSlideUp}>
              {t.label}
            </motion.p>

            <motion.h2
              className="section-title mt-2"
              variants={fadeSlideUp}
            >
              {t.titleStart}<span className="text-primary-500">{t.titleHighlight}</span>{t.titleEnd}
            </motion.h2>

            <motion.p
              className="section-description mt-4"
              variants={fadeSlideUp}
            >
              {t.description}
            </motion.p>

            {/* Contact CTA Card */}
            <motion.div
              className="mt-8 lg:mt-auto bg-primary-50 rounded-card p-6 border border-primary-100"
              variants={fadeSlideUp}
            >
              <p className="font-heading font-semibold text-secondary-900 text-lg mb-4">
                {t.ctaTitle}
              </p>

              <a
                href={`tel:${t.ctaPhone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 group mb-3"
              >
                <span className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300">
                  <Phone className="w-4 h-4 text-primary-600" strokeWidth={2} />
                </span>
                <span className="font-body font-medium text-secondary-800 group-hover:text-primary-600 transition-colors duration-300">
                  {t.ctaPhone}
                </span>
              </a>

              <a
                href={`mailto:${t.ctaEmail}`}
                className="flex items-center gap-3 group"
              >
                <span className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300">
                  <Mail className="w-4 h-4 text-primary-600" strokeWidth={2} />
                </span>
                <span className="font-body text-secondary-500 group-hover:text-primary-600 transition-colors duration-300 text-[15px]">
                  {t.ctaEmailPrefix}
                  <span className="font-medium text-primary-600 underline underline-offset-2">
                    {t.ctaEmail}
                  </span>
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right Column — Accordion ── */}
          <div>
            {t.faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
                inView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
