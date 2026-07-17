import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import MouseGlow from './components/MouseGlow';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="relative min-h-screen bg-primary-dark overflow-hidden font-sans selection:bg-accent selection:text-primary-dark"
        >
          {/* Premium Cursor Glow (follows mouse movement) */}
          <MouseGlow />

          {/* Sticky Header Navigation */}
          <Navbar />

          {/* Main Single Page Sections */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>

          {/* Custom Minimal Footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
