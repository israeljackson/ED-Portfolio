import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Trusted from "./components/Trusted"
import Work from "./components/Work"
import Services from "./components/Services"
import Process from "./components/Process"
import About from "./components/About"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {

  return (
    <>
      <Navbar />

      <main className="pt-24">
        <Hero />

        <Trusted />

        <Work />

        <Services />

        <Process />

        <About />

        <Testimonials />

        <Contact />

        <Footer />
      </main>
    </>
  )
}

export default App
