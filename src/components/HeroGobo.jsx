import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { HERO_CARDS, HERO_SPOTLIGHT_TICKS } from '../data/originData';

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

export default function HeroGobo({ theme, onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [paused, setPaused] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [tickIdx, setTickIdx] = useState(0);
  const [cubeTilt, setCubeTilt] = useState({ rx: 0, ry: 0 });
  const dragStartX = useRef(null);
  const dragged = useRef(false);

  // Auto-advance 3D cylindrical carousel
  useEffect(() => {
    if (paused || selectedCard) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, selectedCard]);

  // Aldena-inspired 01/04 cycling spotlight card
  useEffect(() => {
    const timer = setInterval(() => {
      setTickIdx((prev) => (prev + 1) % HERO_SPOTLIGHT_TICKS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const handleHeroMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const nx = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
    const ny = (e.clientY / innerHeight - 0.5) * 2;
    setCubeTilt({ rx: -ny * 28, ry: nx * 36 });
  };

  // True pointer-drag carousel navigation
  const onPointerDown = (e) => {
    dragStartX.current = e.clientX;
    dragged.current = false;
    setPaused(true);
  };

  const onPointerUp = (e) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 42) {
      dragged.current = true;
      if (dx < 0) {
        setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + HERO_CARDS.length) % HERO_CARDS.length);
      }
    }
    dragStartX.current = null;
    setPaused(false);
  };

  const activeCard = HERO_CARDS[activeIndex];
  const currentTick = HERO_SPOTLIGHT_TICKS[tickIdx];

  const getOffset = (idx) => {
    const n = HERO_CARDS.length;
    let diff = idx - activeIndex;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  return (
    <section
      id="models"
      onMouseMove={handleHeroMouseMove}
      className="relative scroll-mt-16 min-h-screen flex flex-col justify-between py-24 overflow-hidden theme-transition film-grain border-t"
      style={{
        backgroundColor: 'var(--bg-hero)',
        color: 'var(--hero-text)',
        borderColor: 'var(--hero-border)',
      }}
    >
      {/* Subtle studio ambient vignette */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            theme === 'corso-film'
              ? `radial-gradient(55% 42% at 50% 45%, ${activeCard.accent}12, transparent 72%)`
              : `radial-gradient(55% 42% at 50% 45%, ${activeCard.accent}20, transparent 74%)`,
        }}
      />

      {/* Top Editorial Display Row (Oversized Serif + Clean Controls) */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-5 md:px-10 pt-3 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div
            className="font-mono text-[10px] uppercase tracking-[0.24em] mb-1.5"
            style={{ color: 'var(--hero-muted)' }}
          >
            STUDENTS × BUILDERS — INSTITUTIONAL ENTREPRENEURSHIP STUDIO
          </div>
          <h1 className="font-serif text-6xl sm:text-7xl md:text-[96px] leading-[0.86] tracking-[-0.035em]">
            Origin Studio<span style={{ color: 'var(--accent)' }}>.</span>
          </h1>
        </div>

        <div
          className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--hero-muted)' }}
        >
          <div className="hidden sm:block text-right">
            <div>DRAG OR CLICK CAROUSEL</div>
            <div style={{ color: 'var(--hero-text)' }} className="mt-0.5">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(HERO_CARDS.length).padStart(2, '0')} — {activeCard.title}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + HERO_CARDS.length) % HERO_CARDS.length)
              }
              className="w-9 h-9 border flex items-center justify-center hover:opacity-75 transition-opacity"
              style={{ borderColor: 'var(--hero-border)', color: 'var(--hero-text)' }}
              aria-label="Previous card"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length)}
              className="w-9 h-9 border flex items-center justify-center hover:opacity-75 transition-opacity"
              style={{ borderColor: 'var(--hero-border)', color: 'var(--hero-text)' }}
              aria-label="Next card"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Centerpiece: Gobo-Style Draggable 3D Curved Cylindrical Carousel */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className="relative z-10 w-full my-5 md:my-6 h-[340px] sm:h-[380px] md:h-[415px] flex items-center justify-center select-none touch-pan-y"
        style={{ perspective: '1320px' }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {HERO_CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = absOffset <= 2;

            // Cylindrical arc math matching Gobo's inward-curved studio cards
            const translateX = offset * 288;
            const translateZ = -absOffset * absOffset * 82;
            const rotateY = -offset * 24;
            const scale = isCenter ? 1.02 : absOffset === 1 ? 0.94 : 0.84;
            const opacity = !visible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.88 : 0.48;

            return (
              <motion.article
                key={card.id}
                data-cursor={isCenter ? 'open' : 'drag'}
                onClick={() => {
                  if (dragged.current) return;
                  if (isCenter) {
                    setSelectedCard(card);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 175,
                  damping: 25,
                  mass: 0.9,
                }}
                className="absolute w-[248px] sm:w-[270px] md:w-[292px] h-[325px] sm:h-[355px] md:h-[380px] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.55)] border flex flex-col cursor-pointer"
                style={{
                  zIndex: 20 - absOffset * 5,
                  backgroundColor: card.frameBg,
                  borderColor: isCenter ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.1)',
                  pointerEvents: visible ? 'auto' : 'none',
                }}
              >
                {/* Crisp Gobo Top Metadata Rail */}
                <div className="px-3.5 py-2 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] uppercase bg-black/70 text-white/90 border-b border-white/10">
                  <span className="truncate font-semibold">{card.title}</span>
                  <span className="opacity-70 shrink-0 ml-2">{card.tag}</span>
                </div>

                {/* Color-Blocked Studio Image Frame */}
                <div className="relative flex-1 p-3.5 flex flex-col justify-between overflow-hidden">
                  <div className="relative flex-1 overflow-hidden border border-white/15 bg-black">
                    <img
                      src={card.image}
                      alt={card.title}
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-white/85">
                      <span>{card.code}</span>
                      <span>DELHI</span>
                    </div>
                  </div>
                  <p className="mt-2.5 text-[11px] leading-snug text-white/90 line-clamp-2">
                    {card.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Bottom Hero Architectural Band: Statement + Mouse-Reactive 3D Cube + Aldena 01/04 Cycling Card */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-5 md:px-10 pt-2 grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
        {/* Bottom-Left Editorial Headline */}
        <div className="lg:col-span-5">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
            style={{ color: 'var(--hero-muted)' }}
          >
            YOUTH VENTURE ECOSYSTEM · DELHI, INDIA
          </div>
          <h2 className="font-sans font-medium text-2xl sm:text-3xl md:text-[38px] tracking-[-0.03em] leading-[1.06]">
            We turn school students{' '}
            <span className="opacity-40 font-normal">into real builders.</span>
          </h2>
          <div className="mt-3 font-mono text-xs tracking-[0.16em] uppercase opacity-70">
            <ScrambleText text={`${activeCard.code}  //  ${activeCard.title}`} />
          </div>
        </div>

        {/* Bottom-Center Mouse-Reactive 3D Rotating ORIGIN "O" Emblem */}
        <div className="lg:col-span-2 flex justify-center items-center py-1">
          <div
            className="relative flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(520px) rotateX(${cubeTilt.rx}deg) rotateY(${cubeTilt.ry}deg)`,
              transformStyle: 'preserve-3d',
            }}
            aria-label="Rotating 3D Origin O emblem"
          >
            {/* Soft Ambient Theme Glow */}
            <div
              className="absolute w-24 h-24 rounded-full blur-2xl opacity-75"
              style={{ backgroundColor: 'var(--cube-glow)' }}
            />

            {/* Delicate Counter-Rotating Outer Orbital Hairline Ring */}
            <div
              className="absolute w-[104px] h-[104px] rounded-full border border-dashed opacity-35 origin-orbit-spin"
              style={{ borderColor: 'var(--hero-text)' }}
            >
              <span
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>

            {/* Extruded 3D Rotating Sculptural "O" Monolith */}
            <div className="origin-o-scene">
              <div className="origin-o-3d">
                {[-9, -6, -3, 0, 3, 6, 9].map((z, layerIdx) => {
                  const isFrontOrBack = layerIdx === 0 || layerIdx === 6;
                  return (
                    <span
                      key={z}
                      className="origin-o-slice font-serif select-none"
                      style={{
                        transform: `translateZ(${z}px)`,
                        color: isFrontOrBack ? 'var(--hero-text)' : 'var(--accent)',
                        opacity: isFrontOrBack ? 1 : 0.45,
                      }}
                    >
                      O
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Tiny Centered Accent Core Dot */}
            <div
              className="absolute w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </div>
        </div>

        {/* Bottom-Right Aldena-Inspired 01/04 Cycling Glass Card with Progress Rail */}
        <div className="lg:col-span-5 flex lg:justify-end">
          <div
            className="w-full max-w-[340px] p-4 sm:p-5 border backdrop-blur-md"
            style={{
              backgroundColor:
                theme === 'corso-film' ? 'rgba(22, 20, 18, 0.94)' : 'rgba(14, 14, 14, 0.86)',
              borderColor: 'rgba(255,255,255,0.14)',
              color: '#f3efea',
            }}
          >
            {/* Thin Auto-Ticking Progress Line */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex-1 h-[1px] bg-white/15 overflow-hidden">
                <motion.div
                  key={tickIdx}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 4.2, ease: 'linear' }}
                  style={{
                    transformOrigin: 'left',
                    backgroundColor: 'var(--accent)',
                  }}
                  className="h-full w-full"
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-white/65 shrink-0">
                {currentTick.num}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tickIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
              >
                <div className="font-sans font-medium text-sm mb-1">{currentTick.title}</div>
                <p className="text-xs leading-relaxed text-white/65">{currentTick.copy}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Crisp Editorial Detail Modal when Clicking Center 3D Card */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl border shadow-2xl overflow-hidden bg-[#0a0a0a] text-[#f3efea]"
              style={{ borderColor: 'rgba(255,255,255,0.16)' }}
            >
              <div className="relative h-56 overflow-hidden">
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
                <h3 className="font-serif text-3xl sm:text-4xl mb-3">{selectedCard.title}</h3>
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
