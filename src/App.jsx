import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import SalesExperience from './components/SalesExperience';
import Certifications from './components/Certifications';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  // Hide default cursor on desktop
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch) {
      document.body.style.cursor = 'none';
    }
    return () => { document.body.style.cursor = ''; };
  }, []);

  return (
    <div className="relative bg-[#080808] min-h-screen overflow-x-hidden">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" aria-hidden="true" />

      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <SalesExperience />
        <Certifications />
        <Beyond />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
