import { MotionConfig } from 'motion/react'
import { ThemeProvider } from './context/ThemeContext'
import CloudBackground from './components/CloudBackground'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Certificates from './sections/Certificates'
import Contact from './sections/Contact'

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
            <About />
            <Projects />
            <Experience />
            <Certificates />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  )
}
