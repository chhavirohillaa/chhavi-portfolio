import { motion } from "motion/react";
import { Check, Leaf, Home, ShieldCheck, Globe, Layers, Video, Palette, Sparkles, Box, Mail, Landmark } from "lucide-react";

// Hexagome Custom Isometric Logo Icon (Crisp vectors, matching branding guidelines)
const HexagomeIcon = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg 
    viewBox="0 0 120 120" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="hexGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2C4BF2" />
        <stop offset="100%" stopColor="#6C28FF" />
      </linearGradient>
      <linearGradient id="hexLight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3B52DF" />
        <stop offset="100%" stopColor="#818CF8" />
      </linearGradient>
    </defs>
    
    {/* Outer Hexagon outline */}
    <path 
      d="M60 10 L105 36 L105 88 L60 114 L15 88 L15 36 Z" 
      stroke="url(#hexGlow)" 
      strokeWidth="4" 
      strokeLinejoin="round"
    />
    
    {/* Inner Y-shape dividing the 3 cube-faces */}
    <path 
      d="M60 10 L60 62 M60 62 L15 88 M60 62 L105 88" 
      stroke="url(#hexLight)" 
      strokeWidth="3" 
      strokeLinecap="round"
    />
    
    {/* Isometric Face Grids (Modern architectural structure mesh) */}
    <path 
      d="M15 36 L60 62 M15 62 L37.5 49 M15 62 L37.5 75 M37.5 49 L37.5 101" 
      stroke="url(#hexGlow)" 
      strokeWidth="1.5" 
      strokeOpacity="0.5"
    />
    <path 
      d="M105 36 L60 62 M105 62 L82.5 49 M105 62 L82.5 75 M82.5 49 L82.5 101" 
      stroke="url(#hexGlow)" 
      strokeWidth="1.5" 
      strokeOpacity="0.5"
    />
    <path 
      d="M37.5 23 L82.5 23 M37.5 49 L82.5 49" 
      stroke="url(#hexGlow)" 
      strokeWidth="1.5" 
      strokeOpacity="0.5"
    />
    
    {/* Highlight Node dots */}
    <circle cx="60" cy="10" r="3.5" fill="#818CF8" />
    <circle cx="105" cy="36" r="3" fill="#3B52DF" />
    <circle cx="105" cy="88" r="3" fill="#2C4BF2" />
    <circle cx="60" cy="114" r="3.5" fill="#6C28FF" />
    <circle cx="15" cy="88" r="3" fill="#2C4BF2" />
    <circle cx="15" cy="36" r="3" fill="#3B52DF" />
    <circle cx="60" cy="62" r="4.5" fill="#ffcb00" /> {/* Real neon green center node */}
  </svg>
);

