import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Calendar,
  Award,
  Menu,
  X,
} from 'lucide-react';
import { OriginWordmark } from './OriginLogo';

export function RollButton({
  children,
  onClick,
  href,
  className = '',
  style = {},
  icon = null,
}) {
  const inner = (
    <span className="roll-wrap">
      <span className="roll-primary">
        {children}
        {icon}
      </span>
      <span className="roll-secondary" aria-hidden="true">
        {children}
        {icon}
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`roll-btn ${className}`} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`roll-btn ${className}`} style={style}>
      {inner}
    </button>
  );
}

const MEGA_ITEMS = [
  {
    icon: Sparkles,
    title: 'The Origin Story',
    desc: 'Coordinate (0, 0) network overview & 5-phase growth strategy',
    href: '#story',
  },
  {
    icon: Compass,
    title: '8-Stage Pathway',
    desc: 'Problem → Idea → Build → Test → Pitch → Venture',
    href: '#cycle',
  },
  {
    icon: Layers,
    title: 'Selected Pillars',
    desc: 'ORIGIN Clubs, sprints, continuity network & 100% student IP',
    href: '#models',
  },
  {
    icon: Award,
    title: 'For Schools & Rubric',
    desc: '2-page Principal PDF, school fit & 8-criterion review rubric',
    href: '#schools',
  },
  {
    icon: Calendar,
    title: 'First 90-Day Pilot',
    desc: 'Weeks 1–13 validation schedule & concrete deliverables',
    href: '#sprint',
  },
  {
    icon: ShieldCheck,
    title: 'Opportunity Board & Events',
    desc: 'Verified national & global student competitions for 2027',
    href: '#opportunities',
  },
];

