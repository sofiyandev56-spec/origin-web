import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPRINT_PHASES } from '../data/originData';

export default function SprintAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="sprint"
      className="relative scroll-mt-16 py-28 md:py-36 theme-transition"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Aldena Studio Giant Process Title */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.24em] mb-4"
            style={{ color: 'var(--accent)' }}
          >
            SECTION 10 · PILOT DESIGN: FIRST 90 DAYS (WEEKS 1–13)
          </div>
          <h2 className="font-sans font-semibold text-4xl sm:text-5xl md:text-[64px] tracking-[-0.035em] leading-[1.02]">
            A 90-day pilot{' '}
            <span className="font-serif italic font-normal" style={{ color: 'var(--accent)' }}>
              built for validation.
            </span>
          </h2>
        </div>

        {/* Ultra-Clean Aldena Numbered Process Rows (001 - 006) */}
        <div className="border-t" style={{ borderColor: 'var(--border-dark)' }}>
          {SPRINT_PHASES.map((phase, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={phase.num}
                className="border-b transition-colors"
                style={{ borderColor: 'var(--border-dark)' }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full py-7 md:py-9 grid grid-cols-12 items-baseline gap-4 text-left group"
                >
                  <span
                    className="col-span-2 font-mono text-xs tracking-[0.18em]"
                    style={{ color: isOpen ? 'var(--accent)' : 'var(--text-muted-dark)' }}
                  >
                    {phase.num}
                  </span>
                  <span className="col-span-7 font-sans font-medium text-xl sm:text-2xl md:text-3xl tracking-[-0.025em] group-hover:translate-x-1 transition-transform">
                    {phase.title}
                  </span>
                  <span
                    className="col-span-3 text-right font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] whitespace-nowrap"
                    style={{ color: isOpen ? 'var(--accent)' : 'var(--text-muted-dark)' }}
                  >
                    {phase.duration}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 grid grid-cols-12 gap-4">
                        <div className="hidden md:block md:col-span-2" />
                        <div className="col-span-12 md:col-span-7 space-y-3">
                          <p
                            className="text-sm sm:text-base leading-relaxed"
                            style={{ color: 'var(--text-muted-dark)' }}
                          >
                            {phase.desc}
                          </p>
                          <div
                            className="font-mono text-[11px] uppercase tracking-[0.14em]"
                            style={{ color: 'var(--accent)' }}
                          >
                            Output → {phase.deliverable}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
