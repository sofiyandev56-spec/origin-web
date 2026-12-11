import React, { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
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
import HiringPage from './components/HiringPage';
import { registerLenis } from './hooks/useDialog';

function isHiringRoute() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash === '#/hiring' ||
    window.location.hash === '#hiring' ||
    /\/hiring\/?$/.test(window.location.pathname)
  );
}

export default function App() {
  const [page, setPage] = useState(() => (isHiringRoute() ? 'hiring' : 'home'));
  const [modalState, setModalState] = useState({ open: false, tab: 'school' });
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Sync browser back/forward & direct #/hiring links
  useEffect(() => {
    const syncRoute = () => setPage(isHiringRoute() ? 'hiring' : 'home');
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const openHiring = useCallback(() => {
    window.location.hash = '#/hiring';
    setPage('hiring');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openHome = useCallback(() => {
    // Leave both forms of the route (/hiring and #/hiring), so a refresh stays home
    if (isHiringRoute()) {
      const path = window.location.pathname.replace(/\/hiring\/?$/, '/');
      window.history.pushState(null, '', path + window.location.search);
    }
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Smooth scrolling on main showcase page (not for visitors who ask for reduced motion)
  useEffect(() => {
    if (page !== 'home') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    registerLenis(lenis);

    return () => {
      registerLenis(null);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [page]);

  // Links and hash changes keep the old scroll position, so reset it on arrival.
  // Declared after the Lenis effect so the old instance is gone before we scroll.
  const prevPageRef = useRef(page);
  useEffect(() => {
    if (prevPageRef.current === page) return;
    prevPageRef.current = page;
    setModalState((s) => ({ ...s, open: false }));
    setPrivacyOpen(false);
    if (page === 'hiring') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  const openModal = (tab = 'school') => setModalState({ open: true, tab });
  const closeModal = () => setModalState((s) => ({ ...s, open: false }));

  if (page === 'hiring') {
    return (
      <MotionConfig reducedMotion="user">
        <HiringPage
          onBack={openHome}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
        <PrivacyNoticeModal
          isOpen={privacyOpen}
          onClose={() => setPrivacyOpen(false)}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen selection:bg-accent selection:text-white">
      <Navbar onOpenModal={openModal} onOpenHiring={openHiring} />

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
          onOpenHiring={openHiring}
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
    </MotionConfig>
  );
}
