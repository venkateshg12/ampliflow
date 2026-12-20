import ClosingCta from '../../components/ClosingCta'
import Footer from '../../components/Footer'
import Navbar from '../../components/Navbar'
import IntegrationsDoc from './IntegrationsDoc'

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <main>
        <IntegrationsDoc />
        <ClosingCta />
      </main>
      <Footer />
    </>
  )
}
