import Footer from '../../components/Footer'
import Navbar from '../../components/Navbar'
import AllIntegrations from './AllIntegrations'
import Featured from './Featured'
import IntegrationsHero from './IntegrationsHero'

export default function IntegrationsPage() {
  return (
    <>
      <Navbar />
      <main>
        <IntegrationsHero />
        <Featured />
        <AllIntegrations />
      </main>
      <Footer />
    </>
  )
}
