import { motion } from 'framer-motion';
import { HeartPulse, Brain, Shield } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Brain className="w-10 h-10 text-neon-blue" />,
      title: "Adaptive AI",
      desc: "An intelligent companion that learns your emotional patterns and adapts its responses to provide the right support at the right time."
    },
    {
      icon: <HeartPulse className="w-10 h-10 text-neon-purple" />,
      title: "Empathetic Core",
      desc: "Designed with cognitive behavioral principles to help you process academic anxiety through guided conversations."
    },
    {
      icon: <Shield className="w-10 h-10 text-white" />,
      title: "Safe Space",
      desc: "100% confidential and secure. Your thoughts and feelings are protected in a judgment-free zero-gravity environment."
    }
  ];

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What is <span className="text-neon-purple drop-shadow-glow">MindEase</span>?
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            We are redefining mental wellness for students. Like floating in zero-gravity, MindEase removes the weight of academic pressure through intelligent, empathetic AI conversations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ 
                y: -10, 
                transition: { duration: 0.3 } 
              }}
              className="glass-panel-glow p-8 flex flex-col items-center text-center cursor-default h-full"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 shadow-glow border border-white/10">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
