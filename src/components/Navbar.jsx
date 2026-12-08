import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#top' },
    { label: 'Pillars', href: '#models' },
    { label: 'Pathway', href: '#cycle' },
    { label: 'For Schools', href: '#schools' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'Pilot', href: '#sprint' },
    { label: 'Join', href: '#join' },
  ];

  return (
    <>
      {/* Exact Aldena Studio Centered Minimal Top Nav */}
      <header
        className="fixed top-0 left-0 right-0 z-50 theme-transition"
        style={{
          backgroundColor: scrolled ? 'rgba(8, 8, 8, 0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1480px] mx-auto px-5 md:px-10 h-16 flex items-center justify-center relative">
          {scrolled && (
            <a href="#top" className="hidden lg:inline-flex items-center absolute left-10">
              <OriginWordmark className="h-6 text-base" color="#ffffff" />
            </a>
          )}

          <nav className="flex items-center gap-4 sm:gap-6 md:gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/85 hover:text-white transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {scrolled && (
            <button
              type="button"
              onClick={() => onOpenModal('school')}
              className="hidden xl:inline-flex items-center gap-1.5 absolute right-10 font-mono text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 border border-white/25 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              <span>Start an ORIGIN Club</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </header>

      {/* Aldena Studio Bottom-Center Compact Square Menu (Clean, Demo Switcher Removed!) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[300px] p-4 border shadow-2xl backdrop-blur-xl"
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
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenModal('school');
                }}
                className="w-full py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                Start an ORIGIN Club →
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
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
