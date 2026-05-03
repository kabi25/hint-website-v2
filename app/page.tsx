import NavBar from '@/components/NavBar'
import HeroSection from '@/components/HeroSection'
import ProblemSection from '@/components/ProblemSection'
import IntelligenceSection from '@/components/IntelligenceSection'
import DivergenceSection from '@/components/DivergenceSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import ConciergeButton from '@/components/ConciergeButton'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <div className="container-page relative">
          <ProblemSection />
          <IntelligenceSection />
          <DivergenceSection />
          <CTASection />
        </div>
      </main>
      <Footer />
      <ConciergeButton />
    </>
  )
}
