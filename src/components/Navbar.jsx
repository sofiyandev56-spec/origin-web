import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { THEMES } from '../data/originData';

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

const TICKER_ITEMS = [
  'DELHI PILOT 2026',
  'SCHOOL E-CELLS',
  '12-WEEK VENTURE SPRINT',
  '100% STUDENT IP',
  'TEACHER SUPERVISED',
];

export default function Navbar({ theme, setTheme, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Cycle', href: '#cycle' },
    { label: 'E-Cells', href: '#showcase' },
    { label: 'Sprint', href: '#sprint' },
    { label: 'Charter', href: '#governance' },
  ];

  const isLightHeader = theme === 'corso-film';

  return (
    <>
      {/* Gobo + Aldena Ultra-Minimal Razor-Clean Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 theme-transition"
        style={{
          backgroundColor: scrolled
            ? isLightHeader
              ? 'rgba(239, 236, 230, 0.88)'
              : 'rgba(8, 8, 8, 0.82)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled
            ? `1px solid ${isLightHeader ? 'rgba(22,20,18,0.1)' : 'rgba(255,255,255,0.08)'}`
            : '1px solid transparent',
        }}
      >
        <div className="max-w-[1480px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-6">
          {/* Left Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0"
            style={{ color: isLightHeader ? 'var(--hero-text)' : '#f3efea' }}
          >
            <span className="font-display font-extrabold tracking-[-0.05em] text-2xl leading-none">
              Origin
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </a>

          {/* Center-Left Gobo-Style Micro Running Ticker */}
          <div
            className="hidden xl:flex items-center w-64 overflow-hidden opacity-55"
            style={{
              color: isLightHeader ? 'var(--hero-text)' : '#f3efea',
              maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            }}
          >
            <div className="animate-marquee-micro flex items-center gap-5 font-mono text-[10px] tracking-[0.18em] uppercase whitespace-nowrap">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <span key={`${item}-${i}`} className="flex items-center gap-5">
                  <span>{item}</span>
                  <span className="opacity-40">/</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Minimal Swiss Nav + Bracketed Gobo CTA */}
          <div className="flex items-center gap-6 md:gap-8">
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65 hover:opacity-100 transition-opacity"
                  style={{ color: isLightHeader ? 'var(--hero-text)' : '#f3efea' }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <RollButton
              onClick={() => onOpenModal('school')}
              className="font-mono text-[10px] md:text-[11px] font-medium uppercase tracking-[0.18em] px-3.5 py-2 border transition-colors"
              style={{
                borderColor: isLightHeader ? 'rgba(22,20,18,0.28)' : 'rgba(255,255,255,0.24)',
                color: isLightHeader ? 'var(--hero-text)' : '#f3efea',
              }}
              icon={
                <span
                  className="inline-block w-1.5 h-1.5 ml-1"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              }
            >
              [ Start an E-Cell ]
            </RollButton>
          </div>
        </div>
      </header>

      {/* Aldena-Style Floating Compact Bottom-Right Dock + Bespoke 3-Palette Live Switcher */}
      <div className="fixed bottom-4 right-5 z-50 flex items-center gap-2">
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-14 right-0 w-[310px] p-4 border shadow-2xl backdrop-blur-xl"
              style={{
                backgroundColor: 'rgba(10, 10, 10, 0.94)',
                borderColor: 'rgba(255, 255, 255, 0.14)',
                color: '#f3efea',
              }}
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45 mb-2.5">
                Sections
              </div>
              <div className="grid grid-cols-2 gap-1 mb-4">
                {[...navLinks, { label: 'Join & FAQ', href: '#join' }].map((l) => (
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
                  Art Direction Palette (Live)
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

        {/* Compact Aldena Menu Square */}
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          className="h-10 w-10 border flex items-center justify-center backdrop-blur-xl shadow-2xl transition-transform hover:scale-105"
          style={{
            backgroundColor: 'rgba(12, 12, 12, 0.88)',
            borderColor: 'rgba(255, 255, 255, 0.16)',
            color: '#f3efea',
          }}
          aria-label="Open navigation menu"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Whisper-Quiet Inline 3-Palette Switcher Bar */}
        <div
          className="h-10 px-1.5 border backdrop-blur-xl shadow-2xl flex items-center gap-1"
          style={{
            backgroundColor: 'rgba(12, 12, 12, 0.88)',
            borderColor: 'rgba(255, 255, 255, 0.16)',
          }}
        >
          {THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className="relative h-7 px-2.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] flex items-center gap-1.5 transition-colors"
                style={{
                  color: active ? 'var(--accent-ink)' : 'rgba(255,255,255,0.68)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="dock-theme-indicator"
                    className="absolute inset-0"
                    style={{ backgroundColor: 'var(--accent)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span
                  className="relative z-10 w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: active ? 'var(--accent-ink)' : t.accent }}
                />
                <span className="relative z-10 hidden sm:inline">{t.label}</span>
                <span className="relative z-10 sm:hidden">{t.num}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