// Flexible Hexagome logo helper for different layout themes & branding materials
const HexagomeLogo = ({ 
  className = "h-12", 
  variant = "dark" 
}: { 
  className?: string; 
  variant?: "dark" | "white" | "blue" 
}) => {
  const iconStroke = variant === "blue" ? "#FFFFFF" : variant === "white" ? "#111111" : "url(#hexGlow)";
  const textClass = variant === "blue" ? "text-white" : variant === "white" ? "text-neutral-900" : "text-white";
  const suffixClass = variant === "blue" ? "text-white/80" : variant === "white" ? "text-neutral-500" : "text-[#5F6FFF]";

  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`}>
      <svg 
        viewBox="0 0 120 120" 
        className="w-10 h-10 shrink-0 select-none" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hexBrandGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={variant === "dark" ? "#2C4BF2" : "#FFFFFF"} />
            <stop offset="100%" stopColor={variant === "dark" ? "#6C28FF" : "#EBEFFF"} />
          </linearGradient>
          <linearGradient id="hexBrandLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={variant === "dark" ? "#3B52DF" : "#FFFFFF"} />
            <stop offset="100%" stopColor={variant === "dark" ? "#818CF8" : "#FFFFFF"} />
          </linearGradient>
        </defs>
        <path 
          d="M60 10 L105 36 L105 88 L60 114 L15 88 L15 36 Z" 
          stroke={variant === "dark" ? "url(#hexBrandGlow)" : iconStroke} 
          strokeWidth="5" 
          strokeLinejoin="round"
        />
        <path 
          d="M60 10 L60 62 M60 62 L15 88 M60 62 L105 88" 
          stroke={variant === "dark" ? "url(#hexBrandLight)" : iconStroke} 
          strokeWidth="3.5" 
          strokeLinecap="round"
        />
        <circle cx="60" cy="10" r="3.5" fill={variant === "dark" ? "#818CF8" : "#FFFFFF"} />
        <circle cx="60" cy="62" r="5" fill={variant === "dark" ? "#ffcb00" : "#FFFFFF"} />
      </svg>
      <span className={`font-sans font-black tracking-tight text-2xl uppercase ${textClass}`}>
        Hexag<span className={suffixClass}>ome</span>
      </span>
    </div>
  );
};

export const Branding = () => {
  return (
    <section id="branding" className="py-32 bg-[#080808] relative overflow-hidden">
      {/* Background radial gradient for depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.03)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Case Study Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-display font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
          >
            Hexagome Case Study
          </motion.span>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative inline-block"
          >
            <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white uppercase italic">
              Branding
            </h2>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-accent"></div>
          </motion.div>
        </div>

        {/* --- HEXAGOME BRAND CASE STUDY --- */}
        <div className="relative pt-10">

           {/* Brand Detail Card */}
           <motion.div 
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="relative border border-white/10 bg-[#0A0A0A] rounded-[2px] overflow-hidden p-8 md:p-12 mb-24"
           >
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
               {/* Left side: Brand Details */}
               <div className="space-y-8">
                 <div>
                   <span className="text-accent text-[9px] uppercase font-bold tracking-[0.3em] bg-[#ffcb00]/10 text-accent px-3 py-1 rounded-full mb-4 inline-block">
                     REAL ESTATE BRAND IDENTITY
                   </span>
                   <h3 className="text-3xl md:text-5xl font-display font-black text-white mb-2 uppercase tracking-tight">
                     Brand : Hexagome
                   </h3>
                   <p className="text-[#ffcb00] text-[10px] uppercase font-bold tracking-[0.2em] mb-8">
                     Industry: PROPERTY BROKER & MORTGAGE ACQUISITION
                   </p>
                   <p className="text-secondary/80 text-sm leading-relaxed font-light">
                     Hexagome is a real estate service brand made for French people living abroad who want to buy property in France. The service helps non-residents with two main needs: getting bank mortgage/funding for their real estate project and finding the right property such as a house, apartment, investment property, retirement home, or holiday pied-à-terre.
                   </p>
                 </div>

                 {/* Key Features List */}
                 <div className="space-y-6">
                   <div className="flex items-center gap-3">
                     <div className="w-[1px] h-6 bg-accent"></div>
                     <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase">Key Features</h4>
                   </div>
                   <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                     {[
                       "Target Audience: French expatriates holding global capital",
                       "Dual Solutions: Institutional funding + local property hunters",
                       "Properties: Villas, holiday homes & rental buy-to-let",
                       "Cross-Border: Seamless transaction and taxation guidance",
                       "Dashboard: Unified online remote order tracking",
                       "Service: Exclusive, expert representative on-the-ground"
                     ].map((item, idx) => (
                       <li key={idx} className="flex items-start gap-2.5 text-[11px] text-secondary font-medium group">
                         <div className="w-1.5 h-1.5 bg-[#ffcb00] rounded-sm mt-1.5 shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                         <span className="leading-tight group-hover:text-white transition-colors duration-300">{item}</span>
                       </li>
                     ))}
                   </ul>
                 </div>
               </div>

               {/* Right side: Asset Grid (Logo Showcase, Color & Typography) */}
               <div className="space-y-4">
                 {/* 1. Main Logo Board */}
                 <div className="bg-[#0F1E54]/20 border border-white/5 p-12 flex flex-col items-center justify-center group overflow-hidden relative min-h-[220px] rounded">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(44,75,242,0.12)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                   <div className="relative z-10 text-center flex flex-col items-center">
                     <HexagomeLogo className="scale-105" variant="dark" />
                     <div className="mt-4 flex items-center justify-center gap-2 opacity-50">
                       <div className="h-px w-6 bg-white/20"></div>
                       <span className="text-[8px] text-[#5F6FFF] font-bold uppercase tracking-[0.5em]">Courtier & Chasseur</span>
                       <div className="h-px w-6 bg-white/20"></div>
                     </div>
                   </div>
                 </div>

                 {/* Color Panel & Typography Grid */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {/* Color Palette Card */}
                   <div className="bg-[#0A0A0A] border border-white/5 flex overflow-hidden aspect-square rounded p-2 gap-1.5">
                     <div className="flex-grow bg-[#0F1E54] p-2.5 flex flex-col justify-between rounded-sm cursor-default hover:translate-y-[-2px] transition-transform duration-300">
                       <span className="text-[7px] font-bold text-white/50 uppercase tracking-widest leading-none">Deep<br/>Blue</span>
                       <span className="text-[8px] font-mono font-bold text-white/80 select-all">#0F1E54</span>
                     </div>
                     <div className="flex-grow bg-[#2C4BF2] p-2.5 flex flex-col justify-between rounded-sm cursor-default hover:translate-y-[-2px] transition-transform duration-300">
                       <span className="text-[7px] font-bold text-white/50 uppercase tracking-widest leading-none">Royal<br/>Blue</span>
                       <span className="text-[8px] font-mono font-bold text-white/80 select-all">#2C4BF2</span>
                     </div>
                     <div className="flex-grow bg-[#5F6FFF] p-2.5 flex flex-col justify-between rounded-sm cursor-default hover:translate-y-[-2px] transition-transform duration-300">
                       <span className="text-[7px] font-bold text-white/50 uppercase tracking-widest leading-none">Soft<br/>Blue</span>
                       <span className="text-[8px] font-mono font-bold text-white/80 select-all">#5F6FFF</span>
                     </div>
                     <div className="flex-grow bg-[#FFFFFF] p-2.5 flex flex-col justify-between rounded-sm border border-white/10 cursor-default hover:translate-y-[-2px] transition-transform duration-300">
                       <span className="text-[7px] font-bold text-black/60 uppercase tracking-widest leading-none">Base<br/>White</span>
                       <span className="text-[8px] font-mono font-bold text-black select-all">#FFFFFF</span>
                     </div>
                   </div>

                   {/* Layout Typography Card */}
                   <div className="bg-[#0A0A0A] border border-white/5 p-5 flex flex-col justify-between aspect-square group relative overflow-hidden rounded">
                     <div className="flex justify-between items-start relative z-10 font-bold">
                       <span className="text-[8px] text-white/40 uppercase tracking-widest leading-none">Outfit Sans<br/><span className="font-light">Space Grotesk</span></span>
                       <span className="text-2xl font-black text-white/5">H6</span>
                     </div>
                     <div className="mt-auto relative z-10">
                       <div className="text-white font-sans font-black text-xl mb-1 leading-none uppercase tracking-tight">BRAND FONTS</div>
                       <p className="text-[8px] text-white/50 font-bold uppercase tracking-widest leading-tight">Geometrical clean lines for seamless remote trust.</p>
                     </div>
                     <div className="absolute -right-4 -bottom-4 text-white/5 font-display font-black text-[100px] leading-none pointer-events-none group-hover:scale-115 transition-transform duration-700">H6</div>
                   </div>
                 </div>

                 {/* 3. Pattern / Structural Mesh */}
                 <div className="bg-[#0A0A0A] border border-white/5 p-6 overflow-hidden relative group min-h-[90px] flex items-center justify-around rounded">
                   <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(45deg,#2C4BF2_25%,transparent_25%),linear-gradient(-45deg,#6C28FF_25%,transparent_25%)] bg-[length:24px_24px]"></div>
                   {[...Array(5)].map((_, i) => (
                     <motion.div 
                       key={i}
                       className="text-white/25 select-none hover:text-[#ffcb00] hover:scale-125 transition-all duration-300"
                       animate={{ y: [0, -6, 0] }}
                       transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                     >
                       <HexagomeIcon className="w-7 h-7" />
                     </motion.div>
                   ))}
                   <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[6.5px] font-bold text-white/10 uppercase tracking-[1em]">Isometric Identity Grid</div>
                 </div>
               </div>
             </div>
           </motion.div>

           {/* Interactive Brand Assets - Bento Mockup System Header */}
           <div className="text-center mb-20 mt-32">
             <motion.span 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               className="text-[#ffcb00] font-display font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block"
             >
               BRAND EVIDENCE PORTFOLIO
             </motion.span>
             <h3 className="text-3xl md:text-5xl font-display font-black text-white uppercase italic tracking-tight">
               Identity Mockups
             </h3>
             <p className="text-secondary/60 text-xs uppercase font-semibold mt-2 tracking-widest font-mono">
               Visualizing spatial elements & representative touchpoints
             </p>
           </div>

           {/* Bento Mockup Grid System */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
             
             {/* 1. SIGNBOARD */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 md:col-span-2 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-2xl">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-accent tracking-widest bg-accent/10 px-2 py-0.5 rounded leading-none">
                   LOGO DESIGN / SIGNBOARD
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">BRAND ASSETS</span>
               </div>
               
               <div className="relative w-full aspect-video rounded-xl overflow-hidden mt-1 border border-white/5">
                 {/* Replace src with your image link */}
                 <img src="https://i.ibb.co/fYZZm9pr/Chat-GPT-Image-May-24-2026-04-54-31-PM.png" alt="Signboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
             </div>

             {/* 2. KEYCHAIN */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-lg">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   MERCHANDISE / KEYCHAIN
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">BRAND ASSETS</span>
               </div>
               
               <div className="relative w-full aspect-square md:aspect-auto md:flex-1 rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/8DFR2vWp/Chat-GPT-Image-May-24-2026-05-00-41-PM.png" alt="Keychain" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Premium alloy split keyring & high-grade genuine leather strap.
               </div>
             </div>

             {/* 3. EXECUTIVE PEN */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-lg">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   STATIONERY / PRO PEN
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">BRANDED MERCH</span>
               </div>
               
               <div className="relative w-full aspect-square md:aspect-auto md:flex-1 rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/qLQR4stC/Chat-GPT-Image-May-24-2026-05-07-41-PM.png" alt="Pen" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Smooth matte royal blue casing & brushed aluminum accents.
               </div>
             </div>

             {/* 4. SILICONE WRISTBANDS */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 md:col-span-2 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-2xl">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   MERCHANDISE / WRISTBANDS
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">EVENTS ACCESSORY</span>
               </div>
               
               <div className="relative w-full aspect-video md:aspect-[2/1] rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/4RdVQC1G/Chat-GPT-Image-May-24-2026-05-10-48-PM.png" alt="Wristbands" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Dual-injected elastic silicone wrap band with debossed white typography.
               </div>
             </div>

             {/* 5. APRON */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-lg">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   MERCHANDISE / TEXTILE APRON
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">OFFICIAL WEAR</span>
               </div>
               
               <div className="relative w-full aspect-square md:aspect-auto md:flex-1 rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/XZGmKKHg/Chat-GPT-Image-May-24-2026-05-13-52-PM.png" alt="Apron" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Organic heavy-duty twill worker apron with front stitched pockets.
               </div>
             </div>

             {/* 6. BUSINESS CARDS */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 md:col-span-2 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-2xl">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   STATIONERY / BUSINESS CARDS
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">VIP MEMBERSHIP</span>
               </div>
               
               <div className="relative w-full aspect-video md:aspect-[2/1] rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/5W2LZg6j/Chat-GPT-Image-May-24-2026-05-16-00-PM.png" alt="Business Cards" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Duplexed 500gsm premium tactile cardstock with debossed foil lettering.
               </div>
             </div>

             {/* 7. BROCHURE/FLYER */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-lg">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   PRINT / BRANDED BROCHURE
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">PORTFOLIO DEALS</span>
               </div>
               
               <div className="relative w-full aspect-square md:aspect-auto md:flex-1 rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/N6St0H9w/Chat-GPT-Image-May-24-2026-05-21-05-PM.png" alt="Brochure" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Smooth coat satin paper brochure guide outlining financial acquisition metrics.
               </div>
             </div>

             {/* 8. PACKAGING CONTAINER */}
             <div className="relative group overflow-hidden bg-[#121214] rounded-2xl border border-white/5 md:col-span-2 lg:col-span-3 flex flex-col p-6 transition-all duration-500 hover:border-white/10 shadow-2xl">
               <div className="flex justify-between items-start mb-4 z-20">
                 <span className="text-[9px] font-black uppercase text-[#ffcb00] tracking-widest bg-[#ffcb00]/10 px-2 py-0.5 rounded leading-none">
                   PACKAGING / FREIGHT CONTAINER
                 </span>
                 <span className="text-[7.5px] font-mono text-white/40">INDUSTRIAL OVERVIEW</span>
               </div>
               
               <div className="relative w-full rounded-xl overflow-hidden mb-4 border border-white/5">
                  <img src="https://i.ibb.co/PZC6z2QP/Chat-GPT-Image-May-24-2026-05-31-53-PM.png" alt="Container" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
               </div>
               
               <div className="text-[10px] text-white/40 font-light mt-auto">
                 Corrugated 20ft steel shipment container featuring high-contrast sprayed industrial branding.
               </div>
             </div>

           </div>
         </div>

         {/* Original mobile footer overview indicators */}
         <div className="grid grid-cols-2 gap-8 mt-16 lg:hidden border-t border-white/5 pt-12">
            <div className="space-y-4">
               <h5 className="text-accent text-[10px] font-bold uppercase tracking-widest">Luxury Identity</h5>
               <p className="text-[10px] text-white/60 font-medium leading-relaxed">Reflecting prestige, craftsmanship, and the beauty of fine jewels.</p>
            </div>
            <div className="space-y-4">
               <h5 className="text-accent text-[10px] font-bold uppercase tracking-widest">Heritage Type</h5>
               <p className="text-[10px] text-white/60 font-medium leading-relaxed">Modified Didot typefaces convey a legacy feel for collectors.</p>
            </div>
         </div>
       </div>
     </section>
   );
 };

