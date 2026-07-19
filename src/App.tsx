import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AppPreview } from './components/sections/AppPreview'
import { FAQ } from './components/sections/FAQ'
import { FinalCTA } from './components/sections/FinalCTA'
import { Hero } from './components/sections/Hero'
import { HowItWorks } from './components/sections/HowItWorks'
import { Impact } from './components/sections/Impact'
import { Testimonials } from './components/sections/Testimonials'
import { WhatIsAfriClay } from './components/sections/WhatIsAfriClay'
import { WhyChoose } from './components/sections/WhyChoose'

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <WhatIsAfriClay />
        <HowItWorks />
        <WhyChoose />
        <AppPreview />
        <Impact />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
