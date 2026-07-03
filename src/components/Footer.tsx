import { motion } from "motion/react";

export const Footer = () => {
  return (
    <footer className="py-24 bg-dark relative overflow-hidden border-t border-white/5">
       <div className="container mx-auto px-6 text-center">
          <div className="text-[8vw] md:text-[12rem] font-display font-black text-white/5 leading-none tracking-tighter animate-pulse uppercase mb-8">
             Chhavi
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-display font-black text-white mb-2 tracking-tighter"
          >
             Thank's For <span className="text-accent italic">Scrolling!</span>
          </motion.h2>
          <p className="text-secondary font-light max-w-lg mx-auto mb-16">
             Don't forget that <span className="text-accent font-bold">CONTACT BUTTON</span> below if you like my portfolio! I really appreciate it!
          </p>

          <div className="flex flex-wrap justify-center gap-12 text-xs font-bold uppercase tracking-widest text-white/30">
             <a 
               href="https://www.linkedin.com/in/chhavi-rohilla-3322a7388/" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="hover:text-accent transition-colors"
             >
                LinkedIn
             </a>
             <a 
               href="https://www.behance.net/chhavirohilla1" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="hover:text-accent transition-colors"
             >
                Behance
             </a>
          </div>

          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-[0.2em] text-white/20 gap-4">
             <div>Chhavi Graphic Design Portfolio 2026</div>
             <div className="flex gap-4">
                <span>Privacy</span>
                <span>Terms</span>
             </div>
             <div>Available for Worldwide freelance</div>
          </div>
       </div>
    </footer>
  );
};
