import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MusicSection } from './components/MusicSection';
import { Navbar } from './components/Navbar';

const SECTION_IDS = ['hero', 'music', 'about', 'connect'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(SECTION_IDS[i]);
          return;
        }
      }
      setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#08080A] text-white">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <MusicSection />
        <AboutSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
