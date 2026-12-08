import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroAldena from './components/HeroAldena';
import ManifestoScrub from './components/ManifestoScrub';
import HeroGobo from './components/HeroGobo';
import CorsoSpotlight from './components/CorsoSpotlight';
import MarqueeShowcase from './components/MarqueeShowcase';
import SprintAccordion from './components/SprintAccordion';
import StackingGovernance from './components/StackingGovernance';
import JoinAndFaq from './components/JoinAndFaq';
import ClosingCtaFooter from './components/ClosingCtaFooter';
import RegistrationModal from './components/RegistrationModal';

export default function App() {
  const [theme, setTheme] = useState('atelier-noir');
  const [modalState, setModalState] = useState({ open: false, tab: 'school' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openModal = (tab = 'school') => setModalState({ open: true, tab });
  const closeModal = () => setModalState((s) => ({ ...s, open: false }));

  return (
    <div className="min-h-screen selection:bg-white selection:text-black">
      <Preloader />
      <CustomCursor />
      <Navbar theme={theme} setTheme={setTheme} onOpenModal={openModal} />

      <main>
        {/* Page 1: 1:1 Aldena Studio Hero with Interactive Particle-Shatter "Origin Studio" */}
        <HeroAldena theme={theme} onOpenModal={openModal} />

        {/* Section 2: Aldena Word-by-Word Scroll-Scrubbed Manifesto */}
        <ManifestoScrub onOpenModal={openModal} />

        {/* Section 3: 3D Center-Focused Cards + Rotating 3D Extruded "O" Emblem */}
        <HeroGobo theme={theme} onOpenModal={openModal} />

        {/* Section 4: Corso Full-Bleed Vertical Spotlight + White Monograph */}
        <CorsoSpotlight onOpenModal={openModal} />

        {/* Section 5: Aldena Giant Running Serif Marquee Showcases */}
        <MarqueeShowcase />

        {/* Section 6: Aldena 12-Week Sprint Process Accordion */}
        <SprintAccordion />

        {/* Section 7: Infinite Department Marquee + Sticky Stacking Governance Deck */}
        <StackingGovernance />

        {/* Section 8: Aldena 3-Column Hover Cards + FAQ */}
        <JoinAndFaq onOpenModal={openModal} />

        {/* Section 9: Aldena Converging Split-Text Closing CTA + Ghosted Footer */}
        <ClosingCtaFooter onOpenModal={openModal} />
      </main>

      <RegistrationModal
        isOpen={modalState.open}
        initialTab={modalState.tab}
        onClose={closeModal}
      />
    </div>
  );
}
