import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import TrustBar from './components/TrustBar'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import WhoWeServe from './components/WhoWeServe'
import ApproachSection from './components/ApproachSection'
import FounderSection from './components/FounderSection'
import TeamSection from './components/TeamSection'
import TestimonialsSection from './components/TestimonialsSection'
import FinalCTA from './components/FinalCTA'
import ContactSection from './components/ContactSection'

function App() {
  

  return (
    <>
      <Navbar />
      <HeroSection />
      <TrustBar />
      <AboutSection />
      <ServicesSection />
      <WhoWeServe />
      <ApproachSection />
      <FounderSection />
      <TeamSection />
      <TestimonialsSection />
      <FinalCTA />
      <ContactSection />
    </>
  )
}

export default App
