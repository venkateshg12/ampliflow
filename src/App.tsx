import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Design1 from './designs/design-1/Design1'
import Design2 from './designs/design-2/Design2'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Design1 />
        <Design2 />
      </main>
      <Footer />
    </>
  )
}

export default App
