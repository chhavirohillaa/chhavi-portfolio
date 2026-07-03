import React, { useState } from "react";
import { motion } from "motion/react";
import { Linkedin, Send } from "lucide-react";

const BehanceIcon = ({ size = 24 }: { size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 512 512" 
    width={size} 
    height={size} 
    fill="currentColor"
  >
    <path d="M417.2 272.1c-1.2-12.7-6-23.2-14.3-31.5-8.3-8.3-18.8-12.4-31.5-12.4-12.5 0-23 4.1-31.5 12.4-8.5 8.3-13.3 18.8-14.5 31.5H417.2zm44.3 35.5c-4 18.3-14.7 33.3-32.2 45-17.5 11.8-38 17.7-61.5 17.7-18.5 0-35.1-3.4-49.8-10.3-14.8-6.8-27-16.5-36.5-29-9.5-12.5-16.5-27-21-43.5-4.5-16.5-6.8-34.5-6.8-54 0-19.3 2.2-37.2 6.5-53.8 4.3-16.5 11.2-31 20.8-43.2 9.5-12.3 21.8-21.8 36.8-28.8 15-7 32-10.5 51-10.5 18.8 0 35.3 3.3 49.5 10 14.3 6.7 25.8 16 34.8 28.2 9 12.2 15.3 26.2 19 42 3.7 15.8 5 32.3 3.8 49.5H325.4c1.2 15.3 6.5 27.5 15.8 36.8 9.3 9.3 21.2 14 35.8 14 11.3 0 20.8-2.7 28.5-8 7.7-5.3 13.2-12.7 16.5-22H461.5zm-59.3-132.8H311v-19.5h91.2v19.5zM203 273c0-11-2-20.2-6-27.8-4-7.5-10.2-11.2-18.8-11.2h-38.5v78h38.5c8.7 0 14.8-3.7 18.5-11.2 3.8-7.5 5.8-16.8 5.8-27.8zm-6-107.8c0-9.2-1.8-16.8-5.5-22.8-3.7-6-9.7-9-18-9h-35v63.8h35c8.3 0 14.3-3 18-9 3.7-6 5.5-13.8 5.5-24zm127.8 107.8c0 23.3-4.5 43.8-13.5 61.5-9 17.7-22.3 31.8-40 42.5-17.7 10.7-39.7 16-66 16H32V64h130.8c24.7 0 45.7 4.8 63 14.5 17.3 9.7 30 23.5 38.2 41.5 8.2 18 12.2 38.2 12.2 60.8 0 15-2.2 28.7-6.5 41-4.3 12.3-11.2 22.8-20.8 31.5 11.8 8.8 20.8 20.3 27 34.5 6.2 14.3 9.2 30.5 9.2 48.7z" />
  </svg>
);

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("Luxury Identity Design");
  const [projectVision, setProjectVision] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const recipient = "chhavirohilla50@gmail.com";
    const subject = `New Inquiry: ${inquiryType} from ${name}`;
    
    const bodyContent = `Hi Chhavi,

I would love to collaborate on a design project. Here are my inquiry details:

• Name: ${name}
• Email: ${email}
• Inquiry Type: ${inquiryType}

• Project Vision:
${projectVision}

Best regards,
${name}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;
    window.open(gmailUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
               <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">Connect</span>
               <h2 className="text-6xl md:text-8xl font-display font-black text-white leading-[0.8] tracking-tighter mb-12">Let's Create <br /> Magic together</h2>
               <div className="space-y-12">
                  <div>
                     <p className="text-[10px] uppercase font-bold tracking-widest text-secondary mb-4">Direct Communication</p>
                     <a href="mailto:hello@chhavi.design" className="text-3xl md:text-5xl font-display font-black text-white hover:text-accent transition-colors">chhavirohilla50@gmail.com</a>
                  </div>
                  <div className="flex gap-6">
                     <a 
                       href="https://www.linkedin.com/in/chhavi-rohilla-3322a7388/" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       className="w-16 h-16 rounded-2xl border border-white/5 bg-card flex items-center justify-center text-white/40 hover:text-accent hover:border-accent/50 transition-all shadow-lg"
                       aria-label="LinkedIn Profile"
                     >
                        <Linkedin size={24} />
                     </a>
                     <a 
                       href="https://www.behance.net/chhavirohilla1" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       className="w-16 h-16 rounded-2xl border border-white/5 bg-card flex items-center justify-center text-white/40 hover:text-accent hover:border-accent/50 transition-all shadow-lg"
                       aria-label="Behance Profile"
                     >
                        <BehanceIcon size={24} />
                     </a>
                  </div>
               </div>
            </div>

            <motion.div
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="p-10 bg-card rounded-[40px] border border-white/5 shadow-2xl relative"
            >
               <div className="absolute top-0 right-10 w-24 h-1.5 bg-accent"></div>
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-secondary tracking-widest ml-1">Name</label>
                        <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-light" 
                          placeholder="Design Enthusiast" 
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-secondary tracking-widest ml-1">Email</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-light" 
                          placeholder="hello@lux.com" 
                        />
                     </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-secondary tracking-widest ml-1">Inquiry Type</label>
                    <select 
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-accent appearance-none font-light"
                    >
                       <option value="Luxury Identity Design" className="bg-dark">Luxury Identity Design</option>
                       <option value="Premium UI/UX System" className="bg-dark">Premium UI/UX System</option>
                       <option value="Advanced Packaging" className="bg-dark">Advanced Packaging</option>
                       <option value="Social Media Strategy" className="bg-dark">Social Media Strategy</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] uppercase font-bold text-secondary tracking-widest ml-1">Project Vision</label>
                     <textarea 
                       required
                       value={projectVision}
                       onChange={(e) => setProjectVision(e.target.value)}
                       className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white h-32 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-light resize-none" 
                       placeholder="Briefly describe your creative goals..."
                     ></textarea>
                  </div>
                  <button type="submit" className="w-full py-5 bg-accent text-dark font-black rounded-[20px] text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-3">
                     Propel Forward <Send size={20} />
                  </button>
               </form>
            </motion.div>
         </div>
      </div>
    </section>
  );
};
