import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SPRINT_PHASES } from '../data/originData';

// The 13-week pilot: one bar (a segment per phase), rows closed until opened
export default function SprintAccordion() {
  const [openIndex, setOpenIndex] = useState(-1);
  const reduce = useReducedMotion();
  const totalWeeks = SPRINT_PHASES.reduce((sum, p) => sum + p.weeks, 0);

  return (
    <section data-tone="light" id="sprint" className="relative scroll-mt-20 bg-white text-ink py-16 sm:py-24 md:py-36">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">
        <div className="max-w-[720px]">
          <h2 className="t-section">A 13-week pilot to test the model.</h2>
          <p className="t-lead mt-5 text-[#6e6e73]">
            Small on purpose: one school, one cohort, a review at the end and a joint decision on
            what comes next.
          </p>
        </div>

        {/* Timeline bar: each segment opens its phase below (the rows are the keyboard route) */}
        <div className="mt-12 md:mt-16" aria-hidden="true">
          <div className="flex gap-1 h-3 rounded-full overflow-hidden">
            {SPRINT_PHASES.map((phase, idx) => (
              <span
                key={phase.title}
                onClick={() => setOpenIndex(idx)}
                className="cursor-pointer transition-colors duration-300"
                style={{
                  flexGrow: phase.weeks,
                  backgroundColor:
                    openIndex === idx ? '#e63926' : idx === SPRINT_PHASES.length - 1 ? '#0a0a0a' : '#d2d2d7',
                }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[13px] text-[#6e6e73] tabular-nums">
            <span>Week 1</span>
            <span>Week {totalWeeks}</span>
          </div>
        </div>

        <ul className="mt-8 border-t border-black/10">
          {SPRINT_PHASES.map((phase, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `pilot-phase-${idx}`;
            return (
              <li key={phase.title} className="border-b border-black/10">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[64px] py-5 flex items-center gap-4 text-left rounded-[12px]"
                >
                  <span className="flex-1 text-[19px] sm:text-[22px] font-semibold tracking-[-0.025em]">
                    {phase.title}
                  </span>
                  <span className="text-[14px] text-[#6e6e73] tabular-nums whitespace-nowrap">{phase.duration}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6e6e73] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 max-w-[680px] space-y-3">
                        <p className="text-[16px] leading-relaxed text-[#3a3a3c]">{phase.desc}</p>
                        <p className="text-[15px] text-ink">
                          <span className="font-semibold">Output: </span>
                          {phase.deliverable}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
