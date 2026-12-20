import Footer from '../../components/Footer'
import Navbar from '../../components/Navbar'
import AgencySeats from './AgencySeats'
import ComparePlans from './ComparePlans'
import Faq from './Faq'
import PricingHero from './PricingHero'
import SafetyEngine from './SafetyEngine'

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <PricingHero />
        <SafetyEngine />
        <ComparePlans />
        <AgencySeats />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
