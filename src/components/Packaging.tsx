import { motion } from "motion/react";

export const Packaging = () => {
  const packs = [
    { 
      title: "Naturel", 
      cat: "Superfood Packaging", 
      img: "https://i.ibb.co/CKTcvHJk/1-seed-mockup-final.png" 
    },
    { 
      title: "Mirchi", 
      cat: "Pouch Design", 
      img: "https://i.ibb.co/rKcb2VnK/2-chips-mockup-final.png" 
    },
    { 
      title: "Velvet", 
      cat: "Cosmetic Labels", 
      img: "https://i.ibb.co/NggKFgJQ/3-mockup-makeup-final.png" 
    },
    { 
      title: "Aurum", 
      cat: "Premium Dry Fruits", 
      img: "https://i.ibb.co/TMzR7k6j/4-dry-fruits-mockup-final.png" 
    },
  ];

  return (
    <section id="packaging" className="py-24 bg-[#080808] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-display font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block"
          >
            Product Design
          </motion.span>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative inline-block"
          >
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter text-white uppercase italic">
              Packaging
            </h2>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-accent"></div>
          </motion.div>
        </div>

        <div className="columns-1 md:columns-2 gap-6 space-y-6 relative z-10">
          {packs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group rounded-[2px] overflow-hidden bg-[#0A0A0A] border border-white/10 cursor-pointer break-inside-avoid"
            >
              {/* Image with slight desaturation by default */}
              <img 
                src={item.img} 
                alt={item.title} 
                referrerPolicy="no-referrer" 
                className="w-full h-auto opacity-60 group-hover:opacity-100 transition-all duration-1000 grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 block" 
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12 transition-opacity duration-500">
                 <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-accent font-bold uppercase tracking-widest text-[9px] mb-1 px-1 border-l-2 border-accent"
                 >
                    {item.cat}
                 </motion.span>
                 <h3 className="text-3xl md:text-5xl font-display font-black text-white italic tracking-tighter">{item.title}</h3>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
