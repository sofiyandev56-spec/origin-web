import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroGobo from './components/HeroGobo';
import ManifestoScrub from './components/ManifestoScrub';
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
        <HeroGobo theme={theme} onOpenModal={openModal} />
        <ManifestoScrub onOpenModal={openModal} />
        <CorsoSpotlight onOpenModal={openModal} />
        <MarqueeShowcase />
        <SprintAccordion />
        <StackingGovernance />
        <JoinAndFaq onOpenModal={openModal} />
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
