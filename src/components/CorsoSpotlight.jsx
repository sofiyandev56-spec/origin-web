import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BUILDER_CYCLE } from '../data/originData';

export default function CorsoSpotlight({ onOpenModal }) {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const idx = Math.min(
        BUILDER_CYCLE.length - 1,
        Math.max(0, Math.floor(v * BUILDER_CYCLE.length))
      );
      setActiveIdx(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const current = BUILDER_CYCLE[activeIdx];

  return (
    <section id="cycle" ref={containerRef} className="relative h-[340vh] bg-black text-white">
      {/* Sticky Full-Viewport Corso Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Cross-fading Full-Bleed Background Visual */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(120deg, ${current.tint} 0%, rgba(5,8,16,0.78) 60%, rgba(5,8,16,0.92) 100%)`,
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Top Editorial HUD */}
        <div className="absolute top-24 left-5 right-5 md:left-10 md:right-10 z-20 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/75">
          <span>THE ITERATIVE BUILDER CYCLE</span>
          <span>
            STAGE {current.num} / 0{BUILDER_CYCLE.length} · SCROLL OR CLICK
          </span>
        </div>

        {/* Main Content Grid: Left Detail Editorial + Center/Right Corso Vertical Scroll Wheel */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Stage Inspector */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 sm:p-8 rounded-2xl border backdrop-blur-xl bg-black/45"
                style={{ borderColor: 'rgba(255,255,255,0.14)' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    STAGE {current.num} — {current.title}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/10 text-white/85">
                    {current.artifact}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl leading-snug mb-3 text-white">
                  {current.subtitle}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 mb-5">{current.detail}</p>
                <button
                  type="button"
                  onClick={() => onOpenModal('student')}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>Build through this cycle</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right/Center Corso Giant Vertical Typography Wheel */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start lg:items-center justify-center">
            <div className="relative h-[300px] sm:h-[380px] md:h-[460px] w-full flex items-center justify-center overflow-hidden">
              <div className="relative w-full flex flex-col items-center">
                {BUILDER_CYCLE.map((stage, idx) => {
                  const diff = idx - activeIdx;
                  const isActive = diff === 0;
                  const yOffset = diff * 68;
                  const opacity = isActive ? 1 : Math.max(0.08, 0.44 - Math.abs(diff) * 0.14);
                  const scale = isActive ? 1.06 : Math.max(0.84, 0.96 - Math.abs(diff) * 0.04);

                  return (
                    <motion.button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      animate={{
                        y: yOffset,
                        opacity,
                        scale,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 230,
                        damping: 28,
                      }}
                      className="absolute flex items-baseline gap-4 text-left cursor-pointer focus:outline-none group"
                    >
                      <span
                        className="font-mono text-xs sm:text-sm tracking-[0.2em]"
                        style={{ color: isActive ? 'var(--accent)' : 'rgba(255,255,255,0.45)' }}
                      >
                        {stage.num}
                      </span>
                      <span
                        className={`font-serif text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-none transition-colors ${
                          isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                        }`}
                      >
                        {stage.title}
                      </span>
                      {isActive && (
                        <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.16em] uppercase text-white/70 ml-2">
                          ← active
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Progress Rail */}
        <div className="absolute bottom-16 left-5 right-5 md:left-10 md:right-10 z-20 flex items-center gap-2">
          {BUILDER_CYCLE.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="flex-1 h-1 rounded-full overflow-hidden bg-white/15 cursor-pointer"
              aria-label={`Jump to ${stage.title}`}
            >
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: idx <= activeIdx ? '100%' : '0%',
                  backgroundColor: idx === activeIdx ? 'var(--accent)' : 'rgba(255,255,255,0.65)',
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
