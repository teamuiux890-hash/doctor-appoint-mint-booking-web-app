import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Phone, Sparkles } from 'lucide-react';

const translations = {
  it: {
    badge: 'Scelta da oltre 5.000 pazienti',
    titleStart: 'Pronto Per Il Sorriso ',
    titleHighlight: 'Che Meriti?',
    description: 'Unisciti alle migliaia di pazienti felici che si affidano alla professionalità di AppointMint. Prenota oggi stesso il tuo consulto gratuito.',
    btnPrimary: 'Prenota Visita Gratuita',
    btnSecondary: 'Chiama +39 02 8412 5678',
    trustText: 'Nessun impegno richiesto · Prima visita e panoramica incluse · Disdetta flessibile'
  },
  en: {
    badge: 'Trusted by over 5,000 patients',
    titleStart: 'Ready For The Smile ',
    titleHighlight: 'You Deserve?',
    description: 'Join thousands of happy patients who trust the clinical expertise at AppointMint. Book your free initial consultation today.',
    btnPrimary: 'Book Free Consultation',
    btnSecondary: 'Call +39 02 8412 5678',
    trustText: 'No obligation required · Initial check-up & X-ray included · Flexible cancellation'
  }
}

/* ─── Animation Variants ─── */
const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: EASE },
  }),
};

/* ─── Decorative Shapes Data ─── */
const decorativeShapes = [
  { size: 280, top: '-15%', left: '-8%', opacity: 0.04, duration: 7 },
  { size: 200, top: '60%', right: '-5%', opacity: 0.05, duration: 9 },
  { size: 120, top: '10%', right: '15%', opacity: 0.06, duration: 6 },
  { size: 80, bottom: '10%', left: '20%', opacity: 0.07, duration: 8 },
  { size: 160, bottom: '-10%', right: '30%', opacity: 0.04, duration: 10 },
  { size: 60, top: '25%', left: '40%', opacity: 0.08, duration: 5 },
];

export default function CTABanner({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  const t = translations[lang] || translations.it

  return (
    <section
      id="cta-banner"
      className="relative overflow-hidden py-20 md:py-28 px-4 sm:px-6 lg:px-8"
      ref={sectionRef}
    >
      {/* ── Gradient Background ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #1976D2 0%, #1E88E5 35%, #14B8A6 100%)',
        }}
      />

      {/* ── Dot Pattern Overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* ── Decorative Floating Shapes ── */}
      {decorativeShapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
            opacity: shape.opacity,
          }}
          animate={{
            y: [0, -14, 0],
            x: [0, 6, 0],
            scale: [1, 1.04, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* ── Content ── */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Sparkle Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/15"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={0}
          variants={fadeUp}
        >
          <Sparkles className="w-4 h-4 text-accent-200" strokeWidth={2} />
          <span className="font-body text-sm font-medium text-white/90 tracking-wide">
            {t.badge}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading leading-tight"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={1}
          variants={fadeUp}
        >
          {t.titleStart}
          <span className="text-accent-200">{t.titleHighlight}</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="mt-5 text-white/80 font-body text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={2}
          variants={fadeUp}
        >
          {t.description}
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={3}
          variants={fadeUp}
        >
          {/* Primary — White Button */}
          <a
            href="#booking"
            className="group inline-flex items-center justify-center gap-2.5 bg-white text-primary-600 
                       font-semibold py-4 px-8 rounded-btn text-[15px] tracking-wide font-body
                       shadow-lg hover:shadow-xl hover:shadow-white/20
                       transition-all duration-300 ease-out active:scale-[0.98]
                       w-full sm:w-auto"
          >
            {t.btnPrimary}
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </a>

          {/* Secondary — Outline Button */}
          <a
            href="tel:+390284125678"
            className="group inline-flex items-center justify-center gap-2.5 
                       border border-white/30 text-white font-semibold
                       py-4 px-8 rounded-btn text-[15px] tracking-wide font-body
                       hover:bg-white/10 hover:border-white/50
                       transition-all duration-300 ease-out active:scale-[0.98]
                       w-full sm:w-auto"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            {t.btnSecondary}
          </a>
        </motion.div>

        {/* Trust Indicator */}
        <motion.p
          className="mt-8 text-white/50 font-body text-sm"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={4}
          variants={fadeUp}
        >
          {t.trustText}
        </motion.p>
      </div>
    </section>
  );
}
