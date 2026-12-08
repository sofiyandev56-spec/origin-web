import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { THEMES } from '../data/originData';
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

export default function Navbar({ theme, setTheme, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#top' },
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Models', href: '#models' },
    { label: 'Cycle', href: '#cycle' },
    { label: 'Sprint', href: '#sprint' },
    { label: 'Join', href: '#join' },
  ];

  return (
    <>
      {/* Exact Aldena Studio Centered Minimal Top Nav */}
      <header
        className="fixed top-0 left-0 right-0 z-50 theme-transition"
        style={{
          backgroundColor: scrolled ? 'rgba(8, 8, 8, 0.84)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1480px] mx-auto px-5 md:px-10 h-16 flex items-center justify-center relative">
          {/* Official Slashed-O ORIGIN Logo appears cleanly left after scrolling past Hero */}
          {scrolled && (
            <a href="#top" className="hidden lg:inline-flex items-center absolute left-10">
              <OriginWordmark className="h-6 text-base" color="#ffffff" />
            </a>
          )}

          {/* Centered Aldena Minimal Links */}
          <nav className="flex items-center gap-5 sm:gap-7 md:gap-9">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/85 hover:text-white transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Subtle Top-Right CTA appears cleanly after scrolling past Hero */}
          {scrolled && (
            <button
              type="button"
              onClick={() => onOpenModal('school')}
              className="hidden lg:inline-flex items-center gap-1.5 absolute right-10 font-mono text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 border border-white/25 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              <span>Start an ORIGIN Club</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </header>

      {/* Aldena Studio Bottom-Center Compact Square Menu + Whisper-Clean 3-Palette Switcher */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[310px] p-4 border shadow-2xl backdrop-blur-xl"
              style={{
                backgroundColor: 'rgba(10, 10, 10, 0.94)',
                borderColor: 'rgba(255, 255, 255, 0.14)',
                color: '#f3efea',
              }}
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45 mb-2.5">
                Jump to Section
              </div>
              <div className="grid grid-cols-2 gap-1 mb-4">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setDrawerOpen(false)}
                    className="px-2.5 py-1.5 text-xs text-white/80 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40" />
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45 mb-2">
                  Live Studio Palette
                </div>
                <div className="space-y-1.5">
                  {THEMES.map((t) => {
                    const active = theme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTheme(t.id)}
                        className="w-full px-3 py-2 text-left border transition-colors flex items-center justify-between"
                        style={{
                          borderColor: active ? t.accent : 'rgba(255,255,255,0.1)',
                          backgroundColor: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                        }}
                      >
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                            {t.num} · {t.label}
                          </div>
                          <div className="text-[10px] text-white/50">{t.desc}</div>
                        </div>
                        <span className="flex items-center gap-1">
                          <span
                            className="w-3 h-3 border border-white/25"
                            style={{ backgroundColor: t.swatch }}
                          />
                          <span
                            className="w-3 h-3 border border-white/25"
                            style={{ backgroundColor: t.accent }}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Aldena Iconic Compact Center Dark Menu Square */}
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          className="h-10 w-10 border flex items-center justify-center backdrop-blur-xl shadow-2xl transition-transform hover:scale-105"
          style={{
            backgroundColor: 'rgba(12, 12, 12, 0.88)',
            borderColor: 'rgba(255, 255, 255, 0.16)',
            color: '#f3efea',
          }}
          aria-label="Open navigation and theme switcher"
          title="Menu & Live Palette Switcher"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>
    </>
  );
}
