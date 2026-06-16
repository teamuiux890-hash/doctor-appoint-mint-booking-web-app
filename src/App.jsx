import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import DoctorsTeam from './components/DoctorsTeam'
import ReviewsGallery from './components/ReviewsGallery'
import FAQ from './components/FAQ'
import CTABanner from './components/CTABanner'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'

function App() {
  const [lang, setLang] = useState('it') // 'it' | 'en'

  return (
    <div className="min-h-screen bg-white">
      <Navbar lang={lang} onLanguageChange={setLang} />
      <main>
        <Hero lang={lang} />
        <TrustBar lang={lang} />
        <Services lang={lang} />
        <WhyChooseUs lang={lang} />
        <DoctorsTeam lang={lang} />
        <ReviewsGallery lang={lang} />
        <FAQ lang={lang} />
        <CTABanner lang={lang} />
        <BookingForm lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  )
}

export default App
