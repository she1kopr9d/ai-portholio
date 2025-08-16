import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './contexts/LanguageContext'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Terminal from './components/Terminal'
import MatrixRain from './components/MatrixRain'

function App() {
  const [currentSection, setCurrentSection] = useState('home')
  const [terminalOpen, setTerminalOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-dark-bg relative overflow-x-hidden">
        {/* Matrix Rain Background */}
        <MatrixRain />
        
        {/* Terminal Toggle */}
        <button
          onClick={() => setTerminalOpen(!terminalOpen)}
          className="fixed top-20 right-4 z-50 bg-card-bg border border-terminal-green text-terminal-green px-4 py-2 rounded-lg hover-glow font-code text-sm"
        >
          {terminalOpen ? '> close_terminal' : '> open_terminal'}
        </button>

        {/* Terminal */}
        <AnimatePresence>
          {terminalOpen && (
            <Terminal onClose={() => setTerminalOpen(false)} />
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="relative z-10">
          <Header currentSection={currentSection} />
          
          <main>
            <section id="home" className="min-h-screen">
              <Hero />
            </section>
            
            <section id="about" className="min-h-screen py-20">
              <About />
            </section>
            
            <section id="skills" className="min-h-screen py-20">
              <Skills />
            </section>
            
            <section id="projects" className="min-h-screen py-20">
              <Projects />
            </section>
            
            <section id="contact" className="min-h-screen py-20">
              <Contact />
            </section>
          </main>
        </div>

        {/* Floating Code Elements */}
        <div className="fixed top-20 left-10 text-terminal-green/20 text-xs font-code pointer-events-none floating">
          <pre>{`const developer = {
  name: "Programmer",
  passion: "Coding",
  status: "Always Learning"
}`}</pre>
        </div>
        
        <div className="fixed bottom-20 right-10 text-neon-blue/20 text-xs font-code pointer-events-none floating" style={{ animationDelay: '2s' }}>
          <pre>{`function createAmazing() {
  return "Something Awesome";
}`}</pre>
        </div>
      </div>
    </LanguageProvider>
  )
}

export default App
