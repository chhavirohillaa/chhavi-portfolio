import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export const SocialMedia = () => {
  const posts = [
    "https://i.ibb.co/R4bddxsw/1-Poster-drink-final.jpg",
    "https://i.ibb.co/qFy659Vj/2-Poster-perfume-final.jpg",
    "https://i.ibb.co/fdKXtbfN/3-Poster-Maggie-final.jpg",
    "https://i.ibb.co/5gVc0t6D/4-Poster-hoddie-final.jpg",
    "https://i.ibb.co/Lzdmj6WJ/5-Poster-final.jpg",
    "https://i.ibb.co/pByxW3HC/6-Poster-Drink-final.jpg",
    "https://i.ibb.co/XZcj4JcF/7-Poster-rice-final.jpg",
    "https://i.ibb.co/4ZWSbMSX/8-poster-final.jpg",
  ];

  return (
    <section id="social" className="py-24 bg-[#080808] relative overflow-hidden">
      {/* Background radial gradient for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.05)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 text-center mb-20 relative z-10">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-accent font-bold uppercase tracking-widest text-[10px] mb-2 block"
        >
          Visual Content
        </motion.span>
        <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-4 text-white">Social Media</h2>
        <p className="text-secondary max-w-sm mx-auto font-light text-sm">Visual content I crafted for social networks such as Instagram and Facebook to boost brand engagement.</p>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center gap-8">
          {/* Top 4 Posts */}
          <div className="columns-2 md:columns-4 gap-4 w-full space-y-4">
            {posts.slice(0, 4).map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 group break-inside-avoid"
              >
                <img src={post} alt="Social Post" referrerPolicy="no-referrer" className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 block" />
              </motion.div>
            ))}
          </div>

          {/* Large Featured Banner (1920x1080 Aspect) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full relative py-8"
          >
            {/* Intensive Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-accent/20 blur-[120px] rounded-full pointer-events-none opacity-50"></div>
            
            <div className="relative aspect-video rounded-[40px] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] group z-10">
               <img 
                src="https://i.ibb.co/SLX2QY8/poster-banner.jpg" 
                alt="Social Media Strategy" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
               />
               
               {/* Animated Sheen */}
               <motion.div 
                  animate={{ x: ['100%', '-100%'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg] pointer-events-none"
               ></motion.div>

               {/* Inner Border Glow on Hover */}
               <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/20 transition-colors duration-700 rounded-[40px] pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Bottom 4 Posts */}
          <div className="columns-2 md:columns-4 gap-4 w-full space-y-4">
            {posts.slice(4, 8).map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 group break-inside-avoid"
              >
                <img src={post} alt="Social Post" referrerPolicy="no-referrer" className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
