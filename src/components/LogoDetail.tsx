import { useEffect } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";

export const LogoDetail = ({ logo, onClose }: { logo: any, onClose: () => void }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
    >
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-dark/95 backdrop-blur-2xl"
      ></motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="w-full max-w-7xl max-h-[90vh] bg-card rounded-[40px] overflow-hidden relative shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 flex flex-col"
      >
        {/* Navigation Bar */}
        <div className="flex justify-between items-center px-10 py-8 border-b border-white/5 bg-card/50 backdrop-blur-md z-20">
           <div className="flex items-center gap-4 text-white/40">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{logo.industry}</span>
              <div className="w-1 h-1 rounded-full bg-white/10"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{logo.year}</span>
           </div>
           
           <button onClick={onClose} className="group flex items-center gap-4 text-secondary hover:text-white transition-all">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity">Back to Folio</span>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-dark group-hover:border-accent transition-all duration-300">
                 <X size={20} />
              </div>
           </button>
        </div>

        {/* content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-10 md:p-20">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-start">
              
              {/* Left Pillar: Story */}
              <div className="lg:col-span-5 space-y-16">
                 <motion.div
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 }}
                 >
                    <h2 className="text-6xl md:text-8xl font-display font-black text-white tracking-tighter mb-10 leading-none">
                       {logo.name}
                    </h2>
                    
                    <div className="space-y-8">
                       <div className="relative pl-6">
                          <div className="absolute left-0 top-0 bottom-0 w-px bg-accent"></div>
                          <h4 className="text-lg md:text-xl font-display font-bold text-accent mb-4 tracking-tight uppercase">{logo.concept}</h4>
                          <p className="text-secondary text-lg font-light leading-relaxed max-w-sm">
                             {logo.description}
                          </p>
                       </div>
                    </div>
                 </motion.div>

                 {/* Information Grid */}
                 <div className="space-y-12">
                    <div className="h-px w-full bg-white/5"></div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-12">
                       {/* Technical Specs */}
                       <div className="space-y-10">
                          <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:gap-20">
                             <div>
                                <h5 className="text-white/20 text-[9px] font-bold uppercase tracking-[0.25em] mb-6">Palette</h5>
                                <div className="flex gap-2.5">
                                   {logo.palette.map((color: string) => (
                                      <div key={color} className="w-10 h-10 rounded-2xl border border-white/10 shadow-inner group relative cursor-help" style={{ backgroundColor: color }}>
                                         <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-dark text-accent text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/5">{color}</div>
                                      </div>
                                   ))}
                                </div>
                             </div>
                             
                             <div>
                                <h5 className="text-white/20 text-[9px] font-bold uppercase tracking-[0.25em] mb-6">Typefaces</h5>
                                <div className="text-white font-display text-xl font-black tracking-tight">{logo.typography}</div>
                             </div>
                          </div>
                          
                          <div>
                             <h5 className="text-white/20 text-[9px] font-bold uppercase tracking-[0.25em] mb-6">Applications</h5>
                             <div className="flex flex-wrap gap-2">
                                {logo.tags.map((tag: string) => (
                                   <span key={tag} className="text-[9px] font-bold uppercase tracking-[0.15em] text-secondary border border-white/5 px-5 py-2 rounded-full bg-white/[0.02]">{tag}</span>
                                ))}
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Right Pillar: Execution */}
              <div className="lg:col-span-7">
                 <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    whileHover={{ scale: 1.01 }}
                    className="relative group rounded-[40px] overflow-hidden border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.3)] transition-all duration-700 aspect-[4/5] sm:aspect-auto"
                 >
                    <img 
                      src={logo.mockups[0]} 
                      alt={logo.name} 
                      className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent"></div>
                    
                    {/* Floating Detail Badge */}
                    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                       <div className="bg-dark/80 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-2xl">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-accent">High Fidelity Presentation</span>
                       </div>
                    </div>
                 </motion.div>
              </div>

           </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
