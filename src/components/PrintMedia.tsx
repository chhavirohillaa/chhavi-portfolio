import { motion } from "motion/react";

export const PrintMedia = () => {
  const brochures = [
    { title: "Hexagome", cat: "Trifold", img: "https://i.ibb.co/Gv93Htn3/Trifold-Brochure.jpg" },
    { title: "Corporate Profile", cat: "Booklet", img: "https://i.ibb.co/TDR7cttx/booklet.png" },
    { title: "Event Promo", cat: "Flyer", img: "https://i.ibb.co/G4d9PHyJ/POSTER.png" },
    { title: "Product Lookbook", cat: "Square Fold", img: "https://i.ibb.co/JFyZmGTV/iphone.png" },
  ];

  const billboards = [
    { 
      title: "Hexagome", 
      cat: "Premium Billboard", 
      img: "https://i.ibb.co/8nPRnQgs/1-Bill-board-final.png" 
    },
    { 
      title: "Bgmi", 
      cat: "Metro station Ad", 
      img: "https://i.ibb.co/vxXvVvrx/billbaord-3-final.png" 
    },
    { 
      title: "Elevate", 
      cat: "Property Billboard", 
      img: "https://i.ibb.co/4nFr5pGf/bill-board-2-final.png" 
    },
  ];

  const standees = [
    { title: "Business Conf", cat: "Roll-up", img: "https://i.ibb.co/KpmvJdpJ/standee-1.png" },
    { title: "Premium Shop", cat: "Banner", img: "https://i.ibb.co/KppxFmFC/standee-2-final.png" },
    { title: "Grand Opening", cat: "Vertical Design", img: "https://i.ibb.co/Rphqnrb7/standee-3.png" },
  ];

  return (
    <section id="print" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Section Header - Styled like requested */}
        <div className="mb-24 border border-white/10 p-12 md:p-16 text-center relative group">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-accent/50 group-hover:w-48 transition-all duration-700"></div>
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="text-6xl md:text-9xl font-display font-black text-accent uppercase tracking-tighter mb-4"
           >
              Print Media
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] opacity-80"
           >
              High-quality print designs to enhance offline brand presence
           </motion.p>
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-px bg-accent/50 group-hover:w-48 transition-all duration-700"></div>
        </div>

        {/* BROCHURE SECTION */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase italic tracking-tighter">
              Brochure<span className="text-accent not-italic">Design</span>
            </h2>
            <div className="h-[1px] flex-grow bg-white/10"></div>
          </div>

          <div className="columns-1 md:columns-2 gap-6 space-y-6">
            {brochures.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group rounded-sm overflow-hidden bg-[#0A0A0A] border border-white/5 cursor-pointer break-inside-avoid"
              >
                <img src={item.img} alt={item.title} className="w-full h-auto opacity-70 group-hover:opacity-100 transition-all duration-700 block" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
                  <span className="text-accent font-bold uppercase tracking-widest text-[8px] mb-1">{item.cat}</span>
                  <h3 className="text-xl md:text-2xl font-display font-black text-white italic tracking-tighter">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* BILLBOARD SECTION */}
        <div className="mb-32">
          <div className="flex items-center justify-end gap-4 mb-12">
            <div className="h-[1px] flex-grow bg-white/10"></div>
            <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase italic tracking-tighter">
              Billboard<span className="text-accent not-italic">Design</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {billboards.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative group rounded-sm overflow-hidden bg-[#0A0A0A] border border-white/5 cursor-pointer ${item.title === "Elevate" ? "md:col-span-2" : ""}`}
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-auto opacity-70 group-hover:opacity-100 transition-all duration-700 block" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6 md:p-12">
                  <span className="text-accent font-bold uppercase tracking-widest text-[8px] mb-2 px-2 bg-accent/10 border-l border-accent w-fit">{item.cat}</span>
                  <h3 className="text-3xl md:text-6xl font-display font-black text-white italic tracking-tighter leading-none">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* STANDEE SECTION */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase italic tracking-tighter">
              Standee<span className="text-accent not-italic">Design</span>
            </h2>
            <div className="h-[1px] flex-grow bg-white/10"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {standees.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/5 cursor-pointer aspect-[1/2.5] max-h-[600px] mx-auto w-full max-w-[280px]"
              >
                <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-black via-black/50 to-transparent">
                  <span className="text-accent font-bold uppercase tracking-widest text-[8px] mb-1 block">{item.cat}</span>
                  <h3 className="text-2xl font-display font-black text-white italic tracking-tighter leading-none">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
