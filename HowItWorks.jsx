import { motion } from 'framer-motion';
import { User, MessageCircle, Activity, Smile } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    { icon: <User />, label: "Sign Up" },
    { icon: <MessageCircle />, label: "Chat" },
    { icon: <Activity />, label: "Analyze" },
    { icon: <Smile />, label: "Relief" },
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden flex flex-col items-center">
      <div className="text-center mb-24 z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
        <p className="text-white/60">A seamless orbit from stress to serenity.</p>
      </div>

      {/* Orbit Container */}
      <div className="relative w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
        
        {/* Core Center */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 20px #b026ff", "0 0 40px #b026ff", "0 0 20px #b026ff"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute z-20 w-32 h-32 rounded-full glass-panel-glow flex items-center justify-center bg-neon-purple/20 border-neon-purple/50"
        >
          <span className="font-bold text-xl drop-shadow-glow">Mind</span>
        </motion.div>

        {/* Orbit Rings */}
        <div className="absolute inset-0 border border-white/5 rounded-full" />
        <div className="absolute inset-4 border border-white/5 rounded-full border-dashed" />
        
        {/* Orbiting Elements */}
        {steps.map((step, idx) => {
          const angle = (idx * 360) / steps.length;
          return (
            <motion.div
              key={idx}
              className="absolute w-full h-full"
              animate={{ rotate: 360 }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              <div 
                className="absolute"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${angle}deg) translateX(12rem) md:translateX(14rem) rotate(-${angle}deg)`,
                  marginTop: '-2rem',
                  marginLeft: '-2rem'
                }}
              >
                {/* Counter-rotate to keep icon upright */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="w-16 h-16 glass-panel-glow rounded-full flex flex-col items-center justify-center bg-dark-bg relative group"
                >
                  <div className="text-neon-blue group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                  <span className="absolute -bottom-8 text-xs font-semibold text-white/70 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {step.label}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default HowItWorks;
