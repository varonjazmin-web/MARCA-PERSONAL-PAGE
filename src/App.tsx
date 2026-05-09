import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Services from './components/Services/Services'
import Testimonials from './components/Testimonials/Testimonials'
import CTA from './components/CTA/CTA'
import Footer from './components/Footer/Footer'
import MouseGlow from './components/UI/MouseGlow'
import ErrorBoundary from './components/UI/ErrorBoundary'

export default function App() {
  return (
    <>
    <ErrorBoundary fallback={<div style={{ background: '#060720', color: 'white', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Ha ocurrido un error al cargar la página. Por favor, refresca la pestaña.</div>}>
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </ErrorBoundary>
    </>
  )
}
