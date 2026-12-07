import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X, Sparkles } from 'lucide-react';
import { HERO_CARDS } from '../data/originData';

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
    }, 32);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}

export default function HeroGobo({ theme, onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [paused, setPaused] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false });
  const stageRef = useRef(null);

  // Smooth auto-rotation through the 3D cylindrical carousel
  useEffect(() => {
    if (paused || selectedCard) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused, selectedCard]);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const activeCard = HERO_CARDS[activeIndex];

  const getOffset = (idx) => {
    const n = HERO_CARDS.length;
    let diff = idx - activeIndex;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 overflow-hidden theme-transition film-grain"
      style={{
        backgroundColor: 'var(--bg-hero)',
        color: 'var(--hero-text)',
      }}
    >
      {/* Ambient Radial Glow reacting to active card */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            theme === 'editorial'
              ? `radial-gradient(60% 45% at 50% 42%, ${activeCard.accent}18, transparent 70%)`
              : `radial-gradient(60% 45% at 50% 44%, ${activeCard.accent}24, transparent 72%)`,
        }}
      />

      {/* Top Giant Editorial Display Title Row (Gobo + Aldena hybrid) */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 pt-2 md:pt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] mb-2"
            style={{ color: 'var(--accent)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Independent Student-Led Entrepreneurship Ecosystem</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-6xl sm:text-7xl md:text-[92px] leading-[0.88] tracking-[-0.03em]"
          >
            Origin<span style={{ color: 'var(--accent)' }}>.</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em]"
          style={{ color: 'var(--hero-muted)' }}
        >
          <div className="hidden sm:block text-right">
            <div>DELHI PILOT · 2026</div>
            <div style={{ color: 'var(--hero-text)' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_CARDS.length).padStart(2, '0')}{' '}
              — {activeCard.title}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + HERO_CARDS.length) % HERO_CARDS.length)
              }
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:scale-105 transition-transform"
              style={{ borderColor: 'var(--hero-border)', color: 'var(--hero-text)' }}
              aria-label="Previous card"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length)}
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:scale-105 transition-transform"
              style={{ borderColor: 'var(--hero-border)', color: 'var(--hero-text)' }}
              aria-label="Next card"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Centerpiece: Gobo-Inspired 3D Curved Cylindrical Showcase Carousel */}
      <div
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setPaused(false);
          setCursorPos((p) => ({ ...p, visible: false }));
        }}
        onMouseMove={handleMouseMove}
        className="relative z-10 w-full my-6 md:my-8 h-[360px] sm:h-[400px] md:h-[430px] flex items-center justify-center select-none cursor-pointer"
        style={{ perspective: '1350px' }}
      >
        {/* Gobo-style Floating OPEN Square Magnetic Cursor */}
        <motion.div
          className="pointer-events-none hidden md:flex items-center justify-center absolute z-40 w-20 h-20 rounded-md font-mono text-[11px] font-semibold tracking-[0.2em] uppercase shadow-2xl"
          animate={{
            x: cursorPos.x - 40,
            y: cursorPos.y - 40,
            opacity: cursorPos.visible ? 1 : 0,
            scale: cursorPos.visible ? 1 : 0.7,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.45 }}
          style={{
            left: 0,
            top: 0,
            backgroundColor: theme === 'editorial' ? '#181614' : '#ffffff',
            color: theme === 'editorial' ? '#f4efe6' : '#050505',
          }}
        >
          OPEN
        </motion.div>

        {/* Curved 3D Cards */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {HERO_CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = absOffset <= 2;

            // Cylindrical arc geometry (matching Gobo's inward-curved edges!)
            const translateX = offset * 285;
            const translateZ = -absOffset * absOffset * 78;
            const rotateY = -offset * 22;
            const scale = isCenter ? 1.03 : absOffset === 1 ? 0.94 : 0.84;
            const opacity = !visible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.86 : 0.45;

            return (
              <motion.article
                key={card.id}
                onClick={() => {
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
                  stiffness: 185,
                  damping: 26,
                  mass: 0.9,
                }}
                className="absolute w-[250px] sm:w-[270px] md:w-[290px] h-[330px] sm:h-[360px] md:h-[385px] rounded-2xl overflow-hidden shadow-2xl border flex flex-col"
                style={{
                  zIndex: 20 - absOffset * 5,
                  background: card.bg,
                  borderColor: isCenter ? card.accent : 'rgba(255,255,255,0.14)',
                  pointerEvents: visible ? 'auto' : 'none',
                }}
              >
                {/* Card Header Strip (Gobo style) */}
                <div className="px-4 py-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase bg-black/55 backdrop-blur-md text-white/90 border-b border-white/10">
                  <span className="truncate font-semibold">{card.title}</span>
                  <span style={{ color: card.accent }}>{card.tag}</span>
                </div>

                {/* Card Visual Body */}
                <div className="relative flex-1 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Bottom Card Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                    <div
                      className="font-mono text-[10px] tracking-[0.18em] uppercase mb-1.5"
                      style={{ color: card.accent }}
                    >
                      {card.code}
                    </div>
                    <p className="text-xs sm:text-[13px] leading-snug text-white/90 line-clamp-3">
                      {card.summary}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Bottom Hero Footer Row: Editorial Statement + Rotating 3D Wireframe Cube + Scramble Ticker */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 pt-2 grid grid-cols-1 md:grid-cols-12 items-end gap-6">
        {/* Bottom-Left Headline */}
        <div className="md:col-span-5">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.2em] mb-2"
            style={{ color: 'var(--hero-muted)' }}
          >
            SCHOOL ENTREPRENEURSHIP CELLS · DELHI, INDIA
          </div>
          <h2 className="font-sans font-semibold text-2xl sm:text-3xl md:text-4xl tracking-[-0.03em] leading-[1.08]">
            We turn school students{' '}
            <span className="opacity-45 font-normal">into real builders.</span>
          </h2>
        </div>

        {/* Bottom-Center Interactive Rotating 3D Wireframe Cube (Gobo Signature) */}
        <div className="md:col-span-2 flex justify-center items-center py-2">
          <div className="relative flex items-center justify-center">
            <div
              className="absolute w-16 h-16 rounded-full blur-2xl"
              style={{ backgroundColor: 'var(--cube-glow)' }}
            />
            <div className="cube-scene">
              <div className="cube-3d">
                <div className="cube-face cube-front" />
                <div className="cube-face cube-back" />
                <div className="cube-face cube-right" />
                <div className="cube-face cube-left" />
                <div className="cube-face cube-top" />
                <div className="cube-face cube-bottom" />
              </div>
            </div>
            <div
              className="absolute w-3.5 h-3.5 rounded-full shadow-lg"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </div>
        </div>

        {/* Bottom-Right Kinetic Scramble Ticker */}
        <div className="md:col-span-5 flex flex-col md:items-end justify-end">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.2em] mb-1.5"
            style={{ color: 'var(--hero-muted)' }}
          >
            ACTIVE MODULE · CLICK ANY CARD TO INSPECT
          </div>
          <div className="font-mono font-semibold text-2xl sm:text-3xl md:text-4xl tracking-[0.06em]">
            <ScrambleText text={activeCard.code} />
          </div>
        </div>
      </div>

      {/* Card Detail Inspection Drawer / Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl overflow-hidden border shadow-2xl"
              style={{
                backgroundColor: '#0B1324',
                borderColor: 'rgba(255,255,255,0.14)',
                color: '#ffffff',
              }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324] via-black/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-105 transition-transform"
                  aria-label="Close card preview"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: selectedCard.accent,
                      color: '#070C18',
                    }}
                  >
                    {selectedCard.tag} · {selectedCard.code}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-serif text-3xl sm:text-4xl mb-3">{selectedCard.title}</h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                  {selectedCard.summary}
                </p>
                <ul className="space-y-2.5 mb-6">
                  {selectedCard.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: selectedCard.accent }}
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
                  className="w-full py-3.5 rounded-xl font-mono text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-transform hover:scale-[1.01]"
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
