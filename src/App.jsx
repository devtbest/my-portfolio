import Navbar from './components/navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Learning from './components/Learning'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
function App() {
  return (
    <div className="min-h-screen bg-[#09090F] text-white"> 
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute
      focus:top-4 focus:left-4 focus:z-[100]
      focus:bg-blue-600 focus:text-white
      focus:px-4 focus:py-2 focus:rounded-lg"
   >
      Skip to main content
   </a>

    <Navbar />

    <main id="main-content">

      <Hero />

      <Reveal>
        <About />
      </Reveal>

      <Reveal delay={100}>
        <Skills />
      </Reveal>

      <Reveal delay={100}>
        <Learning />
      </Reveal>

      <Reveal delay={100}>
        <Projects />
      </Reveal>

      <Reveal delay={100}>
        <Contact />
      </Reveal>

      </main>

      <Footer />

      </div>
  )
}

export default App