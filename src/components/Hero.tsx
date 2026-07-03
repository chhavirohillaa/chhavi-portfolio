import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, FileText } from "lucide-react";
import { ResumeModal } from "./ResumeModal";

export const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] bg-accent/10 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute inset-0 opacity-20 pointer-events-none -z-10 bg-[url('https://www.transparenttextures.com/patterns/pinstripe-dark.png')]"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-bold uppercase tracking-widest mb-6"
          >
            Premium Graphic Design
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.9] mb-6 capitalize tracking-tighter">
            Graphic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white/70">Designer</span>
          </h1>
          
          <p className="text-xl text-secondary max-w-lg mb-8 font-light leading-relaxed">
            Brand Identity • Social Media • Packaging • UI/UX. Crafting high-end visual experiences for global brands.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setIsResumeOpen(true)}
              className="px-8 py-4 bg-accent text-dark font-bold rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
            >
              View Resume <ArrowRight size={20} />
            </button>
            <a href="#contact" className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-2xl hover:bg-white/5 transition-colors">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-square max-w-lg mx-auto bg-card rounded-full p-8 border border-white/5">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-accent/20 rounded-full"
            ></motion.div>
            
            <motion.div 
              style={{ rotate: -5 }}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-[70%] aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-20 group"
            >
              <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800" alt="Mockup" referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </motion.div>
            
            <motion.div 
              style={{ rotate: 10 }}
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-10 left-0 w-[60%] aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-10 group"
            >
              <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800" alt="Mockup" referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};
