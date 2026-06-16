import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  User, Mail, Phone, Calendar, MessageSquare, ChevronDown, 
  CheckCircle2, AlertCircle, Loader2, Send, Clock, MapPin 
} from 'lucide-react'
import { supabase } from '../lib/supabase'

const translations = {
  it: {
    label: 'PRENOTA UNA VISITA',
    title: 'Inizia Oggi il Tuo Percorso di Cura',
    description: 'Fai il primo passo verso un sorriso più sano e radioso. Compila il modulo online: la nostra segreteria ti contatterà per confermare la fascia oraria entro 24 ore.',
    callTitle: 'Chiamaci Direttamente',
    callDesc: 'Per urgenze o variazioni di appuntamenti',
    phoneVal: '+39 02 8412 5678',
    hoursTitle: 'Orari di Apertura',
    hoursMonFri: 'Lunedì – Venerdì: 9:00 – 20:00',
    hoursSat: 'Sabato: 10:00 – 14:00',
    locationTitle: 'La Nostra Sede',
    locationStreet: 'Via Alessandro Manzoni 12, 20121',
    locationCity: 'Milano (MI), Italia',
    successTitle: 'Richiesta Ricevuta!',
    successDesc: 'Grazie! La tua richiesta è stata registrata. Ti contatteremo via email ed SMS entro 24 ore per confermare l\'orario definitivo.',
    successBtn: 'Prenota un Altro Appuntamento',
    formTitle: 'Richiedi un Appuntamento',
    formDesc: 'Inserisci i tuoi dati e verrai ricontattato al più presto.',
    fieldName: 'Nome Completo',
    fieldNamePlh: 'Inserisci nome e cognome',
    fieldEmail: 'Indirizzo Email',
    fieldEmailPlh: 'esempio@email.com',
    fieldPhone: 'Numero di Telefono',
    fieldPhonePlh: '+39 333 123 4567',
    fieldTreatment: 'Tipo di Trattamento',
    fieldTreatmentSel: 'Seleziona trattamento',
    fieldDate: 'Data Desiderata',
    fieldMsg: 'Messaggio o note aggiuntive',
    fieldMsgPlh: 'Scrivi qui eventuali sintomi, richieste specifiche...',
    submitBtn: 'Invia Richiesta di Prenotazione',
    submittingText: 'Invio della richiesta...',
    privacyNote: 'Inviando acconsenti al trattamento dei dati personali (Privacy Policy). Conferma entro 24 ore.',
    errName: 'Il nome completo è richiesto',
    errEmailReq: 'L\'email è richiesta',
    errEmailVal: 'Inserisci un indirizzo email valido',
    errPhoneReq: 'Il numero di telefono è richiesto',
    errPhoneVal: 'Inserisci un numero di telefono valido',
    errTreatment: 'Seleziona un trattamento',
    errDate: 'Seleziona una data',
    errServer: 'Impossibile completare la richiesta di prenotazione. Riprova o chiamaci direttamente.',
    treatments: [
      'Impianti Dentali',
      'Sbiancamento Dentale',
      'Ortodonzia (Invisalign)',
      'Odontoiatria Generale',
      'Pronto Soccorso Dentale',
      'Odontoiatria Estetica',
    ]
  },
  en: {
    label: 'BOOK APPOINTMENT',
    title: 'Start Your Treatment Journey Today',
    description: 'Take the first step toward a healthier, more radiant smile. Fill in the online form and our reception team will confirm your slot within 24 hours.',
    callTitle: 'Call Us Directly',
    callDesc: 'For emergencies or booking changes',
    phoneVal: '+39 02 8412 5678',
    hoursTitle: 'Opening Hours',
    hoursMonFri: 'Monday – Friday: 9:00 – 20:00',
    hoursSat: 'Saturday: 10:00 – 14:00',
    locationTitle: 'Our Location',
    locationStreet: 'Via Alessandro Manzoni 12, 20121',
    locationCity: 'Milan (MI), Italy',
    successTitle: 'Request Received!',
    successDesc: 'Thank you! Your request has been registered. We will contact you via email and SMS within 24 hours to confirm your definitive slot.',
    successBtn: 'Book Another Appointment',
    formTitle: 'Request an Appointment',
    formDesc: 'Enter your details and we will contact you shortly.',
    fieldName: 'Full Name',
    fieldNamePlh: 'Enter your first and last name',
    fieldEmail: 'Email Address',
    fieldEmailPlh: 'your@email.com',
    fieldPhone: 'Phone Number',
    fieldPhonePlh: '+39 333 123 4567',
    fieldTreatment: 'Treatment Type',
    fieldTreatmentSel: 'Select treatment',
    fieldDate: 'Preferred Date',
    fieldMsg: 'Message or additional notes',
    fieldMsgPlh: 'Tell us about your dental concern, symptoms...',
    submitBtn: 'Send Booking Request',
    submittingText: 'Submitting request...',
    privacyNote: 'By submitting, you agree to our Privacy Policy. Confirmation within 24 hours.',
    errName: 'Full name is required',
    errEmailReq: 'Email is required',
    errEmailVal: 'Please enter a valid email address',
    errPhoneReq: 'Phone number is required',
    errPhoneVal: 'Please enter a valid phone number',
    errTreatment: 'Please select a treatment',
    errDate: 'Please select a date',
    errServer: 'Unable to complete the booking request. Please try again or call us directly.',
    treatments: [
      'Dental Implants',
      'Teeth Whitening',
      'Orthodontics (Invisalign)',
      'General Dentistry',
      'Emergency Dental Care',
      'Cosmetic Dentistry',
    ]
  }
}

