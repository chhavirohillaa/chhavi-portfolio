import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { LogoFolio } from "./components/LogoFolio";
import { Branding } from "./components/Branding";
import { SocialMedia } from "./components/SocialMedia";
import { Packaging } from "./components/Packaging";
import { PrintMedia } from "./components/PrintMedia";
import { UIUX } from "./components/UIUX";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-dark selection:bg-accent selection:text-dark overflow-x-hidden">
      <Navbar />
      <Hero />
      <LogoFolio />
      <Branding />
      <SocialMedia />
      <Packaging />
      <PrintMedia />
      <UIUX />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
