import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, Printer, Phone, Mail, MapPin, Briefcase, 
  GraduationCap, Award, Languages, ExternalLink, FileText, Layers, Video, Palette, Code, CheckCircle2
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 select-none md:select-text">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-zoom-out"
          ></motion.div>

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-5xl bg-[#0F0F0F] border border-white/10 rounded-[32px] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] max-h-[90vh] flex flex-col print:border-none print:shadow-none print:bg-white print:text-black print:overflow-visible print:max-h-full"
          >
            {/* Top Toolbar / Header Actions (Hidden in Print) */}
            <div className="flex justify-between items-center px-8 py-5 border-b border-white/5 bg-[#151515] print:hidden">
              <div className="flex items-center gap-2.5">
                <FileText className="text-accent" size={20} />
                <span className="text-sm font-bold uppercase tracking-wider text-white">Professional Resume</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-2 transition-colors duration-300"
                >
                  <Printer size={14} /> Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 rounded-xl border border-white/10 text-white/60 hover:text-white transition-colors duration-300"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Document */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12 print:overflow-visible print:p-0 print:text-black">
              {/* BRAND HEADER */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-8 gap-6 print:border-gray-300 print:text-black">
                <div>
                  <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight text-white uppercase print:text-black print:text-3xl">
                    Chhavi Rohilla
                  </h1>
                  <p className="text-accent font-bold mt-2 uppercase tracking-widest text-sm flex items-center gap-2 print:text-gray-700">
                    <span>Graphic Designer</span>
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full print:bg-black"></span>
                    <span>Motion Graphics Artist</span>
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full print:bg-black"></span>
                    <span>Video Editor</span>
                  </p>
                </div>
                {/* Contact Pills */}
                <div className="flex flex-col gap-2.5 text-xs font-mono text-secondary print:text-gray-700 md:items-end">
                  <span className="flex items-center gap-2">
                    <MapPin size={13} className="text-accent print:text-black" /> New Delhi, India
                  </span>
                  <a href="tel:9266885833" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone size={13} className="text-accent print:text-black" /> +91 9266885833
                  </a>
                  <a href="mailto:chhavirohilla50@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail size={13} className="text-accent print:text-black" /> chhavirohilla50@gmail.com
                  </a>
                </div>
              </div>

              {/* TWO COLUMN GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 print:grid-cols-3">
                {/* LEFT & CENTER PARTS: MAIN CONTENT */}
                <div className="lg:col-span-2 space-y-10 print:col-span-2">
                  {/* Profile Section */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <Briefcase size={16} className="text-accent print:text-black" /> Profile
                    </h2>
                    <p className="text-secondary leading-relaxed font-light print:text-gray-800 text-sm">
                      Creative and ambitious Graphic Designer with a strong focus on motion graphics and video editing. Skilled in creating visually engaging content for digital platforms and social media using clean visuals, smooth transitions, and effective storytelling. Passionate about learning new trends and techniques to consistently deliver high-quality creative work.
                    </p>
                  </div>

                  {/* Professional Summary */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <Layers size={16} className="text-accent print:text-black" /> Professional Summary
                    </h2>
                    <div className="space-y-4 select-text">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 print:bg-transparent print:border-none print:p-0">
                        <div className="flex items-start gap-3">
                          <Palette className="text-accent mt-0.5 shrink-0 print:text-black" size={16} />
                          <div>
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-black">1. Graphic Design</h3>
                            <p className="text-secondary text-xs mt-1 font-light print:text-gray-700 leading-relaxed">Proficient in creating social media posts, posters, thumbnails, and digital creatives with a strong sense of layout, color, and typography.</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 print:bg-transparent print:border-none print:p-0">
                        <div className="flex items-start gap-3">
                          <Layers className="text-accent mt-0.5 shrink-0 print:text-black" size={16} />
                          <div>
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-black">2. Motion Graphics</h3>
                            <p className="text-secondary text-xs mt-1 font-light print:text-gray-700 leading-relaxed">Skilled in designing basic to intermediate motion graphics, animations, and visual effects using Adobe After Effects.</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 print:bg-transparent print:border-none print:p-0">
                        <div className="flex items-start gap-3">
                          <Video className="text-accent mt-0.5 shrink-0 print:text-black" size={16} />
                          <div>
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-black">3. Video Editing</h3>
                            <p className="text-secondary text-xs mt-1 font-light print:text-gray-700 leading-relaxed">Experienced in editing short-form videos, Reels, and promotional content using Adobe Premiere Pro with smooth cuts, transitions, and timing.</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 print:bg-transparent print:border-none print:p-0">
                        <div className="flex items-start gap-3">
                          <Code className="text-accent mt-0.5 shrink-0 print:text-black" size={16} />
                          <div>
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-black">4. Design Software</h3>
                            <p className="text-secondary text-xs mt-1 font-light print:text-gray-700 leading-relaxed">Proficient in Adobe Photoshop, Illustrator, After Effects, and Premiere Pro for complete visual content creation.</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 print:bg-transparent print:border-none print:p-0">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="text-accent mt-0.5 shrink-0 print:text-black" size={16} />
                          <div>
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-black">5. Creativity & Communication</h3>
                            <p className="text-secondary text-xs mt-1 font-light print:text-gray-700 leading-relaxed">Strong creative thinking with the ability to understand requirements and convert ideas into visually impactful designs.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Education Timeline */}
                  <div className="space-y-6">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <GraduationCap size={16} className="text-accent print:text-black" /> Education
                    </h2>
                    <div className="relative border-l-2 border-accent/20 pl-6 ml-2 space-y-8 print:border-gray-300">
                      
                      {/* SOL DU */}
                      <div className="relative">
                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-accent bg-[#0F0F0F] print:bg-white print:border-black shrink-0"></div>
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="text-base font-bold text-white uppercase tracking-wide print:text-black">B A (Prog) with Computer</h3>
                            <p className="text-accent text-xs font-medium uppercase tracking-wider mt-0.5 print:text-gray-700">School of Open Learning (SOL), University of Delhi</p>
                            <p className="text-secondary text-xs mt-2 font-light print:text-gray-700 leading-relaxed">
                              Pursuing Bachelor of Arts with Computer under NEP, focusing on foundational computer concepts & core arts.
                            </p>
                          </div>
                          <span className="text-xs font-bold text-white/50 bg-white/5 px-2.5 py-1 rounded-sm border border-white/5 hover:text-accent transition-colors shrink-0 print:text-black print:bg-transparent print:border-none print:p-0">
                            3rd Year (Ongoing)
                          </span>
                        </div>
                      </div>

                      {/* Class XII */}
                      <div className="relative">
                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-accent bg-[#0F0F0F] print:bg-white print:border-black shrink-0"></div>
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="text-base font-bold text-white uppercase tracking-wide print:text-black">Senior Secondary (Class XII)</h3>
                            <p className="text-accent text-xs font-medium uppercase tracking-wider mt-0.5 print:text-gray-700">CBSE — Sarvodaya Kanya Vidyalaya, Mundka</p>
                            <p className="text-secondary text-xs mt-1.5 font-light print:text-gray-700">Completed secondary education with focused coursework.</p>
                          </div>
                          <span className="text-xs font-bold text-white/50 bg-white/5 px-2.5 py-1 rounded-sm border border-white/5 shrink-0 print:text-black print:bg-transparent print:border-none print:p-0">
                            2022 - 2023
                          </span>
                        </div>
                      </div>

                      {/* Class X */}
                      <div className="relative">
                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-accent bg-[#0F0F0F] print:bg-white print:border-black shrink-0"></div>
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="text-base font-bold text-white uppercase tracking-wide print:text-black">Secondary (Class X)</h3>
                            <p className="text-accent text-xs font-medium uppercase tracking-wider mt-0.5 print:text-gray-700">CBSE — Surya Public School, Nangloi</p>
                            <p className="text-secondary text-xs mt-1.5 font-light print:text-gray-700">Completed basic educational layouts & metrics.</p>
                          </div>
                          <span className="text-xs font-bold text-white/50 bg-white/5 px-2.5 py-1 rounded-sm border border-white/5 shrink-0 print:text-black print:bg-transparent print:border-none print:p-0">
                            2020 - 2021
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: SIDEBAR SKILLS & CERTIFICATIONS */}
                <div className="space-y-10">
                  
                  {/* Design & Editing Tools */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <Palette size={16} className="text-accent print:text-black" /> Skills & Adobe Suite
                    </h2>
                    <div className="space-y-3.5 pt-2">
                      {[
                        { title: "Adobe Photoshop", level: "Advanced" },
                        { title: "Adobe Illustrator", level: "Advanced" },
                        { title: "Adobe After Effects", level: "Advanced" },
                        { title: "Adobe Premiere Pro", level: "Advanced" }
                      ].map((skill, index) => (
                        <div key={index} className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-white uppercase tracking-wider print:text-black">{skill.title}</span>
                            <span className="text-[10px] text-accent uppercase font-black tracking-widest print:text-gray-700">{skill.level}</span>
                          </div>
                          {/* Modern Level Indicator Bar */}
                          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5 print:bg-gray-100 print:border-gray-200">
                            <div className="h-full bg-accent rounded-full w-[90%] print:bg-black"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Software & Skills */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <Code size={16} className="text-accent print:text-black" /> Other Software
                    </h2>
                    <ul className="space-y-2 text-xs font-light text-secondary list-disc list-inside print:text-gray-800">
                      <li>Microsoft Word</li>
                      <li>Microsoft Excel</li>
                      <li>Microsoft PowerPoint</li>
                      <li>Computer Applications</li>
                      <li>Digital Tools & Layouts</li>
                    </ul>
                  </div>

                  {/* Courses & Certification Academy */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <Award size={16} className="text-accent print:text-black" /> Courses & Certs
                    </h2>
                    <div className="space-y-4">
                      <div className="space-y-1 select-text">
                        <span className="text-[10px] text-accent font-black tracking-widest uppercase print:text-gray-700">MAAC India (Rajouri Garden)</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide print:text-black">Graphics, Web & 2D Animation</h4>
                        <span className="text-[10px] font-mono text-secondary/70 print:text-gray-500">Completed June 2025</span>
                      </div>
                      <div className="space-y-1 select-text">
                        <span className="text-[10px] text-accent font-black tracking-widest uppercase print:text-gray-700">Digital Academy</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide print:text-black">Diploma in Computer Application</h4>
                        <span className="text-[10px] font-mono text-secondary/70 print:text-gray-500">Completed Jan 2024</span>
                      </div>
                      <div className="space-y-1 select-text">
                        <span className="text-[10px] text-accent font-black tracking-widest uppercase print:text-gray-700">Official Licenses</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide print:text-black">Microsoft Excel — Coursera</h4>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide print:text-black">Adobe Photoshop — Adobe</h4>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide print:text-black">Adobe Illustrator — Adobe</h4>
                      </div>
                    </div>
                  </div>

                  {/* Languages section */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 border-b border-white/5 pb-2 print:text-black print:border-gray-200">
                      <Languages size={16} className="text-accent print:text-black" /> Languages
                    </h2>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] uppercase font-bold tracking-widest text-white hover:border-accent/30 transition-all print:text-black print:border-gray-300">
                        Hindi — Native
                      </span>
                      <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] uppercase font-bold tracking-widest text-white hover:border-accent/30 transition-all print:text-black print:border-gray-300">
                        English — Fluent
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Custom Print Media Styles standard overlay handler */}
            <span className="hidden">
              <style dangerouslySetInnerHTML={{__html: `
                @media print {
                  body * {
                    visibility: hidden;
                  }
                  #contact, #about, #home, #logos, #branding, #social, #packaging, #print, nav, footer {
                    display: none !important;
                  }
                  .print\\:hidden {
                    display: none !important;
                  }
                  .max-h-\\[90vh\\] {
                    max-h: 100% !important;
                    height: 100% !important;
                  }
                  .fixed {
                    position: absolute !important;
                    left: 0 !important;
                    top: 0 !important;
                    width: 100% !important;
                    padding: 0 !important;
                    background: white !important;
                  }
                  div[class*="backdrop-blur"] {
                    display: none !important;
                  }
                  div[class*="relative w-full"] {
                    width: 100% !important;
                    max-width: 100% !important;
                    background: white !important;
                    color: black !important;
                    border: none !important;
                    box-shadow: none !important;
                    overflow: visible !important;
                    transform: none !important;
                    transition: none !important;
                  }
                  div[class*="flex-1 overflow-y-auto"] {
                    overflow: visible !important;
                    padding: 0 !important;
                  }
                  h1, h2, h3, h4, p, span, a, li {
                    color: black !important;
                  }
                  .border-white\\/10 {
                    border-color: #E2E8F0 !important;
                  }
                  .text-secondary {
                    color: #4A5568 !important;
                  }
                  .bg-accent {
                    background-color: #000000 !important;
                    color: white !important;
                  }
                  .bg-white\\/5 {
                    background-color: transparent !important;
                  }
                  .border-white\\/5 {
                    border-color: #E2E8F0 !important;
                  }
                }
              `}} />
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
