import { motion } from 'framer-motion';
import { FaTwitter as Twitter, FaInstagram as Instagram, FaLinkedin as Linkedin } from 'react-icons/fa';
import { Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Footer background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-32 bg-neon-purple/20 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
        
        {/* Floating CTA */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to find your focus?</h2>
          <button className="glow-button px-10 py-4 text-lg">
            Join the Waitlist
          </button>
        </motion.div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 mt-10">
          <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">
            MindEase
          </div>
          
          <div className="flex gap-6 text-white/50">
            <a href="#" className="hover:text-neon-blue transition-colors drop-shadow-glow hover:scale-110 transform"><Twitter size={20} /></a>
            <a href="#" className="hover:text-neon-blue transition-colors drop-shadow-glow hover:scale-110 transform"><Instagram size={20} /></a>
            <a href="#" className="hover:text-neon-purple transition-colors drop-shadow-glow hover:scale-110 transform"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-neon-purple transition-colors drop-shadow-glow hover:scale-110 transform"><Mail size={20} /></a>
          </div>
          
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} MindEase AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
