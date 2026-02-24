import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { FundedProject } from './sections/FundedProject'
import { Certifications } from './sections/Certifications'
import { GithubSection } from './sections/GithubSection'
import { Contact } from './sections/Contact'
import { Footer } from './components/Footer'
import { LoadingScreen } from './components/LoadingScreen'
import { Chatbot } from './components/Chatbot'

function App() {
  const [ready, setReady] = useState(false)

  // Simulate initial loading screen for a polished entrance.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen bg-background-dark text-slate-100">
      <LoadingScreen />
      <Navbar />

      <AnimatePresence mode="wait">
        {ready && (
          <motion.main
            key="main"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <FundedProject />
            <Certifications />
            <GithubSection />
            <Contact />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>

      <Chatbot />
    </div>
  )
}

export default App
