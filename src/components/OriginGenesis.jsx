import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useViewportWidth } from '../hooks/useViewport';
import Sheet from './Sheet';

// Six facts that radiate from the mark on wide screens (all also in the sheet)
const CALLOUTS = [
  { label: 'Youth-led network', sub: 'Independent and student-driven', x: -330, y: -170 },
  { label: 'School to network', sub: 'ORIGIN Clubs, then inter-school', x: 330, y: -170 },
  { label: '8-stage pathway', sub: 'From problem to venture', x: -380, y: 10 },
  { label: '100% student IP', sub: 'Creators keep ownership', x: 380, y: 10 },
  { label: 'First 90-day pilot', sub: 'A 13-week rhythm, tested first', x: -300, y: 185 },
  { label: 'Established December 2026', sub: 'Evidence over claims', x: 300, y: 185 },
];

const GROWTH_PHASES = ['Validate', 'Standardise', 'Inter-school', 'Pathways', 'Responsible scale'];

const THESIS_LONG =
  'ORIGIN connects school-level clubs, structured challenges, milestone reviews, mentors, and verified external opportunities into one repeatable student journey.';

function Mark({ ringDraw, bladeScale, className }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M 80 28 A 34 34 0 1 0 32 80"
        stroke="#0a0a0a"
        strokeWidth="11.5"
        style={ringDraw ? { pathLength: ringDraw } : undefined}
      />
      <motion.path
        d="M 40 92 A 34 34 0 1 0 88 40"
        stroke="#0a0a0a"
        strokeWidth="11.5"
        style={ringDraw ? { pathLength: ringDraw } : undefined}
      />
      <motion.polygon
        points="106,14 58,64 14,106 62,56"
        fill="#e63926"
        style={bladeScale ? { scale: bladeScale, transformOrigin: '60px 60px' } : undefined}
      />
    </svg>
  );
}

function Callout({ item, index, progress, spread }) {
  const start = 0.08 + index * 0.025;
  const peak = start + 0.14;
  const x = useTransform(progress, [start, peak], [0, item.x * spread]);
  const y = useTransform(progress, [start, peak], [0, item.y]);
  const opacity = useTransform(progress, [start, peak, 0.44, 0.54], [0, 1, 1, 0]);
  return (
    <motion.div
      style={{ x, y, opacity }}
      className="hidden lg:block absolute z-20 text-center pointer-events-none"
      aria-hidden="true"
    >
      <div className="text-[17px] font-semibold tracking-[-0.02em] text-ink whitespace-nowrap">{item.label}</div>
      <div className="text-[14px] text-[#6e6e73] whitespace-nowrap">{item.sub}</div>
    </motion.div>
  );
}

function StorySheet({ open, onClose }) {
  return (
    <Sheet open={open} onClose={onClose} title="How ORIGIN works" kicker="The story">
      <p className="text-[17px] leading-relaxed text-white/85">{THESIS_LONG}</p>

      <h3 className="mt-8 mb-3 text-[15px] font-semibold text-white/60">What sets it apart</h3>
      <ul className="grid sm:grid-cols-2 gap-3">
        {CALLOUTS.map((c) => (
          <li key={c.label} className="well rounded-[18px] p-4">
            <div className="text-[16px] font-semibold text-white">{c.label}</div>
            <div className="text-[14px] text-white/65 mt-0.5">{c.sub}</div>
          </li>
        ))}
      </ul>

      <h3 className="mt-8 mb-3 text-[15px] font-semibold text-white/60">How it grows, in five phases</h3>
      <ol className="space-y-2">
        {GROWTH_PHASES.map((phase, i) => (
          <li key={phase} className="flex items-baseline gap-3 text-[16px] text-white/85">
            <span className="w-5 text-right tabular-nums text-white/45">{i + 1}</span>
            <span>{phase}</span>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}

function Thesis({ onOpen, onFocus }) {
  return (
    <div className="text-center max-w-[680px] mx-auto px-5">
      <h2 className="t-section text-ink">Not another isolated weekend event.</h2>
      <p className="t-lead mt-5 text-[#6e6e73] max-w-[520px] mx-auto">
        One continuous path, from a school club to reviews, mentors and verified opportunities.
      </p>
      <button type="button" onClick={onOpen} onFocus={onFocus} className="btn btn-black mt-8">
        How ORIGIN works
      </button>
    </div>
  );
}

export default function OriginGenesis() {
  const trackRef = useRef(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const reduce = useReducedMotion();
  // Pull the callouts inward when the widest would leave the screen
  const spread = Math.min(1, (useViewportWidth() / 2 - 140) / 420);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  const ringDraw = useTransform(scrollYProgress, [0, 0.16], [0, 1]);
  const bladeScale = useTransform(scrollYProgress, [0.06, 0.18], [0, 1]);
  const markY = useTransform(scrollYProgress, [0.44, 0.62], ['0vh', '-24vh']);
  const markScale = useTransform(scrollYProgress, [0.44, 0.62], [1, 0.55]);
  const wordOpacity = useTransform(scrollYProgress, [0.1, 0.22, 0.44, 0.54], [0, 1, 1, 0]);
  const thesisOpacity = useTransform(scrollYProgress, [0.56, 0.7], [0, 1]);
  const thesisY = useTransform(scrollYProgress, [0.56, 0.7], [28, 0]);

  // A keyboard user can reach the button before it has faded in: bring it into view
  const revealThesis = () => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    if (scrollYProgress.get() < 0.7) window.scrollTo({ top: top + travel * 0.75, behavior: 'instant' });
  };

  // Reduced motion: the finished picture, no scroll choreography
  if (reduce) {
    return (
      <section data-tone="light" id="story" className="relative scroll-mt-20 bg-white text-ink py-28 md:py-36">
        <Mark className="w-24 h-24 mx-auto mb-10" />
        <Thesis onOpen={() => setSheetOpen(true)} />
        <StorySheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
      </section>
    );
  }

  return (
    <section data-tone="light" id="story" ref={trackRef} className="relative h-[210vh] lg:h-[250vh] bg-white text-ink">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y: markY, scale: markScale }} className="relative z-30 flex flex-col items-center">
          <Mark ringDraw={ringDraw} bladeScale={bladeScale} className="w-32 h-32 sm:w-44 sm:h-44" />
          <motion.div
            style={{ opacity: wordOpacity }}
            className="mt-4 font-display font-bold text-[30px] sm:text-[38px] tracking-[0.32em] pl-[0.32em]"
            aria-hidden="true"
          >
            ORIGIN
          </motion.div>
        </motion.div>

        {CALLOUTS.map((item, i) => (
          <Callout key={item.label} item={item} index={i} progress={scrollYProgress} spread={spread} />
        ))}

        <motion.div
          style={{ opacity: thesisOpacity, y: thesisY }}
          className="absolute inset-x-0 top-[44%] sm:top-[42%] z-30"
        >
          <Thesis onOpen={() => setSheetOpen(true)} onFocus={revealThesis} />
        </motion.div>
      </div>

      <StorySheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </section>
  );
}
