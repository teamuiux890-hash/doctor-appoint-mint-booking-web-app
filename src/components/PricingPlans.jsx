import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Sparkles, Star, CheckCircle2, ArrowRight } from 'lucide-react';

const translations = {
  it: {
    label: 'LISTINO PREZZI',
    title: 'Tariffe Trasparenti e Competitive',
    description: 'Prestazioni dentistiche di altissimo livello a prezzi equi e rateizzabili. Tutte le tariffe includono una visita diagnostica approfondita.',
    period: '/seduta',
    treatmentPeriod: '/trattamento',
    popularBadge: 'Più Richiesto',
    note: 'Tutti i prezzi sono indicativi. Il costo definitivo viene confermato a seguito del preventivo personalizzato.',
    plans: [
      {
        id: 'essential',
        name: 'Cura Essenziale',
        price: 'Da €75',
        featured: false,
        badge: null,
        features: [
          'Visita di controllo completa',
          'Igiene dentale professionale',
          'Radiografia digitale inclusa',
          'Pianificazione piano di cura',
          'Istruzioni prevenzione orale',
        ],
        cta: 'Prenota Visita',
        ctaStyle: 'secondary',
      },
      {
        id: 'premium',
        name: 'Sorriso Premium',
        price: 'Da €250',
        featured: true,
        badge: 'Più Richiesto',
        features: [
          'Tutto il pacchetto Cura Essenziale',
          'Sbiancamento dentale professionale',
          'Consulto di estetica dentale',
          'Anteprima digitale del sorriso 3D',
          'Priorità di prenotazione online',
          'Assistenza post-visita dedicata',
        ],
        cta: 'Inizia Ora',
        ctaStyle: 'primary',
      },
      {
        id: 'complete',
        name: 'Trasformazione Completa',
        price: 'Da €1.200',
        featured: false,
        badge: null,
        features: [
          'Tutto il pacchetto Sorriso Premium',
          'Soluzioni di chirurgia implantare',
          'Ortodonzia invisibile Invisalign®',
          'Piano terapeutico personalizzato',
          'Medico specialista dedicato',
          'Controlli periodici inclusi',
          'Piani di pagamento a tasso zero',
        ],
        cta: 'Pianifica Consulto',
        ctaStyle: 'secondary',
      },
    ]
  },
  en: {
    label: 'PRICING PLANS',
    title: 'Transparent & Competitive Pricing',
    description: 'Quality dental care at fair, rateable prices. All initial plans include a comprehensive diagnostic consultation.',
    period: '/session',
    treatmentPeriod: '/treatment',
    popularBadge: 'Most Popular',
    note: 'All prices are indicative. Final treatment costs are confirmed after your customized clinical diagnosis.',
    plans: [
      {
        id: 'essential',
        name: 'Essential Care',
        price: 'From €75',
        featured: false,
        badge: null,
        features: [
          'Comprehensive dental check-up',
          'Professional dental cleaning',
          'Digital X-rays included',
          'Personalized treatment planning',
          'Preventive oral care guidance',
        ],
        cta: 'Book Consultation',
        ctaStyle: 'secondary',
      },
      {
        id: 'premium',
        name: 'Premium Smile',
        price: 'From €250',
        featured: true,
        badge: 'Most Popular',
        features: [
          'Everything in Essential Care',
          'Professional LED teeth whitening',
          'Cosmetic smile consultation',
          '3D digital smile preview',
          'Priority online booking',
          'Extended follow-up assistance',
        ],
        cta: 'Get Started',
        ctaStyle: 'primary',
      },
      {
        id: 'complete',
        name: 'Complete Transformation',
        price: 'From €1,200',
        featured: false,
        badge: null,
        features: [
          'Everything in Premium Smile',
          'Advanced titanium dental implants',
          'Invisalign® clear aligners orthodontics',
          'Tailored digital smile design',
          'Dedicated medical specialist',
          'Routine check-ups included',
          'Interest-free financing plans',
        ],
        cta: 'Schedule Consultation',
        ctaStyle: 'secondary',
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

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.15, ease },
  }),
};

export default function PricingPlans({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const t = translations[lang] || translations.it

  return (
    <section
      id="pricing"
      className="section-padding bg-section overflow-hidden"
      ref={sectionRef}
    >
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

        {/* ── Pricing Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch max-w-5xl mx-auto">
          {t.plans.map((plan, index) => {
            const icons = [Shield, Sparkles, Star]
            const Icon = icons[index];

            return (
              <motion.div
                key={plan.id}
                className={`
                  relative flex flex-col rounded-card border bg-white
                  transition-all duration-300 ease-out
                  ${
                    plan.featured
                      ? 'border-primary-500 shadow-lg lg:scale-[1.04] z-10 ring-1 ring-primary-100'
                      : 'border-border shadow-card hover:shadow-card-hover hover:-translate-y-1'
                  }
                `}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                custom={index}
                variants={cardVariants}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                    <span className="inline-flex items-center gap-1.5 bg-primary-500 text-white text-xs font-semibold font-body px-4 py-1.5 rounded-full shadow-btn tracking-wide">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.popularBadge}
                    </span>
                  </div>
                )}

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-8 pt-10">
                  {/* Icon + Name */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        plan.featured
                          ? 'bg-primary-100'
                          : plan.id === 'complete'
                          ? 'bg-accent-100'
                          : 'bg-secondary-100'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          plan.featured
                            ? 'text-primary-500'
                            : plan.id === 'complete'
                            ? 'text-accent-600'
                            : 'text-secondary-500'
                        }`}
                        strokeWidth={2}
                      />
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-secondary-900">
                      {plan.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="mb-8">
                    <span className="font-heading font-bold text-3xl md:text-4xl text-secondary-900">
                      {plan.price}
                    </span>
                    <span className="font-body text-secondary-400 text-sm ml-1">
                      {plan.id === 'essential' ? t.period : t.treatmentPeriod}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-border mb-8" />

                  {/* Features */}
                  <ul className="space-y-4 flex-1 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 font-body text-[14.5px] text-secondary-600 leading-snug"
                      >
                        <CheckCircle2
                          className="w-[18px] h-[18px] text-accent-500 flex-shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#booking"
                    className={`
                      w-full text-center group/cta
                      ${plan.ctaStyle === 'primary' ? 'btn-primary' : 'btn-secondary'}
                    `}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                  </a>
                </div>

                {/* Featured card subtle gradient overlay */}
                {plan.featured && (
                  <div
                    className="absolute inset-0 rounded-card pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(30,136,229,0.03) 0%, rgba(30,136,229,0) 40%)',
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom Note ── */}
        <motion.p
          className="text-center font-body text-secondary-400 text-sm mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8, ease }}
        >
          {t.note}
        </motion.p>
      </div>
    </section>
  );
}