export default function Navbar({ onOpenModal, onOpenHiring }) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const exploreRef = useRef(null);
  const drawerToggleRef = useRef(null);

  // The mega-panel exists from md up; below that, Explore opens the bottom menu
  const isPhone = () => window.matchMedia('(max-width: 767px)').matches;

  // Move focus to a control that stays on screen before a menu button disappears,
  // so closing the pop-up it opens has somewhere to return to
  const openModalFrom = (anchorRef) => {
    anchorRef.current?.focus({ preventScroll: true });
    onOpenModal('school');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Story', href: '#story' },
    { label: 'Pillars', href: '#models' },
    { label: 'Pathway', href: '#cycle' },
    { label: 'For Schools', href: '#schools' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'Join', href: '#join' },
  ];

  return (
    <>
      {/* Aldena-Clean Centered Top Header + Original Dark-Obsidian Architectural Mega-Panel */}
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className="fixed top-0 left-0 right-0 z-50 theme-transition"
        style={{
          backgroundColor: scrolled || megaOpen ? 'rgba(8, 8, 8, 0.9)' : 'transparent',
          backdropFilter: scrolled || megaOpen ? 'blur(16px)' : 'none',
          borderBottom:
            scrolled || megaOpen ? '1px solid rgba(255,255,255,0.09)' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1480px] mx-auto px-5 md:px-10 min-h-16 flex items-center justify-center relative">
          {scrolled && (
            <a href="#top" className="hidden lg:inline-flex items-center absolute left-10">
              <OriginWordmark className="h-6 text-base" color="#ffffff" />
            </a>
          )}

          <nav className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 md:gap-x-7">
            <button
              ref={exploreRef}
              type="button"
              onClick={() => {
                if (isPhone()) setDrawerOpen((v) => !v);
                else setMegaOpen((v) => !v);
              }}
              onMouseEnter={() => {
                if (!isPhone()) setMegaOpen(true);
              }}
              className="inline-flex items-center gap-1 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/90 hover:text-white transition-opacity whitespace-nowrap"
            >
              <span>Explore</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-300 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMegaOpen(false)}
                className="py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                if (onOpenHiring) onOpenHiring();
              }}
              className="inline-flex items-center gap-1.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
              <span>Hiring</span>
            </button>
          </nav>

          {scrolled && (
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                onOpenModal('school');
              }}
              className="hidden xl:inline-flex items-center gap-1.5 absolute right-10 font-mono text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 border border-white/25 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              <span>Start an ORIGIN Club</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Original Dark-Obsidian Architectural Mega-Panel (Superior Editorial Counterpart!) */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block border-t border-white/10 bg-[#0A0A0A]/98 backdrop-blur-xl text-[#F3EFEA] shadow-2xl"
            >
              <div className="max-w-[1260px] mx-auto px-10 py-8 grid grid-cols-12 gap-8 items-stretch">
                {/* Left 2-Column Architectural Index */}
                <div className="col-span-8">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 mb-5">
                    ORIGIN — YOUTH ENTREPRENEURSHIP & INNOVATION NETWORK
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {MEGA_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setMegaOpen(false)}
                          className="p-3.5 border border-white/10 hover:border-white/30 hover:bg-white/[0.04] transition-all flex items-start gap-3.5 group"
                        >
                          <span
                            className="w-8 h-8 shrink-0 border border-white/15 flex items-center justify-center group-hover:border-[#D94826] transition-colors"
                            style={{ color: 'var(--accent)' }}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <div>
                            <div className="text-sm font-medium text-white group-hover:text-[#D94826] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-white/55 leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Right Editorial Spotlight Preview Card */}
                <div className="col-span-4 border border-white/10 bg-[#121110] p-4 flex flex-col justify-between">
                  <div className="relative aspect-[16/10] overflow-hidden bg-black mb-3.5">
                    <img
                      src="/images/ecell-workshop.png"
                      alt="ORIGIN School Pilot Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span
                      className="absolute bottom-2.5 left-3 font-mono text-[9px] uppercase tracking-[0.18em] px-2 py-0.5"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      FIRST 90-DAY PILOT
                    </span>
                  </div>
                  <div>
                    <div className="font-serif text-2xl text-white mb-1">
                      Bring ORIGIN to Your School
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed mb-4">
                      10–15 founding students, one Faculty Coordinator, zero specialist equipment,
                      and 100% student-owned IP.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        openModalFrom(exploreRef);
                      }}
                      className="w-full py-2.5 bg-white text-black font-mono text-[10px] font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-1.5 hover:bg-white/90 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
                      <span>Start School Conversation</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile-Only Compact Bottom-Center Menu Square (Hidden on Desktop) */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-14 left-1/2 -ml-[150px] w-[300px] p-4 border shadow-2xl backdrop-blur-xl"
              style={{
                backgroundColor: 'rgba(10, 10, 10, 0.95)',
                borderColor: 'rgba(255, 255, 255, 0.14)',
                color: '#f3efea',
              }}
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <OriginWordmark className="h-5 text-sm" color="#ffffff" />
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
                  INDEX
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1 mb-4">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setDrawerOpen(false)}
                    className="px-2.5 py-2 text-xs text-white/80 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    if (onOpenHiring) onOpenHiring();
                  }}
                  className="col-span-2 px-2.5 py-2 text-xs text-white hover:bg-white/10 transition-colors flex items-center justify-between border-t border-white/10 mt-1 pt-2.5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
                    <span>Intern Hiring</span>
                  </span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openModalFrom(drawerToggleRef);
                }}
                className="w-full py-2.5 bg-white text-black font-mono text-[10px] font-semibold uppercase tracking-[0.18em] hover:bg-white/90 transition-colors"
              >
                Start an ORIGIN Club →
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          ref={drawerToggleRef}
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-expanded={drawerOpen}
          className="h-10 w-10 border flex items-center justify-center backdrop-blur-xl shadow-2xl transition-transform hover:scale-105"
          style={{
            backgroundColor: 'rgba(12, 12, 12, 0.88)',
            borderColor: 'rgba(255, 255, 255, 0.16)',
            color: '#f3efea',
          }}
          aria-label="Toggle quick navigation"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>
    </>
  );
}
