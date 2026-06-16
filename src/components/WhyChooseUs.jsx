import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Monitor, Heart, Clock } from 'lucide-react';
import clinicInterior from '../assets/clinic-interior.png';

const translations = {
  it: {
    label: 'PERCHÉ SCEGLIERCI',
    title: 'Eccellenza in Ogni Aspetto delle Cure Dentistiche',
    features: [
      {
        title: 'Dentisti Esperti',
        description: 'Specialisti altamente qualificati con oltre 15 anni di esperienza clinica.',
      },
      {
        title: 'Strumentazione All\'Avanguardia',
        description: 'Diagnostica 3D di ultima generazione e pianificazione digitale dei trattamenti.',
      },
      {
        title: 'Trattamento Personalizzato',
        description: 'Piani terapeutici esclusivi progettati attorno alle tue esigenze specifiche.',
      },
      {
        title: 'Pronto Soccorso Dentale',
        description: 'Supporto e reperibilità dedicati per gestire tempestivamente le urgenze.',
      },
    ],
    stats: [
      { value: 5000, suffix: '+', label: 'Pazienti Trattati' },
      { value: 15, suffix: '+', label: 'Anni di Esperienza' },
      { value: 98, suffix: '%', label: 'Tasso di Soddisfazione' },
      { value: 12, suffix: '+', label: 'Medici Specialisti' },
    ]
  },
  en: {
    label: 'WHY CHOOSE US',
    title: 'Excellence in Every Aspect of Dental Care',
    features: [
      {
        title: 'Experienced Dentists',
        description: 'Board-certified specialists with over 15 years of clinical experience.',
      },
      {
        title: 'Advanced Equipment',
        description: 'State-of-the-art 3D imaging and digital treatment planning.',
      },
      {
        title: 'Personalized Treatment',
        description: 'Custom care plans designed around your unique dental needs.',
      },
      {
        title: 'Emergency Care',
        description: 'Dedicated support and availability to handle dental emergencies promptly.',
      },
    ],
    stats: [
      { value: 5000, suffix: '+', label: 'Patients Treated' },
      { value: 15, suffix: '+', label: 'Years Experience' },
      { value: 98, suffix: '%', label: 'Satisfaction Rate' },
      { value: 12, suffix: '+', label: 'Dental Specialists' },
    ]
  }
}

/* ─── Counting Hook ─── */
function useCountUp(end, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for a smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);

  return count;
}

/* ─── Stat Item ─── */
function StatItem({ value, suffix, label, inView }) {
  const count = useCountUp(value, 2200, inView);

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <span className="block font-heading font-bold text-3xl md:text-4xl text-primary-500">
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="block font-body text-secondary-500 text-sm mt-1.5">
        {label}
      </span>
    </motion.div>
  );
}

/* ─── Animation Variants ─── */
const fadeSlideUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const imageVariant = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WhyChooseUs({ lang }) {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' });

  const t = translations[lang] || translations.it

  return (
    <section
      id="about"
      className="section-padding bg-section"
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
          <motion.p className="section-label" variants={fadeSlideUp}>
            {t.label}
          </motion.p>
          <motion.h2 className="section-title mt-2" variants={fadeSlideUp}>
            {t.title}
          </motion.h2>
        </motion.div>

        {/* ── Two-Column Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={imageVariant}
          >
            <div className="relative">
              <img
                src={clinicInterior}
                alt="Interno dello studio odontoiatrico AppointMint"
                className="w-full h-[360px] md:h-[440px] object-cover rounded-card shadow-card-hover"
              />
              {/* Decorative accent border */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-card border-2 border-accent-200 -z-10" />
            </div>
          </motion.div>

          {/* Right — Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {t.features.map((feature, index) => {
              const icons = [Users, Monitor, Heart, Clock]
              const Icon = icons[index];

              return (
                <motion.div
                  key={feature.title}
                  className="flex gap-4"
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                  custom={index}
                  variants={fadeSlideUp}
                >
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center">
                    <Icon
                      className="w-5 h-5 text-accent-600"
                      strokeWidth={2}
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h4 className="font-heading font-semibold text-secondary-900 mb-1.5">
                      {feature.title}
                    </h4>
                    <p className="font-body text-secondary-500 text-[14px] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Statistics Bar ── */}
        <motion.div
          ref={statsRef}
          className="mt-20 bg-white rounded-card border border-border shadow-card p-8 md:p-10"
          initial={{ opacity: 0, y: 32 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {t.stats.map((stat, i) => (
              <StatItem key={stat.label} {...stat} inView={statsInView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
