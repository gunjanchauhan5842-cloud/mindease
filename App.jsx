import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import BackgroundParticles from './components/BackgroundParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import TechStack from './components/TechStack';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const minDeviceWidth = 768; // Only apply custom cursor on non-mobile devices
    
    if (window.innerWidth >= minDeviceWidth) {
      const handleMouseMove = (e) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div className="relative w-full text-white font-sans selection:bg-neon-purple/30 selection:text-white">
      {/* Custom Cursor Orb */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-neon-blue/40 blur-md pointer-events-none z-[100] mix-blend-screen hidden md:block"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.5
        }}
      />

      <BackgroundParticles />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Features />
        <TechStack />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}

export default App;
