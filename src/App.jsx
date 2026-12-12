import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import PageHeader from './components/PageHeader';
import HeroAldena from './components/HeroAldena';
import OriginGenesis from './components/OriginGenesis';
import ManifestoScrub from './components/ManifestoScrub';
import HeroGobo from './components/HeroGobo';
import CorsoSpotlight from './components/CorsoSpotlight';
import PrincipalBriefRubric from './components/PrincipalBriefRubric';
import OpportunityBoard from './components/OpportunityBoard';
import SprintAccordion from './components/SprintAccordion';
import { JoinCards, Faq } from './components/JoinAndFaq';
import ClosingCtaFooter from './components/ClosingCtaFooter';
import AboutUsSection from './components/AboutUsSection';
import IdeaBox from './components/IdeaBox';
import askAI from './lib/askAI';
import { PHOTO_CREDITS } from './data/photoCredits';
import { SITE_CONFIG } from './config/siteConfig';
import RegistrationModal from './components/RegistrationModal';
import PrivacyNoticeModal from './components/PrivacyNoticeModal';
import HiringPage from './components/HiringPage';
import { registerLenis } from './hooks/useDialog';
import useRouter, { applyPageMeta } from './hooks/useRouter';
import { findRoute, ROUTES } from './routes';

// Home keeps the signature pieces only; the rest have their own pages
function HomePage({ onOpenModal }) {
  return (
    <>
      {/* Particle logo hero */}
      <HeroAldena onOpenModal={onOpenModal} />
      {/* Story scroll: the mark draws, then one statement */}
      <OriginGenesis />
      {/* 8-stage pathway wheel; /#stage-… opens a stage */}
      <CorsoSpotlight onOpenModal={onOpenModal} />
      {/* Three ways in: schools, students, mentors */}
      <JoinCards onOpenModal={onOpenModal} />
    </>
  );
}

function AboutPage({ onOpenModal }) {
  return (
    <>
      <PageHeader
        title="About ORIGIN"
        lead="The idea behind ORIGIN, its six pillars, the 13-week pilot and honest answers to common questions."
        width="max-w-[1180px]"
      />
      <ManifestoScrub onOpenModal={onOpenModal} />
      <HeroGobo onOpenModal={onOpenModal} />
      <SprintAccordion />
      <Faq />
    </>
  );
}

function SchoolsPage({ onOpenModal }) {
  return (
    <>
      <PageHeader
        title="For schools"
        lead="What a pilot asks of a school, what ORIGIN provides, how projects are reviewed, and a brief to share with your principal."
      />
      <PrincipalBriefRubric onOpenModal={onOpenModal} />
    </>
  );
}

function OpportunitiesPage({ onOpenModal }) {
  return (
    <>
      <PageHeader
        title="Opportunities"
        lead="Competitions and programmes for students. Search, see the days left and add a deadline to your calendar."
        width="max-w-[1080px]"
      />
      <OpportunityBoard onOpenModal={onOpenModal} />
    </>
  );
}

function AboutUsPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        lead="The founder, CTO and executive team building ORIGIN from the ground up."
      />
      <AboutUsSection />
    </>
  );
}

function IdeasPage() {
  return (
    <>
      <PageHeader
        title="Idea Box"
        lead="Ten categories of project starters, real funded companies in India and an AI helper for fresh directions."
        width="max-w-[1080px]"
      />
      <IdeaBox onAskAI={SITE_CONFIG.ideasAiUrl.trim() ? askAI : undefined} id="ideas" />
    </>
  );
}

function CreditsPage() {
  return (
    <>
      <PageHeader
        title="Photo credits"
        lead="None of these photos show ORIGIN students or partner schools. Each illustrates the kind of work described nearby; all are the free Unsplash Licence, which allows commercial use with no credit required."
        width="max-w-[720px]"
      />
      <section data-tone="light" className="relative bg-white text-ink py-16 md:py-24">
        <div className="max-w-[720px] mx-auto px-5 md:px-10">
          <ul className="border-t border-black/10">
            {PHOTO_CREDITS.map((c) => (
              <li key={c.url} className="py-4 border-b border-black/10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="text-[15px] text-ink">{c.usedFor}</span>
                <span className="text-[14px] text-[#6e6e73]">
                  Photo by {c.photographer} on{' '}
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                    Unsplash
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

// One line per page, keyed by `page` in src/routes.js
const PAGE_COMPONENTS = {
  home: HomePage,
  about: AboutPage,
  'about-us': AboutUsPage,
  credits: CreditsPage,
  schools: SchoolsPage,
  opportunities: OpportunitiesPage,
  ideas: IdeasPage,
};

export default function App() {
  const [loc, navigate] = useRouter();
  // Unknown paths only reach the app in development: hosts serve 404.html
  const route = findRoute(loc.path) || ROUTES[0];
  const page = route.page;
  const [modalState, setModalState] = useState({ open: false, tab: 'school' });
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => applyPageMeta(route), [route]);

  // Smooth scrolling on content pages (not for visitors who ask for reduced
  // motion). A fresh instance for every arrival, so none carries the last
  // page's height or a scroll still in flight.
  useEffect(() => {
    if (page === 'hiring') return;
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
  }, [page, loc.id]);

  // On arrival: open pop-ups close, then go to the linked section or the top.
  // Declared after the Lenis effect so the old instance is gone before we scroll.
  useEffect(() => {
    const first = loc.arrival === 'load';
    if (!first) {
      setModalState((s) => ({ ...s, open: false }));
      setPrivacyOpen(false);
    }
    const id = loc.hash.length > 1 ? decodeURIComponent(loc.hash.slice(1)) : '';
    const target = id ? document.getElementById(id) : null;
    if (target && loc.arrival !== 'pop') {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (!first) {
      // A link starts the new page at the top (#stage-… links are scrolled by
      // the pathway itself, after this). Back and Forward keep the place the
      // browser restores, as on any site.
      if (loc.arrival === 'push') window.scrollTo({ top: 0, behavior: 'instant' });
      // Screen readers and keyboards start at the new page's heading
      const heading = document.querySelector('h1');
      if (heading && !heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    }
  }, [loc]);

  const openModal = (tab = 'school') => setModalState({ open: true, tab });
  const closeModal = () => setModalState((s) => ({ ...s, open: false }));
  const openPrivacy = () => setPrivacyOpen(true);

  const Page = PAGE_COMPONENTS[page];

  return (
    <MotionConfig reducedMotion="user">
      {page === 'hiring' ? (
        <HiringPage onBack={() => navigate('/')} onOpenPrivacy={openPrivacy} />
      ) : (
        <div className="min-h-screen selection:bg-accent selection:text-white">
          {/* Remounted per page, so the bar reads the new page's tone and length */}
          <Navbar key={route.path} currentPath={route.path} onOpenModal={openModal} />
          <main>
            <Page onOpenModal={openModal} />
            {/* Closing call, links and legal notice, with the footer slash */}
            <ClosingCtaFooter currentPath={route.path} onOpenModal={openModal} onOpenPrivacy={openPrivacy} />
          </main>
        </div>
      )}

      {/* On every page, so any page can open them */}
      <RegistrationModal
        isOpen={modalState.open}
        initialTab={modalState.tab}
        onClose={closeModal}
        onOpenPrivacy={openPrivacy}
      />
      <PrivacyNoticeModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </MotionConfig>
  );
}
