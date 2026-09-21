import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/landing/Hero.jsx'
import StatsBar from '../components/landing/StatsBar.jsx'
import TemplatesPreview from '../components/landing/TemplatesPreview.jsx'
import HowItWorks from '../components/landing/HowItWorks.jsx'
import Features from '../components/landing/Features.jsx'
import WhyChooseUs from '../components/landing/WhyChooseUs.jsx'
import Testimonials from '../components/landing/Testimonials.jsx'
import FAQ from '../components/landing/FAQ.jsx'
import Footer from '../components/landing/Footer.jsx'

export default function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <TemplatesPreview />
      <HowItWorks />
      <Features />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  )
}
