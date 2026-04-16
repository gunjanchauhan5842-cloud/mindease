import { motion } from 'framer-motion';

const Counter = ({ from, to, title, suffix = "" }) => {
  // A simple counter effect could use animated framer values, but for static presentation 
  // we will use framer motion to simple scale it up, normally we'd use useMotionValue + animate
  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-panel p-6 flex flex-col items-center justify-center"
    >
      <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 mb-2 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
        {to}{suffix}
      </div>
      <div className="text-sm font-semibold text-neon-blue uppercase tracking-widest">{title}</div>
    </motion.div>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
        <Counter to="15" title="Universities" suffix="+" />
        <Counter to="20k" title="Students Helped" suffix="+" />
        <Counter to="85" title="Stress Reduced" suffix="%" />
        <Counter to="4.9" title="App Rating" suffix="/5" />
      </div>

      <div className="relative glass-panel-glow p-8 md:p-12 text-center rounded-3xl mx-auto max-w-3xl">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-6xl text-neon-purple/50">"</div>
        <p className="text-xl md:text-2xl font-light italic text-white/90 mb-8 leading-relaxed relative z-10 pt-4">
          MindEase feels like talking to a friend who actually understands cognitive load. 
          It helped me break down my thesis panic into manageable, floating pieces.
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
          <div className="text-left">
            <h4 className="font-bold text-white">Sarah Jenkins</h4>
            <p className="text-xs text-neon-blue">Grad Student, Stanford</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
