import { Suspense, lazy } from 'react'
import { MotionConfig } from 'motion/react'
import { ThemeProvider } from './context/ThemeContext'
import CloudBackground from './components/CloudBackground'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'

const About = lazy(() => import('./sections/About'))
const Projects = lazy(() => import('./sections/Projects'))
const Experience = lazy(() => import('./sections/Experience'))
const Certificates = lazy(() => import('./sections/Certificates'))
const Contact = lazy(() => import('./sections/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function SectionFallback({ id, minHeight }) {
  return <section id={id} aria-busy="true" className={`w-full ${minHeight}`} />
}

/**
 * Root application — Day/Night Grid Background, Navbar, all portfolio sections, and Footer.
 */
export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative isolate min-h-screen w-full text-[#0F172A] dark:text-slate-100 transition-colors duration-500 ease-in-out">
          <CloudBackground />
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <Suspense fallback={<SectionFallback id="about" minHeight="min-h-[700px]" />}>
              <About />
            </Suspense>
            <Suspense fallback={<SectionFallback id="projects" minHeight="min-h-[700px]" />}>
              <Projects />
            </Suspense>
            <Suspense fallback={<SectionFallback id="experience" minHeight="min-h-[600px]" />}>
              <Experience />
            </Suspense>
            <Suspense fallback={<SectionFallback id="certificates" minHeight="min-h-[650px]" />}>
              <Certificates />
            </Suspense>
            <Suspense fallback={<SectionFallback id="contact" minHeight="min-h-[600px]" />}>
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={<div className="h-44 w-full" aria-hidden="true" />}>
            <Footer />
          </Suspense>
        </div>
      </MotionConfig>
    </ThemeProvider>
  )
}