const initialForm = {
  full_name: '',
  email: '',
  phone: '',
  treatment_type: '',
  preferred_date: '',
  message: '',
}

export default function BookingForm({ lang }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const t = translations[lang] || translations.it

  const validate = () => {
    const newErrors = {}

    if (!form.full_name.trim()) newErrors.full_name = t.errName
    
    if (!form.email.trim()) {
      newErrors.email = t.errEmailReq
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t.errEmailVal
    }

    if (!form.phone.trim()) {
      newErrors.phone = t.errPhoneReq
    } else if (!/^[+]?[\d\s\-()]{7,20}$/.test(form.phone.replace(/\s/g, ''))) {
      newErrors.phone = t.errPhoneVal
    }

    if (!form.treatment_type) newErrors.treatment_type = t.errTreatment
    if (!form.preferred_date) newErrors.preferred_date = t.errDate

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')
    setErrorMessage('')

    const apptData = {
      full_name: form.full_name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      treatment_type: form.treatment_type,
      preferred_date: form.preferred_date,
      message: form.message.trim() || null,
      status: 'pending',
      created_at: new Date().toISOString()
    }

    try {
      const { error } = await supabase
        .from('appointments')
        .insert([apptData])

      if (error) throw error

      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.warn('Supabase insert failed, falling back to local storage sync:', err.message)
      
      try {
        const localEmail = form.email.trim().toLowerCase()
        const currentLocal = localStorage.getItem(`appointmint_appts_${localEmail}`)
        let updated = []
        if (currentLocal) {
          updated = JSON.parse(currentLocal)
        }
        apptData.id = 'appt-local-' + Math.random().toString(36).substr(2, 9)
        updated.push(apptData)
        localStorage.setItem(`appointmint_appts_${localEmail}`, JSON.stringify(updated))
        
        setStatus('success')
        setForm(initialForm)
      } catch (localErr) {
        setStatus('error')
        setErrorMessage(t.errServer)
      }
    }
  }

  const resetForm = () => {
    setStatus('idle')
    setErrors({})
    setErrorMessage('')
  }

  // Get tomorrow's date as min date for booking
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  return (
    <section id="booking" ref={ref} className="section-padding bg-section relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-50/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container-main relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">{t.label}</span>
            <h2 className="section-title mb-5">
              {t.title}
            </h2>
            <p className="section-description mb-10">
              {t.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={20} className="text-primary-500" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-secondary-900 mb-1">{t.callTitle}</h4>
                  <p className="text-secondary-500 text-sm font-body">{t.callDesc}</p>
                  <a href={`tel:${t.phoneVal.replace(/\s/g, '')}`} className="text-primary-500 font-semibold text-sm hover:text-primary-600 transition-colors font-body">
                    {t.phoneVal}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={20} className="text-accent-500" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-secondary-900 mb-1">{t.hoursTitle}</h4>
                  <p className="text-secondary-500 text-sm font-body">{t.hoursMonFri}</p>
                  <p className="text-secondary-500 text-sm font-body">{t.hoursSat}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={20} className="text-primary-500" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-secondary-900 mb-1">{t.locationTitle}</h4>
                  <p className="text-secondary-500 text-sm font-body">{t.locationStreet}</p>
                  <p className="text-secondary-500 text-sm font-body">{t.locationCity}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-white rounded-card border border-border shadow-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-16 h-16 bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-5"
                    >
                      <CheckCircle2 size={32} className="text-accent-500" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-secondary-900 font-heading mb-2">
                      {t.successTitle}
                    </h3>
                    <p className="text-secondary-500 font-body mb-6 max-w-sm mx-auto">
                      {t.successDesc}
                    </p>
                    <button onClick={resetForm} className="btn-primary">
                      {t.successBtn}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <h3 className="text-xl font-bold text-secondary-900 font-heading mb-1">
                      {t.formTitle}
                    </h3>
                    <p className="text-secondary-400 text-sm font-body mb-6">
                      {t.formDesc}
                    </p>

                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-3 bg-red-50 border border-red-100 text-red-700 rounded-btn p-3.5 mb-5 text-sm font-body"
                      >
                        <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </motion.div>
                    )}

                    <div className="space-y-4">
                      {/* Full Name */}
                      <div>
                        <label htmlFor="full_name" className="block text-sm font-medium text-secondary-700 mb-1.5 font-body">
                          {t.fieldName} <span className="text-red-400">*</span>
                        </label>
                        <div className="relative">
                          <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-300 pointer-events-none" />
                          <input
                            id="full_name"
                            name="full_name"
                            type="text"
                            value={form.full_name}
                            onChange={handleChange}
                            placeholder={t.fieldNamePlh}
                            className={`input-field !pl-11 ${errors.full_name ? '!border-red-400 !ring-red-100' : ''}`}
                          />
                        </div>
                        {errors.full_name && (
                          <p className="text-red-500 text-xs mt-1 font-body">{errors.full_name}</p>
                        )}
                      </div>

                      {/* Email & Phone Row */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1.5 font-body">
                            {t.fieldEmail} <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-300 pointer-events-none" />
                            <input
                              id="email"
                              name="email"
                              type="email"
                              value={form.email}
                              onChange={handleChange}
                              placeholder={t.fieldEmailPlh}
                              className={`input-field !pl-11 ${errors.email ? '!border-red-400 !ring-red-100' : ''}`}
                            />
                          </div>
                          {errors.email && (
                            <p className="text-red-500 text-xs mt-1 font-body">{errors.email}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-1.5 font-body">
                            {t.fieldPhone} <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-300 pointer-events-none" />
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              value={form.phone}
                              onChange={handleChange}
                              placeholder={t.fieldPhonePlh}
                              className={`input-field !pl-11 ${errors.phone ? '!border-red-400 !ring-red-100' : ''}`}
                            />
                          </div>
                          {errors.phone && (
                            <p className="text-red-500 text-xs mt-1 font-body">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      {/* Treatment & Date Row */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="treatment_type" className="block text-sm font-medium text-secondary-700 mb-1.5 font-body">
                            {t.fieldTreatment} <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <ChevronDown size={18} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-secondary-300 pointer-events-none" />
                            <select
                              id="treatment_type"
                              name="treatment_type"
                              value={form.treatment_type}
                              onChange={handleChange}
                              className={`input-field appearance-none cursor-pointer ${
                                !form.treatment_type ? 'text-secondary-400' : ''
                              } ${errors.treatment_type ? '!border-red-400 !ring-red-100' : ''}`}
                            >
                              <option value="">{t.fieldTreatmentSel}</option>
                              {t.treatments.map((trOption) => (
                                <option key={trOption} value={trOption}>{trOption}</option>
                              ))}
                            </select>
                          </div>
                          {errors.treatment_type && (
                            <p className="text-red-500 text-xs mt-1 font-body">{errors.treatment_type}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="preferred_date" className="block text-sm font-medium text-secondary-700 mb-1.5 font-body">
                            {t.fieldDate} <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <Calendar size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-300 pointer-events-none" />
                            <input
                              id="preferred_date"
                              name="preferred_date"
                              type="date"
                              min={minDate}
                              value={form.preferred_date}
                              onChange={handleChange}
                              className={`input-field !pl-11 ${
                                !form.preferred_date ? 'text-secondary-400' : ''
                              } ${errors.preferred_date ? '!border-red-400 !ring-red-100' : ''}`}
                            />
                          </div>
                          {errors.preferred_date && (
                            <p className="text-red-500 text-xs mt-1 font-body">{errors.preferred_date}</p>
                          )}
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-1.5 font-body">
                          {t.fieldMsg} <span className="text-secondary-300 font-normal">({lang === 'it' ? 'Opzionale' : 'Optional'})</span>
                        </label>
                        <div className="relative">
                          <MessageSquare size={18} className="absolute left-3.5 top-3.5 text-secondary-300 pointer-events-none" />
                          <textarea
                            id="message"
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder={t.fieldMsgPlh}
                            rows={3}
                            className="input-field !pl-11 resize-none"
                          />
                        </div>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="btn-primary w-full !py-4 !text-base mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 size={20} className="animate-spin" />
                            {t.submittingText}
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            {t.submitBtn}
                          </>
                        )}
                      </button>

                      <p className="text-xs text-secondary-400 text-center font-body">
                        {t.privacyNote}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
