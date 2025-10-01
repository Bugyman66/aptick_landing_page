import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Resources } from '@/components/sections/Resources'
import { Features } from '@/components/sections/Features'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { CallToAction } from '@/components/sections/CallToAction'
import { Footer } from '@/components/sections/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Resources />
      <Features />
      <HowItWorks />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default App
