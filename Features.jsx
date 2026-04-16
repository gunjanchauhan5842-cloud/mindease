import { motion } from 'framer-motion';
import { Activity, BookOpen, Stethoscope } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: "Emotion Detection",
      desc: "Advanced sentiment analysis that 'reads between the lines' of your text to identify stress triggers accurately.",
      icon: <Activity size={32} className="text-neon-purple" />,
      delay: 0.1
    },
    {
      title: "Academic Sync",
      desc: "Integrates with your calendar to understand when finals and major deadlines are approaching, proactively checking in.",
      icon: <BookOpen size={32} className="text-blue-400" />,
      delay: 0.3
    },
    {
      title: "Therapist Finder",
      desc: "When AI isn't enough, seamlessly transition to finding a certified human therapist nearby, mapped directly in the app.",
      icon: <Stethoscope size={32} className="text-neon-blue" />,
      delay: 0.5
    }
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto my-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple overflow-visible drop-shadow-glow">Features</span></h2>
        <p className="text-white/60">Tools built explicitly to navigate the academic stress galaxy.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 perspective-1000">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, rotateX: -20, y: 50 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: f.delay }}
            whileHover={{ 
              translateZ: 30, 
              rotateX: 5, 
              rotateY: -5,
              scale: 1.05
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="glass-panel-glow p-8 h-full flex flex-col justify-start relative group"
          >
            <div className="mb-6 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:shadow-glow transition-all duration-300 transform group-hover:scale-110">
              {f.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
            <p className="text-white/70 leading-relaxed text-sm">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
