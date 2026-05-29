import { ModalProvider } from '@/components/landing/modal-provider'
import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { TrustBar } from '@/components/landing/trust-bar'
import { Services } from '@/components/landing/services'
import { About } from '@/components/landing/about'
import { SocialProof } from '@/components/landing/social-proof'
import { Pricing } from '@/components/landing/pricing'
import { Guarantee } from '@/components/landing/guarantee'
import { FinalCTA } from '@/components/landing/final-cta'
import { Footer } from '@/components/landing/footer'

export default function LuminaDentalStudio() {
  return (
    <ModalProvider>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <SocialProof />
        <Pricing />
        <Guarantee />
        <FinalCTA />
      </main>
      <Footer />
    </ModalProvider>
  )
}
