import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroAldena from './components/HeroAldena';
import OriginGenesis from './components/OriginGenesis';
import ManifestoScrub from './components/ManifestoScrub';
import HeroGobo from './components/HeroGobo';
import CorsoSpotlight from './components/CorsoSpotlight';
import PrincipalBriefRubric from './components/PrincipalBriefRubric';
import OpportunityBoard from './components/OpportunityBoard';
import SprintAccordion from './components/SprintAccordion';
import StackingGovernance from './components/StackingGovernance';
import JoinAndFaq from './components/JoinAndFaq';
import ClosingCtaFooter from './components/ClosingCtaFooter';
import RegistrationModal from './components/RegistrationModal';
import PrivacyNoticeModal from './components/PrivacyNoticeModal';

export default function App() {
  const [modalState, setModalState] = useState({ open: false, tab: 'school' });
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Lock ORIGIN's signature Atelier Noir identity (Pitch Ink + Gallery Bone + Origin Vermilion)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'atelier-noir');
  }, []);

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
      <CustomCursor />
      <Navbar onOpenModal={openModal} />

      <main>
        {/* 1. Full-Bleed Particle-Shatter Official ORIGIN Hero (Instant 0ms paint!) */}
        <HeroAldena theme="atelier-noir" onOpenModal={openModal} />

        {/* 2. Original ORIGIN Coordinate (0,0) Scroll-Choreography & Story Unfold */}
        <OriginGenesis />

        {/* 3. Word-by-Word Scroll-Scrubbed Manifesto & 6 Operating Principles */}
        <ManifestoScrub onOpenModal={openModal} />

        {/* 3. Spector 2x3 Expanding Photo Grid + 3D Rotating Official Slashed-O Mark */}
        <HeroGobo onOpenModal={openModal} />

        {/* 4. Corso 8-Stage ORIGIN Pathway (Problem -> Venture) + Full-Screen Monographs */}
        <CorsoSpotlight onOpenModal={openModal} />

        {/* 5. For Principals: What Schools Give vs. Get + Interactive Appendix B 8-Point Rubric */}
        <PrincipalBriefRubric onOpenModal={openModal} />

        {/* 6. Live Filterable Curated Student Opportunity Noticeboard (Section 7H) */}
        <OpportunityBoard onOpenModal={openModal} />

        {/* 7. First 90-Day Pilot Design Accordion (Weeks 1–13) */}
        <SprintAccordion />

        {/* 8. Governance Decision Rights, Rubric & Safeguarding Stacking Deck */}
        <StackingGovernance />

        {/* 9. Join the Network Cards & Official FAQ (Section 20) */}
        <JoinAndFaq onOpenModal={openModal} />

        {/* 10. Converging Split-Text Closing CTA + Document Control Footer */}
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
