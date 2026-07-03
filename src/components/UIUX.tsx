import { motion } from "motion/react";
import { useState } from "react";

export const UIUX = () => {
  const [activeView, setActiveView] = useState<'legacy' | 'redesign'>('redesign');

  return (
    <section id="uiux" className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-xs mb-2 block">Interface</span>
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-4">UI UX</h2>
          <p className="text-secondary max-w-lg mx-auto font-light">I Design seamless UI/UX for apps and websites that combine clarity, usability, and visual appeal.</p>
        </div>

        <div className="space-y-24">
          {/* Mockup Duo */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full bg-[#151515] rounded-[40px] p-8 md:p-20 shadow-2xl relative overflow-hidden flex flex-col items-center text-center"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px]"></div>
            <div className="max-w-3xl space-y-8 relative z-10">
               <div className="px-4 py-1.5 bg-accent/20 rounded-full text-accent font-bold uppercase tracking-widest text-xs inline-block">Featured Case Study</div>
               <h3 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter leading-[0.9]">Steam Store Redesign</h3>
               <p className="text-secondary text-lg font-light leading-relaxed max-w-2xl mx-auto">
                  Modernizing the gaming ecosystem with a focus on dark-themed high-fidelity UI and seamless navigation across desktop and mobile devices.
               </p>
               <div className="flex justify-center gap-12">
                  <div>
                     <div className="text-white font-black text-3xl">40%</div>
                     <div className="text-[10px] uppercase tracking-widest font-bold text-secondary">Load Speed</div>
                  </div>
                  <div>
                     <div className="text-accent font-black text-3xl">90%</div>
                     <div className="text-[10px] uppercase tracking-widest font-bold text-secondary">Engagement</div>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Before/After Screen - Clickable Toggle */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
             <div 
               className={`flex flex-col gap-4 cursor-pointer transition-all duration-700 ${activeView === 'legacy' ? 'opacity-100 scale-100' : 'opacity-30 scale-[0.98]'}`}
               onClick={() => setActiveView('legacy')}
             >
                <span className={`text-[10px] uppercase font-bold tracking-[0.3em] px-4 py-1.5 rounded-sm inline-block w-fit transition-colors duration-500 ${activeView === 'legacy' ? 'bg-white/10 text-white' : 'text-secondary opacity-50'}`}>Legacy UI</span>
                <div className={`rounded-3xl overflow-hidden border-2 transition-all duration-1000 ${activeView === 'legacy' ? 'border-accent shadow-[0_0_80px_rgba(198,255,0,0.15)] ring-4 ring-accent/5 grayscale-0' : 'border-white/10 grayscale brightness-50'}`}>
                   <img src="https://i.ibb.co/bMwTXzDV/Ui-ux-before-final.jpg" alt="Before" className="w-full" referrerPolicy="no-referrer" />
                </div>
             </div>

             <div 
               className={`flex flex-col gap-4 cursor-pointer transition-all duration-700 ${activeView === 'redesign' ? 'opacity-100 scale-100' : 'opacity-30 scale-[0.98]'}`}
               onClick={() => setActiveView('redesign')}
             >
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] uppercase font-bold tracking-[0.3em] px-4 py-1.5 rounded-sm inline-block w-fit transition-colors duration-500 ${activeView === 'redesign' ? 'bg-accent/20 text-accent' : 'text-secondary opacity-50'}`}>Chhavi Redesign</span>
                  {activeView !== 'redesign' && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-[8px] text-accent font-bold uppercase tracking-widest animate-pulse"
                    >
                      Click to View Redesign
                    </motion.span>
                  )}
                </div>
                <div className={`rounded-3xl overflow-hidden transition-all duration-1000 border-2 ${activeView === 'redesign' ? 'border-accent shadow-[0_0_80px_rgba(198,255,0,0.15)] ring-4 ring-accent/5' : 'border-white/5 opacity-40'}`}>
                   <img src="https://i.ibb.co/gLmxFXzD/ui-ux-straeam.jpg" alt="After" className="w-full" referrerPolicy="no-referrer" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
