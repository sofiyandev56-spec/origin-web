import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowLeft, ArrowRight, Volume2, VolumeX, X } from 'lucide-react';
import { BUILDER_CYCLE } from '../data/originData';

// Subtle Web Audio API studio chime (zero external audio files needed — Corso signature!)
function playSubtleChime(stepIndex) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freqs = [261.6, 293.7, 329.6, 349.2, 392.0, 440.0, 493.9, 523.3];
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqs[stepIndex % freqs.length], ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore audio context restrictions
  }
}

export default function CorsoSpotlight({ onOpenModal }) {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [monographStage, setMonographStage] = useState(null);
  const prevIdxRef = useRef(0);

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
      if (idx !== prevIdxRef.current) {
        prevIdxRef.current = idx;
        setActiveIdx(idx);
        if (soundOn) playSubtleChime(idx);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, soundOn]);

  const handleSelectStage = useCallback(
    (idx, openSheet = false) => {
      setActiveIdx(idx);
      prevIdxRef.current = idx;
      if (soundOn) playSubtleChime(idx);
      if (openSheet) setMonographStage(BUILDER_CYCLE[idx]);
    },
    [soundOn]
  );

  const current = BUILDER_CYCLE[activeIdx];

  return (
    <section id="cycle" ref={containerRef} className="relative scroll-mt-16 h-[340vh] bg-black text-white">
      {/* Sticky Full-Viewport Corso Gallery Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Cross-Fading Full-Bleed Film Photography */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover grayscale-[70%] contrast-[1.08]"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(125deg, ${current.tint} 0%, rgba(6,6,6,0.66) 55%, rgba(6,6,6,0.88) 100%)`,
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Corso Minimal 3-Column Top Micro Header */}
        <div className="absolute top-20 left-5 right-5 md:left-10 md:right-10 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
          <span>The 8-Stage ORIGIN Pathway</span>
          <span className="hidden sm:inline">Stage {current.num} / 08 — {current.artifact}</span>
          <span>Click any stage to read</span>
        </div>

        {/* Center Editorial Grid */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Minimalist Caption Block */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 sm:p-8 border backdrop-blur-md bg-black/45"
                style={{ borderColor: 'rgba(255,255,255,0.16)' }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] mb-4">
                  <span style={{ color: 'var(--accent)' }}>
                    STAGE {current.num} · {current.cadence}
                  </span>
                  <span className="text-white/60">{current.artifact}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl leading-[1.08] mb-3 text-white">
                  {current.subtitle}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 mb-6">{current.detail}</p>
                <button
                  type="button"
                  onClick={() => setMonographStage(current)}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 border border-white/30 hover:bg-white hover:text-black transition-colors whitespace-nowrap"
                >
                  Open Stage Monograph →
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right/Center Corso Giant Vertical Typography Wheel */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex items-center justify-center">
            <div className="relative h-[300px] sm:h-[390px] md:h-[470px] w-full flex items-center justify-center overflow-hidden">
              <div className="relative w-full flex flex-col items-center">
                {BUILDER_CYCLE.map((stage, idx) => {
                  const diff = idx - activeIdx;
                  const isActive = diff === 0;
                  const yOffset = diff * 68;
                  const opacity = isActive ? 1 : Math.max(0.09, 0.45 - Math.abs(diff) * 0.13);
                  const scale = isActive ? 1.05 : Math.max(0.84, 0.96 - Math.abs(diff) * 0.04);

                  return (
                    <motion.button
                      key={stage.id}
                      type="button"
                      data-cursor={isActive ? 'explore' : 'pointer'}
                      onClick={() => handleSelectStage(idx, isActive)}
                      animate={{ y: yOffset, opacity, scale }}
                      transition={{ type: 'spring', stiffness: 225, damping: 28 }}
                      className="absolute flex items-baseline gap-4 cursor-pointer focus:outline-none group whitespace-nowrap"
                    >
                      <span
                        className="font-mono text-xs tracking-[0.2em]"
                        style={{ color: isActive ? 'var(--accent)' : 'rgba(255,255,255,0.4)' }}
                      >
                        {stage.num}
                      </span>
                      <span
                        className={`font-serif text-5xl sm:text-6xl md:text-[78px] tracking-[-0.025em] leading-none transition-colors ${
                          isActive ? 'text-white' : 'text-white/65 group-hover:text-white'
                        }`}
                      >
                        {stage.title}
                      </span>
                      {isActive && (
                        <span className="hidden md:inline-block font-mono text-[10px] tracking-[0.16em] uppercase text-white/75 ml-2">
                          Click to read
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Left Corso Ambient Sound Toggle + Thin Progress Rail */}
        <div className="absolute bottom-20 left-5 right-5 md:left-10 md:right-10 z-20 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              if (next) playSubtleChime(activeIdx);
            }}
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 hover:text-white transition-colors shrink-0 whitespace-nowrap"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundOn ? 'Sound On' : 'Enable Sound'}</span>
          </button>

          <div className="flex-1 max-w-md flex items-center gap-1.5">
            {BUILDER_CYCLE.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleSelectStage(idx, false)}
                className="flex-1 h-[2px] bg-white/20 overflow-hidden cursor-pointer"
                aria-label={`Jump to ${stage.title}`}
              >
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: idx <= activeIdx ? '100%' : '0%',
                    backgroundColor: idx === activeIdx ? 'var(--accent)' : 'rgba(255,255,255,0.75)',
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CORSO FULL-SCREEN WHITE EDITORIAL MONOGRAPH OVERLAY (from Video 1, 00:06-00:09!) */}
      <AnimatePresence>
        {monographStage && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#FAF8F5] text-[#141312] overflow-y-auto"
          >
            {/* Top Sticky Close Bar */}
            <div className="sticky top-0 z-20 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-black/10 px-6 md:px-12 h-16 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <span>
                All Stages / <strong>{monographStage.title}</strong>
              </span>
              <button
                type="button"
                onClick={() => setMonographStage(null)}
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/20 hover:bg-black hover:text-white transition-colors"
              >
                <span>Close Monograph</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Corso Asymmetric Print Essay Layout */}
            <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-14 md:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
                <div className="lg:col-span-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/45 mb-3">
                    ORIGIN BUILDER CYCLE · STAGE {monographStage.num}
                  </div>
                  <h2 className="font-serif text-6xl md:text-7xl leading-[0.95] tracking-[-0.03em]">
                    {monographStage.title}
                  </h2>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  {monographStage.essay.map((para, i) => (
                    <p key={i} className="text-base sm:text-lg leading-relaxed text-black/80">
                      {para}
                    </p>
                  ))}

                  {/* Corso Metadata Spec Table */}
                  <div className="pt-8 mt-8 border-t border-black/15 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-black/45 mb-1">
                        Core Artifact
                      </div>
                      <div className="font-medium text-black">{monographStage.artifact}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-black/45 mb-1">
                        Timeline
                      </div>
                      <div className="font-medium text-black">{monographStage.cadence}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-black/45 mb-1">
                        Supervision
                      </div>
                      <div className="font-medium text-black">{monographStage.supervision}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-Bleed Architectural Image + 2-Column Diptych (Exact Corso 00:08 layout) */}
              <div className="space-y-4">
                <div className="w-full aspect-[16/8.5] overflow-hidden bg-black">
                  <img
                    src={monographStage.image}
                    alt={monographStage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={monographStage.secondaryImage}
                      alt={`${monographStage.title} detail`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 sm:p-10 bg-[#141312] text-[#F3EFEA] flex flex-col justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                      E-CELL DELIVERABLE STANDARD
                    </div>
                    <div className="my-6">
                      <div className="font-serif text-3xl sm:text-4xl leading-snug mb-3">
                        {monographStage.subtitle}
                      </div>
                      <p className="text-sm text-white/70 leading-relaxed">
                        Every ORIGIN squad logs verifiable evidence at this stage before advancing
                        into the next sprint checkpoint.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMonographStage(null);
                        onOpenModal('school');
                      }}
                      className="self-start px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em]"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      Run This Sprint at Your School →
                    </button>
                  </div>
                </div>
              </div>

              {/* Next / Previous Stage Navigation */}
              <div className="mt-14 pt-8 border-t border-black/15 flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      (BUILDER_CYCLE.findIndex((s) => s.id === monographStage.id) -
                        1 +
                        BUILDER_CYCLE.length) %
                      BUILDER_CYCLE.length;
                    setMonographStage(BUILDER_CYCLE[prev]);
                  }}
                  className="inline-flex items-center gap-2 hover:opacity-60"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Stage</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next =
                      (BUILDER_CYCLE.findIndex((s) => s.id === monographStage.id) + 1) %
                      BUILDER_CYCLE.length;
                    setMonographStage(BUILDER_CYCLE[next]);
                  }}
                  className="inline-flex items-center gap-2 hover:opacity-60"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
