import React from 'react'
import Hero from './section/Hero'
import ShowcaseSection from './section/ShowcaseSection'
import Navbar from './components/Navbar'
import LogoSection from './components/LogoSection'
import FeatureCards from './section/FeatureCards'
import ExperienceSection from './section/ExperienceSection'
import TechStack from './section/TechStack'
import Testimonials from './components/Testimonials'
import Contact from './section/Contact'
import Footer from './section/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />  
      <ShowcaseSection />
      <LogoSection />
      <FeatureCards />
      <ExperienceSection />
      <TechStack />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
