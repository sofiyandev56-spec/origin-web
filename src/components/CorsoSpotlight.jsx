import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Link2 } from 'lucide-react';
import { BUILDER_CYCLE } from '../data/originData';
import { useMediaQuery } from '../hooks/useViewport';
import Sheet, { SheetFacts } from './Sheet';

const TOTAL = BUILDER_CYCLE.length;
const FADE_MASK = 'linear-gradient(180deg, transparent, #000 22%, #000 78%, transparent)';

// Shareable links: /#stage-problem … /#stage-venture
const STAGE_HASH = '#stage-';
const stageFromHash = () =>
  window.location.hash.startsWith(STAGE_HASH)
    ? BUILDER_CYCLE.findIndex((s) => s.id === window.location.hash.slice(STAGE_HASH.length))
    : -1;
// Replace, not push: choosing stages should not fill up the Back button
const writeStageHash = (idx) =>
  window.history.replaceState(window.history.state, '', STAGE_HASH + BUILDER_CYCLE[idx].id);

export default function CorsoSpotlight({ onOpenModal }) {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [sheetIdx, setSheetIdx] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copy, setCopy] = useState(null); // { idx, ok } after "Copy link"
  const prevIdxRef = useRef(0);
  const reduce = useReducedMotion();
  const sm = useMediaQuery('(min-width: 640px)');
  const md = useMediaQuery('(min-width: 768px)');
  // Row pitch follows the type size (38 / 64 / 84px) so names never overlap
  const rowPitch = md ? 96 : sm ? 74 : 46;

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const idx = Math.min(TOTAL - 1, Math.max(0, Math.floor(v * TOTAL)));
      if (idx !== prevIdxRef.current) {
        prevIdxRef.current = idx;
        setActiveIdx(idx);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const select = useCallback((idx) => {
    setActiveIdx(idx);
    prevIdxRef.current = idx;
    writeStageHash(idx);
  }, []);

  const showInSheet = useCallback((idx) => {
    setSheetIdx(idx);
    setCopy(null);
    writeStageHash(idx);
  }, []);

  const openStage = useCallback(
    (idx) => {
      showInSheet(idx);
      setSheetOpen(true);
    },
    [showInSheet]
  );

  // A stage link scrolls to that point of the pathway, then opens the stage
  useEffect(() => {
    let frame = 0;
    const jump = () => {
      const idx = stageFromHash();
      const section = containerRef.current;
      if (idx < 0 || !section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const travel = section.offsetHeight - window.innerHeight;
      // The middle of the stage's share of the scroll, so the wheel shows it
      window.scrollTo({ top: top + ((idx + 0.5) / TOTAL) * travel, behavior: 'instant' });
    };
    const follow = () => {
      const idx = stageFromHash();
      if (idx < 0) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        jump();
        select(idx);
        frame = requestAnimationFrame(() => {
          // Focus the stage first, so closing the pop-up returns there
          containerRef.current
            ?.querySelector(`[data-stage="${BUILDER_CYCLE[idx].id}"]`)
            ?.focus({ preventScroll: true });
          openStage(idx);
        });
      });
    };
    follow();
    // Late images or the browser restoring an old position can move the page
    if (document.readyState !== 'complete') window.addEventListener('load', jump, { once: true });
    window.addEventListener('hashchange', follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', jump);
      window.removeEventListener('hashchange', follow);
    };
  }, [select, openStage]);

  const current = BUILDER_CYCLE[activeIdx];
  const stage = BUILDER_CYCLE[sheetIdx];
  const stageLink = `${window.location.origin}${window.location.pathname}${STAGE_HASH}${stage.id}`;
  const copied = copy?.idx === sheetIdx ? copy : null;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(stageLink);
      setCopy({ idx: sheetIdx, ok: true });
    } catch {
      setCopy({ idx: sheetIdx, ok: false }); // blocked: show the link to copy by hand
    }
  };

  return (
    <section id="cycle" ref={containerRef} className="relative scroll-mt-20 h-[280vh] lg:h-[300vh] bg-black text-white">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center">
        {/* Photograph for the current stage, cross-fading */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0"
            aria-hidden="true"
          >
            <img src={current.image} alt="" className="w-full h-full object-cover grayscale brightness-[0.4]" />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(100deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.75) 100%)' }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 max-w-[1240px] w-full mx-auto px-5 md:px-10 pt-14 pb-16 sm:pt-16 sm:pb-20 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center">
          {/* Section title and the current stage, one sentence */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <h2 className="text-[14px] sm:text-[15px] font-semibold text-white/60 mb-2 sm:mb-3">The 8-stage pathway</h2>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              >
                <p className="text-[13px] sm:text-[14px] text-white/55 mb-1.5 sm:mb-2 tabular-nums">
                  Stage {activeIdx + 1} of {TOTAL}
                </p>
                <p className="t-title text-white">{current.subtitle}</p>
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => openStage(activeIdx)} className="btn btn-white mt-5 sm:mt-7">
              Read the {current.title} stage
            </button>
          </div>

          {/* The wheel: stage names roll past the centre as you scroll */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <ol
              aria-label="Pathway stages"
              className="relative h-[180px] sm:h-[320px] md:h-[440px] flex items-center justify-center overflow-hidden"
              style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
            >
              {BUILDER_CYCLE.map((s, idx) => {
                const diff = idx - activeIdx;
                const isActive = diff === 0;
                return (
                  <motion.li
                    key={s.id}
                    className="absolute"
                    animate={{
                      y: diff * rowPitch,
                      opacity: isActive ? 1 : Math.max(0.12, 0.42 - Math.abs(diff) * 0.12),
                      scale: isActive ? 1 : 0.9,
                    }}
                    transition={{ type: 'spring', stiffness: 225, damping: 28 }}
                  >
                    <button
                      type="button"
                      data-stage={s.id}
                      onClick={() => (isActive ? openStage(idx) : select(idx))}
                      tabIndex={isActive ? 0 : -1}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={isActive ? `${s.title}: read about this stage` : `Show stage ${idx + 1}, ${s.title}`}
                      className="px-3 rounded-[14px] font-display font-extrabold text-[38px] sm:text-[64px] md:text-[84px] leading-none tracking-[-0.045em] whitespace-nowrap text-white"
                    >
                      {s.title}
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Progress rail: eight jump buttons with 44px targets */}
        <div className="absolute bottom-3 sm:bottom-6 md:bottom-10 inset-x-5 md:inset-x-10 z-20 flex justify-center">
          <div className="flex w-full max-w-md">
            {BUILDER_CYCLE.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => select(idx)}
                aria-label={`Show stage ${idx + 1}, ${s.title}`}
                className="flex-1 h-11 flex items-center px-0.5 rounded-full"
              >
                <span
                  className="block w-full h-[3px] rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor:
                      idx === activeIdx ? '#e63926' : idx < activeIdx ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.22)',
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        size="lg"
        kicker={`Stage ${sheetIdx + 1} of ${TOTAL}`}
        title={stage.title}
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                requestAnimationFrame(() => onOpenModal('school'));
              }}
              className="btn btn-accent"
            >
              Run this at your school
            </button>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => showInSheet((sheetIdx - 1 + TOTAL) % TOTAL)}
                className="btn btn-icon well text-white hover:bg-white/15"
                aria-label="Previous stage"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => showInSheet((sheetIdx + 1) % TOTAL)}
                className="btn btn-icon well text-white hover:bg-white/15"
                aria-label="Next stage"
              >
                <ChevronRight />
              </button>
            </div>
          </>
        }
      >
        <p className="text-[20px] font-semibold leading-snug tracking-[-0.02em] text-white">{stage.subtitle}</p>
        <p className="mt-4 text-[17px] leading-relaxed text-white/80">{stage.detail}</p>
        <button type="button" onClick={copyLink} className="btn btn-ghost-dark mt-4">
          {copied?.ok ? <Check /> : <Link2 />}
          {copied?.ok ? 'Link copied' : 'Copy link to this stage'}
        </button>
        <p role="status" className={copied && !copied.ok ? 'mt-2 text-[14px] text-white/70' : 'sr-only'}>
          {copied?.ok && 'Link copied'}
          {copied && !copied.ok && (
            <>
              Copying was blocked. Copy this link: <span className="break-all select-all text-white">{stageLink}</span>
            </>
          )}
        </p>
        <img src={stage.image} alt="" className="mt-6 w-full aspect-[16/8] object-cover rounded-[20px]" />
        <div className="mt-6 space-y-4">
          {stage.essay.map((para) => (
            <p key={para.slice(0, 24)} className="text-[16px] leading-relaxed text-white/80">
              {para}
            </p>
          ))}
        </div>
        <div className="mt-7">
          <SheetFacts
            facts={[
              ['What the team produces', stage.artifact],
              ['When', stage.cadence],
              ['Supervision', stage.supervision],
            ]}
          />
        </div>
        <p className="mt-5 text-[14px] text-white/55">
          Every ORIGIN squad logs evidence at this stage before moving to the next.
        </p>
      </Sheet>
    </section>
  );
}
