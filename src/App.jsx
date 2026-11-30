import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import EventsSection from './components/EventsSection'
import Gallery from './components/Gallery'
import VideoHighlights from './components/VideoHighlights'
import Achievements from './components/Achievements'
import Community from './components/Community'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded focus:bg-gold-500 focus:px-4 focus:py-3 focus:font-bold focus:text-navy-950">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <EventsSection />
        <Gallery />
        <VideoHighlights />
        <Achievements />
        <Community />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
