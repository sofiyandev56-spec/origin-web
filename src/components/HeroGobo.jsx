import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { HERO_CARDS } from '../data/originData';
import { OriginMark } from './OriginLogo';
import { RollButton } from './Navbar';
import useDialog from '../hooks/useDialog';
import { useMediaQuery } from '../hooks/useViewport';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#×';

function ScrambleText({ text }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 18;
    const interval = setInterval(() => {
      frame += 1;
      const resolved = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < resolved) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}

// =========================================================================
// SPECTOR-INSPIRED 2x3 EXPANDING ACCORDION PHOTO GRID
// Hovering any photo fluidly expands its width (flex-grow: 2.35) AND gently
// expands its row height while sibling cards compress smoothly and the title
// glides up over a cinematic bottom scrim.
// =========================================================================
export default function HeroGobo({ onOpenModal }) {
  const [hoveredId, setHoveredId] = useState(HERO_CARDS[2].id);
  const [selectedCard, setSelectedCard] = useState(null);
  const [oTilt, setOTilt] = useState({ rx: 0, ry: 0 });
  // Touch screens and phones cannot hover, so every tile shows its title at rest
  const showAll = useMediaQuery('(hover: none), (max-width: 767px)');
  const dialogRef = useDialog(selectedCard !== null, () => setSelectedCard(null));

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const nx = (e.clientX / innerWidth - 0.5) * 2;
    const ny = (e.clientY / innerHeight - 0.5) * 2;
    setOTilt({ rx: -ny * 26, ry: nx * 34 });
  };

  const row1 = HERO_CARDS.slice(0, 3);
  const row2 = HERO_CARDS.slice(3, 6);

  const hoveredRow = row1.some((c) => c.id === hoveredId)
    ? 1
    : row2.some((c) => c.id === hoveredId)
    ? 2
    : 0;

  const activeCard = HERO_CARDS.find((c) => c.id === hoveredId) || HERO_CARDS[0];

  const renderRow = (cards, rowNum) => {
    const isRowActive = hoveredRow === rowNum;
    const isOtherRowActive = hoveredRow !== 0 && hoveredRow !== rowNum;

    return (
      <div className="flex flex-col md:flex-row gap-2.5 w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
        {cards.map((card) => {
          const isHovered = hoveredId === card.id;
          // Exact Spector flex-grow accordion physics on desktop!
          const flexGrow = !showAll && isRowActive ? (isHovered ? 2.45 : 0.78) : 1;
          const height =
            showAll ? '355px' : isRowActive ? '410px' : isOtherRowActive ? '300px' : '355px';
          const revealed = showAll || isHovered;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredId(card.id)}
              className="relative overflow-hidden rounded-[12px] cursor-pointer group bg-black transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[260px] h-[280px] md:h-[var(--tile-h)] md:basis-0 md:grow-[var(--tile-grow)]"
              style={{ '--tile-grow': flexGrow, '--tile-h': height }}
            >
              {/* Monochrome at rest -> blooms into crisp color smoothly on hover! */}
              <img
                src={card.image}
                alt={card.title}
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: isHovered ? 'scale(1.05)' : 'scale(1.0)',
                  filter: isHovered ? 'grayscale(0%) contrast(1.04)' : 'grayscale(100%) contrast(1.08)',
                }}
              />

              {/* Subtle resting atmospheric vignette + rich hover scrim */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.14) 45%, rgba(0,0,0,0.82) 100%)',
                  opacity: revealed ? 1 : 0.4,
                }}
              />

              {/* Top-Left Subtle Code Stamp + Tiny Basic-Color Detail Dot on Hover */}
              <div
                className="absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 transition-all duration-500"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'translateY(0px)' : 'translateY(-8px)',
                }}
              >
                <span>{card.code}</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/75 border border-white/20 text-[9px] text-white">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: card.accent }}
                  />
                  <span>{card.tag}</span>
                </span>
              </div>

              {/* Exact Spector Centered Bottom Title + Subtitle Glide-Up Reveal */}
              <div
                className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-center text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'translateY(0px)' : 'translateY(22px)',
                }}
              >
                <h3
                  className={`font-sans font-medium text-2xl sm:text-3xl tracking-[-0.03em] leading-tight drop-shadow-md ${
                    showAll ? 'md:text-2xl lg:text-[28px]' : 'md:text-[34px]'
                  }`}
                >
                  {card.title}
                </h3>
                <div className="mt-1 font-sans text-xs sm:text-sm text-white/75 tracking-wide">
                  {card.tag} · ORIGIN Network
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCard(card)}
                onFocus={() => setHoveredId(card.id)}
                aria-label={`${card.title}: view details`}
                className="absolute inset-0 z-10 rounded-[12px] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="models"
      onMouseMove={handleMouseMove}
      className="relative scroll-mt-16 py-24 md:py-28 overflow-hidden theme-transition film-grain border-t"
      style={{
        backgroundColor: 'var(--bg-hero)',
        color: 'var(--hero-text)',
        borderColor: 'var(--hero-border)',
      }}
    >
      {/* Top Editorial Display Row */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-5 md:px-10 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div
            className="font-mono text-[10px] uppercase tracking-[0.24em] mb-1.5"
            style={{ color: 'var(--hero-muted)' }}
          >
            STUDENTS × BUILDERS — INTERACTIVE ARCHIVE
          </div>
          <h2 className="font-serif text-5xl sm:text-6xl md:text-[82px] leading-[0.88] tracking-[-0.035em]">
            Selected Pillars<span style={{ color: 'var(--accent)' }}>.</span>
          </h2>
        </div>

        <div
          className="font-mono text-[10px] uppercase tracking-[0.18em] md:text-right"
          style={{ color: 'var(--hero-muted)' }}
        >
          <div>HOVER TO EXPAND · CLICK TO INSPECT</div>
          <div style={{ color: 'var(--hero-text)' }} className="mt-0.5">
            {activeCard.code} — {activeCard.title}
          </div>
        </div>
      </div>

      {/* SPECTOR 2x3 EXPANDING HOVER PHOTO GRID */}
      <div
        onMouseLeave={() => setHoveredId(null)}
        className="relative z-10 max-w-[1480px] w-full mx-auto px-3 sm:px-5 md:px-8 space-y-2.5"
      >
        {renderRow(row1, 1)}
        {renderRow(row2, 2)}
      </div>

      {/* Bottom Architectural Band: Statement + Extruded 3D Rotating Official Mark + Direct CTA */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-5 md:px-10 pt-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        <div className="lg:col-span-5">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
            style={{ color: 'var(--hero-muted)' }}
          >
            YOUTH ENTREPRENEURSHIP & INNOVATION NETWORK
          </div>
          <h3 className="font-sans font-medium text-2xl sm:text-3xl md:text-[36px] tracking-[-0.03em] leading-[1.08]">
            Turn real problems{' '}
            <span className="opacity-45 font-normal">into tested projects.</span>
          </h3>
          <div className="mt-3 font-mono text-xs tracking-[0.16em] uppercase opacity-70">
            <ScrambleText text={`${activeCard.code}  //  ${activeCard.title}`} />
          </div>
        </div>

        {/* Bottom-Center Mouse-Reactive 3D Rotating Official ORIGIN Slashed-O Emblem */}
        <div className="lg:col-span-2 flex justify-center items-center py-2">
          <div
            className="relative flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(520px) rotateX(${oTilt.rx}deg) rotateY(${oTilt.ry}deg)`,
              transformStyle: 'preserve-3d',
            }}
            aria-label="Rotating 3D Origin official mark"
          >
            <div
              className="absolute w-24 h-24 rounded-full blur-2xl opacity-75"
              style={{ backgroundColor: 'var(--cube-glow)' }}
            />
            <div
              className="absolute w-[108px] h-[108px] rounded-full border border-dashed opacity-35 origin-orbit-spin"
              style={{ borderColor: 'var(--hero-text)' }}
            >
              <span
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
            <div className="origin-o-scene">
              <div className="origin-o-3d">
                {[-9, -6, -3, 0, 3, 6, 9].map((z, layerIdx) => {
                  const isFrontOrBack = layerIdx === 0 || layerIdx === 6;
                  return (
                    <span
                      key={z}
                      className="origin-o-slice select-none"
                      style={{
                        transform: `translateZ(${z}px)`,
                        color: isFrontOrBack ? 'var(--hero-text)' : 'var(--accent)',
                        opacity: isFrontOrBack ? 1 : 0.45,
                      }}
                    >
                      <OriginMark className="w-[74px] h-[74px]" color="currentColor" />
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Right Clean Direct Action (Removed Duplicate 01/04 Card!) */}
        <div className="lg:col-span-5 flex flex-col lg:items-end justify-center gap-3">
          <p
            className="text-xs sm:text-sm lg:text-right max-w-sm leading-relaxed"
            style={{ color: 'var(--hero-muted)' }}
          >
            Click any tile above to inspect ORIGIN’s school operating framework, or jump straight
            to our Principal Briefing below.
          </p>
          <RollButton
            onClick={() => onOpenModal('school')}
            className="px-6 py-3 bg-white text-black font-mono text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap hover:bg-white/90 transition-colors"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#e63926] mr-1" />
            Start an ORIGIN Club
          </RollButton>
        </div>
      </div>

      {/* Crisp Editorial Detail Modal when Clicking Any Expanded Photo */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="pillar-dialog-title"
              tabIndex={-1}
              data-lenis-prevent
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[92vh] overflow-y-auto overscroll-contain focus:outline-none border shadow-2xl bg-[#0a0a0a] text-[#f3efea]"
              style={{ borderColor: 'rgba(255,255,255,0.16)' }}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="absolute top-4 right-4 w-9 h-9 bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
                  aria-label="Close card preview"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                  {selectedCard.tag} · {selectedCard.code}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 id="pillar-dialog-title" className="font-serif text-3xl sm:text-4xl mb-3">{selectedCard.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed mb-5">{selectedCard.summary}</p>
                <ul className="space-y-2.5 mb-7 border-t border-white/10 pt-4">
                  {selectedCard.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 shrink-0"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCard(null);
                    onOpenModal('school');
                  }}
                  className="w-full py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2 whitespace-nowrap transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <span>Bring ORIGIN to Your School</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
