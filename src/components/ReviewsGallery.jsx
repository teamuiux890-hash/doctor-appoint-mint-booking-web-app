import { motion } from 'framer-motion';
import { Star, SmilePlus, Award, Heart } from 'lucide-react';
import clinicInterior from '../assets/clinic-interior.png';
import clinicGallery from '../assets/clinic-gallery.png';

const translations = {
  it: {
    label: 'OPINIONI DEI PAZIENTI',
    title: 'Cosa Dicono i Nostri Pazienti',
    clinicLabel: 'Lo Studio',
    clinicTitle: 'Uno Spazio Moderno Progettato per il Tuo Comfort',
    metrics: [
      { value: '98%', label: 'Pazienti Soddisfatti' },
      { value: '4.9/5', label: 'Valutazione Google' },
      { value: '5.000+', label: 'Casi Risolti con Successo' },
    ],
    ctaTitle: 'Fiducia di Migliaia',
    ctaSubtitle: 'a Milano e provincia',
    reviews: [
      {
        name: 'Chiara Rossi',
        initials: 'CR',
        treatment: 'Impianti Dentali',
        review: 'L\'intera équipe ha reso il processo dell\'impianto estremamente semplice e privo di ansie. Il mio nuovo sorriso sembra del tutto naturale. Sono davvero felice dei risultati.',
      },
      {
        name: 'Francesco Bianchi',
        initials: 'FB',
        treatment: 'Sbiancamento Dentale',
        review: 'Servizio impeccabile e professionale. Lo sbiancamento ha superato le mie aspettative e il trattamento è stato velocissimo. Lo studio è accogliente ed elegantissimo.',
      },
      {
        name: 'Elena Moretti',
        initials: 'EM',
        treatment: 'Ortodonzia Invisibile',
        review: 'Dopo anni di dubbi ho deciso di intraprendere il percorso con Invisalign. L\'approccio personalizzato e la grande disponibilità dei medici hanno fatto la differenza.',
      },
    ]
  },
  en: {
    label: 'PATIENT REVIEWS',
    title: 'What Our Patients Say',
    clinicLabel: 'Our Clinic',
    clinicTitle: 'A Modern Space Designed For Your Comfort',
    metrics: [
      { value: '98%', label: 'Patient Satisfaction' },
      { value: '4.9/5', label: 'Google Rating' },
      { value: '5,000+', label: 'Successful Cases' },
    ],
    ctaTitle: 'Trusted by Thousands',
    ctaSubtitle: 'across Milan & beyond',
    reviews: [
      {
        name: 'Chiara Rossi',
        initials: 'CR',
        treatment: 'Dental Implants',
        review: 'The entire team made the implant process extremely easy and stress-free. My new smile looks completely natural. I am truly delighted with the results.',
      },
      {
        name: 'Francesco Bianchi',
        initials: 'FB',
        treatment: 'Teeth Whitening',
        review: 'Impeccable and professional service. The whitening exceeded my expectations and the session was very fast. The clinic is welcoming and highly elegant.',
      },
      {
        name: 'Elena Moretti',
        initials: 'EM',
        treatment: 'Clear Aligners',
        review: 'After years of hesitation, I decided to go with Invisalign. The personalized approach and great availability of the doctors made all the difference.',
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

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─── Stars Component ─── */
function StarRating() {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-[18px] h-[18px] fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  );
}

/* ─── Review Card ─── */
function ReviewCard({ name, initials, treatment, review }) {
  return (
    <motion.div variants={fadeUp} className="card p-7 flex flex-col h-full">
      {/* Stars */}
      <StarRating />

      {/* Quote */}
      <p className="mt-5 mb-6 flex-1 text-secondary-600 italic leading-relaxed font-body text-[15px]">
        &ldquo;{review}&rdquo;
      </p>

      {/* Patient */}
      <div className="flex items-center gap-3 pt-5 border-t border-border">
        <div className="w-11 h-11 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-heading font-semibold text-sm select-none shrink-0">
          {initials}
        </div>
        <div>
          <p className="font-heading font-semibold text-secondary-900 text-[15px] leading-tight">
            {name}
          </p>
          <p className="text-secondary-400 text-sm font-body mt-0.5">
            {treatment}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Metric Item ─── */
function MetricItem({ icon: Icon, value, label }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex items-center gap-3 sm:gap-4"
    >
      <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-primary-500" />
      </div>
      <div>
        <p className="font-heading font-bold text-secondary-900 text-xl leading-tight">
          {value}
        </p>
        <p className="text-secondary-500 text-sm font-body">{label}</p>
      </div>
    </motion.div>
  );
}

export default function ReviewsGallery({ lang }) {
  const t = translations[lang] || translations.it

  return (
    <section className="section-padding bg-white" id="reviews">
      <div className="container-main">
        {/* ───── Testimonials ───── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={containerVariants}
          className="text-center mb-14"
        >
          <motion.p variants={fadeUp} className="section-label">
            {t.label}
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title mt-2">
            {t.title}
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {t.reviews.map((r) => (
            <ReviewCard key={r.name} {...r} />
          ))}
        </motion.div>

        {/* ───── Gallery ───── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={containerVariants}
          className="mt-24 lg:mt-32"
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="section-label">{t.clinicLabel}</p>
            <h3 className="section-title mt-2">
              {t.clinicTitle}
            </h3>
          </motion.div>

          {/* Image Grid — 1 large + 2 stacked */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-5 gap-5"
          >
            {/* Large image – spans 3 cols */}
            <motion.div
              variants={scaleIn}
              className="lg:col-span-3 rounded-card overflow-hidden relative group"
            >
              <img
                src={clinicInterior}
                alt="Interno moderno della clinica"
                className="w-full h-64 sm:h-80 lg:h-[420px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* Two stacked images – span 2 cols */}
            <div className="lg:col-span-2 grid grid-rows-2 gap-5">
              <motion.div
                variants={scaleIn}
                className="rounded-card overflow-hidden relative group"
              >
                <img
                  src={clinicGallery}
                  alt="Area trattamenti odontoiatrici"
                  className="w-full h-48 lg:h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>

              <motion.div
                variants={scaleIn}
                className="rounded-card overflow-hidden relative group"
              >
                <img
                  src={clinicInterior}
                  alt="Sala d'attesa della clinica"
                  className="w-full h-48 lg:h-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* ───── Satisfaction Metrics ───── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={containerVariants}
          className="mt-12 bg-section rounded-card border border-border p-8 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 sm:gap-6">
            {t.metrics.map((m, i) => {
              const icons = [Heart, Star, Award]
              const Icon = icons[i]
              return (
                <MetricItem key={m.label} icon={Icon} {...m} />
              )
            })}

            {/* CTA accent */}
            <motion.div
              variants={fadeUp}
              className="hidden lg:flex items-center gap-3 pl-8 border-l border-border"
            >
              <SmilePlus className="w-8 h-8 text-accent-500" />
              <p className="font-heading font-semibold text-secondary-900 text-sm leading-snug">
                {t.ctaTitle}
                <br />
                <span className="font-body font-normal text-secondary-400 text-xs">
                  {t.ctaSubtitle}
                </span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
