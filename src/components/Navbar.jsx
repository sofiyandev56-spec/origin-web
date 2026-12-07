import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Palette } from 'lucide-react';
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
    <>
      <span className="roll-wrap">
        <span className="roll-primary flex items-center gap-1.5">
          {children}
          {icon}
        </span>
        <span className="roll-secondary flex items-center gap-1.5" aria-hidden="true">
          {children}
          {icon}
        </span>
      </span>
    </>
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
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Builder Cycle', href: '#cycle' },
    { label: 'E-Cells', href: '#showcase' },
    { label: '12-Week Sprint', href: '#sprint' },
    { label: 'Governance', href: '#governance' },
    { label: 'Join', href: '#join' },
  ];

  const isEditorialTop = theme === 'editorial' && !scrolled;

  return (
    <>
      {/* Top Studio Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 theme-transition"
        style={{
          backgroundColor: scrolled
            ? theme === 'editorial'
              ? 'rgba(244, 239, 230, 0.85)'
              : 'rgba(7, 12, 24, 0.78)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled
            ? `1px solid ${theme === 'editorial' ? 'rgba(24,22,20,0.1)' : 'rgba(255,255,255,0.08)'}`
            : '1px solid transparent',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 group"
            style={{ color: isEditorialTop || theme === 'editorial' ? 'var(--hero-text)' : '#ffffff' }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <span className="font-display font-extrabold tracking-[-0.04em] text-xl md:text-2xl">
              ORIGIN
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.2em] uppercase opacity-60 pl-2 border-l border-current">
              Students × Builders
            </span>
          </a>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-75 hover:opacity-100 transition-opacity"
                style={{
                  color: theme === 'editorial' ? 'var(--text-on-light)' : '#ffffff',
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Live Theme Switcher + CTA */}
          <div className="flex items-center gap-2.5">
            {/* Desktop Live 3-Theme Switcher */}
            <div
              className="hidden md:flex items-center p-1 rounded-full border theme-transition"
              style={{
                backgroundColor:
                  theme === 'editorial' ? 'rgba(24,22,20,0.06)' : 'rgba(255,255,255,0.06)',
                borderColor:
                  theme === 'editorial' ? 'rgba(24,22,20,0.14)' : 'rgba(255,255,255,0.14)',
              }}
              title="Preview all 3 visual palettes live"
            >
              {THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className="relative px-2.5 py-1 rounded-full font-mono text-[10px] tracking-wider uppercase flex items-center gap-1.5 transition-colors"
                    style={{
                      color: active
                        ? 'var(--accent-ink)'
                        : theme === 'editorial'
                        ? 'var(--text-on-light)'
                        : 'rgba(255,255,255,0.75)',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-theme-pill"
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span
                      className="relative z-10 w-2 h-2 rounded-full border border-white/30"
                      style={{ backgroundColor: active ? 'var(--accent-ink)' : t.accent }}
                    />
                    <span className="relative z-10">{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Theme Button */}
            <button
              type="button"
              onClick={() => setThemeMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-full border"
              style={{
                borderColor:
                  theme === 'editorial' ? 'rgba(24,22,20,0.2)' : 'rgba(255,255,255,0.2)',
                color: theme === 'editorial' ? 'var(--text-on-light)' : '#ffffff',
              }}
              aria-label="Switch theme"
            >
              <Palette className="w-4 h-4" />
            </button>

            {/* Primary CTA */}
            <RollButton
              onClick={() => onOpenModal('school')}
              className="px-4 py-2 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              Start E-Cell
            </RollButton>
          </div>
        </div>

        {/* Mobile Theme Drawer */}
        <AnimatePresence>
          {themeMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden px-5 pb-3 flex items-center gap-2 flex-wrap"
            >
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTheme(t.id);
                    setThemeMenuOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5 border"
                  style={{
                    backgroundColor: theme === t.id ? 'var(--accent)' : 'rgba(15,23,42,0.85)',
                    color: theme === t.id ? 'var(--accent-ink)' : '#ffffff',
                    borderColor: 'rgba(255,255,255,0.16)',
                  }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: t.accent }} />
                  {t.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Aldena-Inspired Floating Bottom Compact Menu Pill */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
        <div className="relative flex flex-col items-center">
          <AnimatePresence>
            {drawerOpen && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.94 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mb-3 w-72 rounded-2xl p-4 shadow-2xl border backdrop-blur-xl"
                style={{
                  backgroundColor: 'rgba(11, 19, 36, 0.92)',
                  borderColor: 'rgba(255, 255, 255, 0.14)',
                  color: '#ffffff',
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-3">
                  Jump to section
                </div>
                <div className="grid grid-cols-2 gap-1.5 mb-3">
                  {navLinks.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={() => setDrawerOpen(false)}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/10">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2">
                    Live Palette Demo
                  </div>
                  <div className="flex gap-1.5">
                    {THEMES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTheme(t.id)}
                        className="flex-1 py-1.5 px-2 rounded-lg font-mono text-[9px] uppercase tracking-wider border transition-all"
                        style={{
                          backgroundColor: theme === t.id ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
                          color: theme === t.id ? 'var(--accent-ink)' : '#ffffff',
                          borderColor: theme === t.id ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                        }}
                      >
                        {t.label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border shadow-2xl backdrop-blur-xl transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(12, 16, 28, 0.86)',
              borderColor: 'rgba(255, 255, 255, 0.16)',
              color: '#ffffff',
            }}
            aria-label="Toggle quick navigation"
          >
            {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
              {drawerOpen ? 'Close' : 'Index · Themes'}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
