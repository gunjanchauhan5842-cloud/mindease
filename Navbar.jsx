import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto glass-panel px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-neon-blue">
          <BrainCircuit className="w-8 h-8 drop-shadow-glow-blue" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">
            MindEase
          </span>
        </div>
        
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          <li className="hover:text-neon-blue transition-colors cursor-pointer tracking-wider">ABOUT</li>
          <li className="hover:text-neon-blue transition-colors cursor-pointer tracking-wider">FEATURES</li>
          <li className="hover:text-neon-blue transition-colors cursor-pointer tracking-wider">IMPACT</li>
        </ul>

        <button className="glow-button text-sm py-2 px-5">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
