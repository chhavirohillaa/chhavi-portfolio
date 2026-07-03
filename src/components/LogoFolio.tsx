import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { LogoDetail } from "./LogoDetail";

export const LogoFolio = () => {
  const [selectedLogo, setSelectedLogo] = useState<any>(null);

  const logos = [
    { 
      name: "Rasoiya", 
      industry: "Indian Kitchen", 
      year: "2024",
      img: "https://i.ibb.co/XxhMqMj5/1-logo-rasoiya-final.jpg",
      concept: "WARMTH & AUTHENTICITY",
      description: "A bold and modern brand identity for an authentic Indian kitchen inspired by traditional flavors and rich culinary heritage. The logo combines a flaming spoon symbol with clean typography to represent passion, freshness, and handcrafted cooking experiences.",
      palette: ["#E88C2A", "#5B463F",],
      typography: "Poppins",
      tags: ["Restaurant Branding", "kitchen", "Food Packaging"],
      mockups: [
        "https://i.ibb.co/XxhMqMj5/1-logo-rasoiya-final.jpg",
      ]
    },
    { 
      name: "Novara", 
      industry: "Tech & AI Software", 
      year: "2023",
      img: "https://i.ibb.co/bg6ZtmkZ/2-logo-Novara-final.jpg",
      concept: "INNOVATION & PRECISION",
      description: "A futuristic and professional brand identity designed for a modern tech and AI software company. The geometric “N” symbol represents innovation, connectivity, and digital transformation, while the clean typography reflects intelligence, trust, and advanced technology solutions.",
      palette: ["#13416d", "#D9D9D9",],
      typography: "Orbitron",
      tags: ["AI Software Platform", "SaaS Dashboard", "Corporate Identity"],
      mockups: [
        "https://i.ibb.co/bg6ZtmkZ/2-logo-Novara-final.jpg"
      ]
    },
    { 
      name: "Joel", 
      industry: "Luxury Apparel", 
      year: "2024",
      img: "https://i.ibb.co/3yy0z3SK/3-logo-Joel-final.jpg",
      concept: "ELEGANCE & TIMELESS FASHION",
      description: "A sophisticated luxury apparel brand identity crafted with minimal elegance and premium aesthetics. The refined serif typography reflects exclusivity, confidence, and timeless fashion, making the brand feel modern yet classic.",
      palette: ["#f2f3ee", "#0A0A0A",],
      typography: "Didot",
      tags: ["Luxury Fashion", "Boutique Identity", "Premium Shopping"],
      mockups: [
        "https://i.ibb.co/3yy0z3SK/3-logo-Joel-final.jpg"
      ]
    },
    { 
      name: "Ashram", 
      industry: "Hotel & Resort", 
      year: "2023",
      img: "https://i.ibb.co/vv4jmr98/4-logo-Ashram-final.jpg",
      concept: "SERENITY & LUXURY",
      description: "A refined and elegant brand identity created for a premium hotel and resort experience. The minimalist typography and geometric symbols represent peace, sophistication, and a deep connection with nature, offering guests a calm and luxurious escape.",
      palette: ["#f2eee5", "#2d4f3b",],
      typography: "Cinzel",
      tags: ["Luxury Fashion", "Boutique Identity", "Premium Shopping"],
      mockups: [
        "https://i.ibb.co/vv4jmr98/4-logo-Ashram-final.jpg"
      ]
    },
    { 
      name: "Ecogrow", 
      industry: "Sustainable Solutions", 
      year: "2024",
      img: "https://i.ibb.co/WNTfGLWv/5-logo-eco-final.jpg",
      concept: "NATURE & SUSTAINABLE GROWTH",
      description: "A fresh and modern brand identity created for an eco-conscious company. The logo cleverly combines the letters 'e' and 'g' with organic leaf motifs, representing continuous growth, nature, and sustainable solutions for a greener tomorrow.",
      palette: ["#2ba396", "#8ac46d", "#414a51"],
      typography: "Montserrat",
      tags: ["Eco-friendly", "Sustainability", "Green Tech"],
      mockups: [
        "https://i.ibb.co/WNTfGLWv/5-logo-eco-final.jpg"
      ]
    },
    { 
      name: "The Iron kettle", 
      industry: "Coffie.co", 
      year: "2023",
      img: "https://i.ibb.co/7t5qYmV3/6-logo-coffie-final.jpg",
      concept: "RUSTIC & ARTISANAL",
      description: "A vintage, handcrafted brand identity designed for an artisanal coffee roaster. The emblem features a detailed woodcut-style illustration of a steaming iron kettle, surrounded by roasted coffee beans and botanical elements, evoking a classic, earthy, and organic coffee experience.",
      palette: ["#2c2825", "#cdb89e"],
      typography: "Distressed Stamp",
      tags: ["Cafe", "Vintage", "Artisanal"],
      mockups: [
        "https://i.ibb.co/7t5qYmV3/6-logo-coffie-final.jpg"
      ]
    },
    { 
      name: "Krafted", 
      industry: "Creation", 
      year: "2024",
      img: "https://i.ibb.co/mVvWZdFf/7-logo-krafted-final.jpg",
      concept: "FREEDOM & HANDCRAFTED ELEGANCE",
      description: "A minimalist and artistic brand identity featuring a continuous line drawing of a flying bird. This elegant design conveys a sense of freedom, creativity, and artisanal craftsmanship, perfectly complemented by the organic, handwritten typography.",
      palette: ["#1a1a1a", "#efebe4"],
      typography: "Handwritten",
      tags: ["Handmade", "Line Art", "Creative Studio"],
      mockups: [
        "https://i.ibb.co/mVvWZdFf/7-logo-krafted-final.jpg"
      ]
    },
    { 
      name: "Forest & Stone", 
      industry: "Design Studio", 
      year: "2023",
      img: "https://i.ibb.co/Y4Qhdk2V/8-logo-Stone-final.jpg",
      concept: "ORGANIC STRENGTH & NATURAL HARMONY",
      description: "A refined and earthy brand identity that captures the essence of nature. The hand-drawn sketch of an oak leaf and a solid stone symbolizes the perfect balance between organic growth and strong foundations, paired with elegant typography for a sophisticated yet grounded appeal.",
      palette: ["#1a3c2f", "#222222", "#f4f3ef"],
      typography: "Elegant Serif",
      tags: ["Design Studio", "Organic", "Minimalist"],
      mockups: [
        "https://i.ibb.co/Y4Qhdk2V/8-logo-Stone-final.jpg"
      ]
    },
  ];

  return (
    <section id="logos" className="py-24 bg-dark relative">
      <div className="container mx-auto px-6 text-center mb-16">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <span className="text-accent font-bold uppercase tracking-widest text-xs mb-2 block">Curation</span>
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-4">Logo Folio</h2>
          <p className="text-secondary max-w-sm mx-auto font-light">My logofolio highlighting custom logos I designed to align with clients' visions.</p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {logos.map((logo, i) => (
          <motion.div
            key={logo.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedLogo(logo)}
            className="group bg-white p-6 md:p-8 rounded-[32px] aspect-square flex flex-col items-center justify-center relative overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 border border-transparent hover:border-accent/30"
          >
            <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
            
            {/* Hover Glow */}
            <div className="absolute -inset-2 bg-accent opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500"></div>

            <div className="w-20 h-20 mb-6 flex items-center justify-center relative">
               <img src={logo.img} alt={logo.name} className="w-full h-full object-cover rounded-2xl filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            </div>
            
            <div className="text-center relative z-10">
              <span className="text-dark font-display font-black tracking-tight text-2xl mb-1 block">{logo.name}</span>
              <span className="text-black/40 text-[10px] uppercase font-bold tracking-widest">{logo.industry}</span>
            </div>

            {/* Link Indicator */}
            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 transition-all text-accent">
               <ArrowUpRight size={20} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedLogo && (
          <LogoDetail 
            logo={selectedLogo} 
            onClose={() => setSelectedLogo(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};
