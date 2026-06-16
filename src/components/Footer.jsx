import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ArrowUpRight,
} from 'lucide-react';

const translations = {
  it: {
    tagline: 'Cure odontoiatriche di eccellenza nel cuore di Milano. Il tuo sorriso, la nostra passione.',
    colLinks: 'Link Rapidi',
    colServices: 'I Nostri Servizi',
    colContact: 'Contatti',
    copyright: `© ${new Date().getFullYear()} Studio Odontoiatrico AppointMint S.r.l. Tutti i diritti riservati. P.IVA 09124560965`,
    privacy: 'Privacy Policy',
    terms: 'Termini di Servizio',
    quickLinks: [
      { label: 'Home', href: '#home' },
      { label: 'Servizi', href: '#services' },
      { label: 'Chi Siamo', href: '#about' },
      { label: 'Specialisti', href: '#team' },
      { label: 'Recensioni', href: '#reviews' },
    ],
    services: [
      'Impianti Dentali',
      'Sbiancamento Dentale',
      'Ortodonzia (Invisalign)',
      'Odontoiatria Generale',
      'Pronto Soccorso Dentale',
    ],
    contactInfo: [
      { icon: Phone, text: '+39 02 8412 5678' },
      { icon: Mail, text: 'info@appointmint.it' },
      { icon: MapPin, text: 'Via Alessandro Manzoni 12, 20121 Milano, Italia' },
      { icon: Clock, text: 'Lun–Ven: 9:00–20:00, Sab: 10:00–14:00' },
    ]
  },
  en: {
    tagline: 'Premium dental care in the heart of Milan. Your smile, our passion.',
    colLinks: 'Quick Links',
    colServices: 'Our Services',
    colContact: 'Contact Us',
    copyright: `© ${new Date().getFullYear()} AppointMint Dental Clinic S.r.l. All rights reserved. VAT 09124560965`,
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    quickLinks: [
      { label: 'Home', href: '#home' },
      { label: 'Services', href: '#services' },
      { label: 'About Us', href: '#about' },
      { label: 'Specialists', href: '#team' },
      { label: 'Reviews', href: '#reviews' },
    ],
    services: [
      'Dental Implants',
      'Teeth Whitening',
      'Orthodontics (Invisalign)',
      'General Dentistry',
      'Emergency Dental Care',
    ],
    contactInfo: [
      { icon: Phone, text: '+39 02 8412 5678' },
      { icon: Mail, text: 'info@appointmint.it' },
      { icon: MapPin, text: 'Via Alessandro Manzoni 12, 20121 Milan, Italy' },
      { icon: Clock, text: 'Mon–Fri: 9:00–20:00, Sat: 10:00–14:00' },
    ]
  }
}

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─── Tooth Logo (inline SVG) ─── */
function ToothLogo() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8 shrink-0"
    >
      <path
        d="M16 2C12.5 2 10 3.5 8.5 5.5C7 7.5 6.5 10 7 13C7.5 16 8 18 8.5 21C9 24 9.5 27 11 29C11.5 29.7 12.2 30 13 30C14 30 14.8 29.2 15 28C15.3 26 15.6 24 16 23C16.4 24 16.7 26 17 28C17.2 29.2 18 30 19 30C19.8 30 20.5 29.7 21 29C22.5 27 23 24 23.5 21C24 18 24.5 16 25 13C25.5 10 25 7.5 23.5 5.5C22 3.5 19.5 2 16 2Z"
        fill="white"
        stroke="white"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      {/* Accent highlight on the crown */}
      <path
        d="M12 8C13.5 9.5 15 10 16 10C17 10 18.5 9.5 20 8"
        stroke="#14B8A6"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

/* ─── Footer Column Title ─── */
function ColumnTitle({ children }) {
  return (
    <h4 className="font-heading font-semibold text-white text-base mb-5 tracking-wide">
      {children}
    </h4>
  );
}

export default function Footer({ lang }) {
  const t = translations[lang] || translations.it

  const socials = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Twitter, label: 'X (Twitter)' },
    { icon: Linkedin, label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-secondary-900 text-white" id="footer">
      {/* ───── Main Grid ───── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={containerVariants}
        className="section-padding pb-10"
      >
        <div className="container-main">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
            {/* ── Column 1: Brand ── */}
            <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-1">
              {/* Logo */}
              <a href="#" className="inline-flex items-center gap-2.5 mb-5 group">
                <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-btn group-hover:shadow-btn-hover transition-shadow duration-300">
                  <ToothLogo />
                </div>
                <span className="font-heading font-bold text-xl text-white tracking-tight">
                  Appoint<span className="text-accent-400">Mint</span>
                </span>
              </a>

              <p className="text-secondary-400 text-[15px] leading-relaxed font-body mb-6 max-w-xs">
                {t.tagline}
              </p>

              {/* Socials */}
              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 rounded-lg bg-secondary-800 hover:bg-primary-500 flex items-center justify-center text-secondary-400 hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* ── Column 2: Quick Links ── */}
            <motion.div variants={fadeUp}>
              <ColumnTitle>{t.colLinks}</ColumnTitle>
              <ul className="space-y-3">
                {t.quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-secondary-400 hover:text-primary-400 transition-colors duration-300 text-[15px] font-body inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* ── Column 3: Services ── */}
            <motion.div variants={fadeUp}>
              <ColumnTitle>{t.colServices}</ColumnTitle>
              <ul className="space-y-3">
                {t.services.map((serviceName) => (
                  <li key={serviceName}>
                    <a
                      href="#services"
                      className="text-secondary-400 hover:text-primary-400 transition-colors duration-300 text-[15px] font-body inline-flex items-center gap-1 group"
                    >
                      {serviceName}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* ── Column 4: Contact ── */}
            <motion.div variants={fadeUp}>
              <ColumnTitle>{t.colContact}</ColumnTitle>
              <ul className="space-y-4">
                {t.contactInfo.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-secondary-800 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-primary-400" />
                    </div>
                    <span className="text-secondary-400 text-[15px] font-body leading-relaxed">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ───── Bottom Bar ───── */}
      <div className="border-t border-secondary-700">
        <div className="container-main px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-secondary-500 text-sm font-body text-center sm:text-left">
            {t.copyright}
          </p>
          <div className="flex items-center gap-1 text-sm font-body">
            <a
              href="#"
              className="text-secondary-500 hover:text-primary-400 transition-colors duration-300"
            >
              {t.privacy}
            </a>
            <span className="text-secondary-600 mx-2">&middot;</span>
            <a
              href="#"
              className="text-secondary-500 hover:text-primary-400 transition-colors duration-300"
            >
              {t.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
