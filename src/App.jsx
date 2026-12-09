import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroAldena from './components/HeroAldena';
import OriginGenesis from './components/OriginGenesis';
import ManifestoScrub from './components/ManifestoScrub';
import HeroGobo from './components/HeroGobo';
import CorsoSpotlight from './components/CorsoSpotlight';
import PrincipalBriefRubric from './components/PrincipalBriefRubric';
import OpportunityBoard from './components/OpportunityBoard';
import SprintAccordion from './components/SprintAccordion';
import JoinAndFaq from './components/JoinAndFaq';
import ClosingCtaFooter from './components/ClosingCtaFooter';
import RegistrationModal from './components/RegistrationModal';
import PrivacyNoticeModal from './components/PrivacyNoticeModal';

export default function App() {
  const [modalState, setModalState] = useState({ open: false, tab: 'school' });
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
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
      <Navbar onOpenModal={openModal} />

      <main>
        {/* 1. Particle-Shatter Official ORIGIN Hero */}
        <HeroAldena onOpenModal={openModal} />

        {/* 2. Coordinate (0,0) Scroll Choreography */}
        <OriginGenesis />

        {/* 3. Word-by-Word Manifesto & 6 Operating Principles */}
        <ManifestoScrub onOpenModal={openModal} />

        {/* 4. 2x3 Expanding Archive Grid + 3D Rotating Official Slashed-O */}
        <HeroGobo onOpenModal={openModal} />

        {/* 5. 8-Stage ORIGIN Pathway (Problem -> Venture) + Monographs */}
        <CorsoSpotlight onOpenModal={openModal} />

        {/* 6. For Schools: Give vs. Get + 2-Page PDF + 8-Point Rubric */}
        <PrincipalBriefRubric onOpenModal={openModal} />

        {/* 7. Curated Opportunity Noticeboard & Real 2027 Deadlines */}
        <OpportunityBoard onOpenModal={openModal} />

        {/* 8. First 90-Day School Pilot Accordion (Weeks 1–13) */}
        <SprintAccordion />

        {/* 9. Join Pathways & Institutional Transparency FAQ */}
        <JoinAndFaq onOpenModal={openModal} />

        {/* 10. Editorial Footer + Blockbuster I-to-O Slash Finale */}
        <ClosingCtaFooter
          onOpenModal={openModal}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <RegistrationModal
        isOpen={modalState.open}
        initialTab={modalState.tab}
        onClose={closeModal}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <PrivacyNoticeModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
