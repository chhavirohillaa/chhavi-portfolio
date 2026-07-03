import { motion } from "motion/react";

export const About = () => {
  // 🔽 EDIT THIS LINK TO ADD YOUR OWN PHOTO:
  // Change the link inside the quotes "" below to your own image link
  const myPhotoUrl = "https://i.ibb.co/k6D9sc6f/Whats-App-Image-2026-07-03-at-1-55-44-PM.jpg";

  return (
    <section id="about" className="py-24 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-700">
                <img src={myPhotoUrl} alt="Designer" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             </div>
             <div className="absolute top-10 -left-10 w-44 h-44 bg-accent text-dark flex flex-col items-center justify-center rounded-[32px] rotate-[-15deg] shadow-2xl font-display font-black leading-none">
                <span className="text-4xl">2+</span>
                <span className="text-sm uppercase tracking-tighter">Months Exp</span>
             </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
             <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">Designer Introduction</span>
             <h2 className="text-6xl md:text-8xl font-display font-black text-white leading-[0.85] tracking-tighter mb-10">Creative <br /> Philosophy</h2>
             <p className="text-xl text-secondary font-light leading-relaxed mb-10">
                Greetings. I am <span className="text-white font-bold">Chhavi</span>, a creative and motivated graphic designer with a strong passion for visual storytelling and brand design. 
                I thrive on exploring new challenges and opportunities that push the boundaries of my creativity and known for my creative flair and the ability to deliver impactful designs.
             </p>
             <div className="grid grid-cols-2 gap-10">
                <div>
                   <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-4">Core Expertise</h4>
                   <div className="space-y-2">
                       {["Branding", "Logo Design", "Packaging"].map(s => <div key={s} className="text-secondary font-display text-2xl font-medium flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span> {s}</div>)}
                   </div>
                </div>
                <div>
                   <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-4">Strategic Design</h4>
                   <div className="space-y-2">
                       {["UI/UX", "Social Media", "Print Media"].map(s => <div key={s} className="text-secondary font-display text-2xl font-medium flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span> {s}</div>)}
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
