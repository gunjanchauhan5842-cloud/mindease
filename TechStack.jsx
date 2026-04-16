import { motion } from 'framer-motion';

const TechStack = () => {
  const techs = [
    { name: 'React', color: '#61DAFB' },
    { name: 'Node.js', color: '#339933' },
    { name: 'Firebase', color: '#FFCA28' },
    { name: 'Claude API', color: '#D97757' },
    { name: 'Maps API', color: '#4285F4' },
  ];

  return (
    <section className="py-20 bg-black/40 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-sm font-semibold text-white/50 mb-10 tracking-widest uppercase">
          Powered By Planetary Scale Tech
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              animate={{ 
                y: [0, -10, 0],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut"
              }}
              className="flex flex-col items-center gap-3 group cursor-default"
            >
              <div 
                className="w-16 h-16 rounded-full glass-panel flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ boxShadow: `0 0 15px ${tech.color}40`, border: `1px solid ${tech.color}40` }}
              >
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: tech.color, boxShadow: `0 0 10px ${tech.color}` }}
                />
              </div>
              <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
