import React, { useEffect, useState } from 'react';
import IntroWipe from './components/ui/IntroWipe';
import MusicPlayer from './components/ui/MusicPlayer';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import ProjectsSection from './components/sections/ProjectsSections';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-p5-black text-white relative overflow-hidden font-body">
      <IntroWipe />
      <MusicPlayer />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <Hero onNavigate={scrollToSection} />
      <About />
      <ProjectsSection />
      <Contact />
      <Footer />
    </div>
  );
};

export default Portfolio;
