import { motion, useScroll, useTransform } from 'framer-motion';
import { MessageSquareText, Sparkles } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          style={{ y: y2 }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-neon-blue/30 text-neon-blue text-sm font-medium mb-6">
            <Sparkles size={16} />
            <span>AI-Powered Mental Health</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Find calm in the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple drop-shadow-glow">
              zero-gravity
            </span> of your mind.
          </h1>
          
          <p className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed">
            Your AI Companion for Academic Stress. Experience a safe, interactive space that adapts to your emotional needs with soft guidance and deep empathy.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="glow-button">
              Start Chatting
            </button>
            <button className="glass-button">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Floating Mockup */}
        <motion.div 
          style={{ y: y1 }}
          className="relative h-[600px] w-full z-10 hidden lg:block"
        >
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-10 right-10 w-full max-w-md glass-panel-glow p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple p-[2px]">
                  <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-neon-blue" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">MindEase AI</h3>
                  <span className="text-xs text-neon-blue flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span> Online
                  </span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="glass-panel p-3 text-sm text-white/80 w-[80%] rounded-tr-none">
                Hi there! Academic stress can feel heavy. How are you feeling today?
              </div>
              <div className="glass-panel bg-neon-purple/20 border-neon-purple/30 p-3 text-sm text-white/90 w-[70%] ml-auto rounded-tl-none">
                I'm overwhelmed with finals coming up...
              </div>
              <div className="glass-panel p-3 text-sm text-white/80 w-[85%] rounded-tr-none">
                It's completely normal to feel that way. Let's take a deep breath together. Want to break down your tasks into smaller steps?
              </div>
            </div>
            
            <div className="relative">
              <input 
                type="text" 
                disabled
                placeholder="Type your message..." 
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-5 text-sm outline-none text-white/50 placeholder:text-white/30"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-neon-purple/30 rounded-full text-neon-purple">
                <MessageSquareText size={16} />
              </button>
            </div>
          </motion.div>
          
          {/* Decorative small floating cards */}
          <motion.div
             animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute bottom-20 -left-10 glass-panel p-4 flex items-center gap-3 backdrop-blur-3xl border-neon-blue/20"
          >
            <div className="text-4xl">🧘‍♀️</div>
            <div>
              <p className="text-xs text-white/50">Stress Level</p>
              <p className="text-sm font-semibold text-neon-blue">Decreasing...</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
