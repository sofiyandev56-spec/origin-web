import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, CheckCircle2 } from 'lucide-react';
import { SPRINT_PHASES } from '../data/originData';

export default function SprintAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="sprint"
      className="relative py-28 md:py-36 theme-transition"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Aldena-Inspired Giant Process Heading */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div
            className="font-mono text-[11px] uppercase tracking-[0.22em] mb-4"
            style={{ color: 'var(--accent)' }}
          >
            FLAGSHIP 90-DAY SCHOOL PILOT
          </div>
          <h2 className="font-sans font-semibold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.05]">
            A 12-week venture sprint{' '}
            <span className="font-serif italic font-normal" style={{ color: 'var(--accent)' }}>
              built on clarity.
            </span>
          </h2>
          <p
            className="mt-5 text-sm sm:text-base max-w-2xl leading-relaxed"
            style={{ color: 'var(--text-muted-dark)' }}
          >
            Delivered directly inside each school’s ORIGIN E-Cell through fortnightly sprint
            reviews, weekly challenges, and Teacher Coordinator oversight. Every stage ends with
            verifiable student work—not empty slide decks.
          </p>
        </div>

        {/* Numbered Accordion Rows (001 - 006) */}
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
                  className="w-full py-7 md:py-9 grid grid-cols-12 items-center gap-4 text-left group"
                >
                  <span
                    className="col-span-2 md:col-span-2 font-mono text-xs sm:text-sm tracking-[0.16em]"
                    style={{ color: isOpen ? 'var(--accent)' : 'var(--text-muted-dark)' }}
                  >
                    {phase.num}
                  </span>
                  <span className="col-span-7 md:col-span-7 font-sans font-medium text-xl sm:text-2xl md:text-3xl tracking-[-0.02em] group-hover:translate-x-1 transition-transform">
                    {phase.title}
                  </span>
                  <span className="col-span-3 md:col-span-3 flex items-center justify-end gap-3">
                    <span
                      className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: isOpen ? 'var(--accent)' : 'var(--text-muted-dark)' }}
                    >
                      {phase.duration}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors"
                      style={{
                        borderColor: isOpen ? 'var(--accent)' : 'var(--border-dark)',
                        backgroundColor: isOpen ? 'var(--accent)' : 'transparent',
                        color: isOpen ? 'var(--accent-ink)' : 'var(--text-on-dark)',
                      }}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 grid grid-cols-12 gap-4">
                        <div className="hidden md:block md:col-span-2" />
                        <div className="col-span-12 md:col-span-7 space-y-4">
                          <p
                            className="text-sm sm:text-base leading-relaxed"
                            style={{ color: 'var(--text-muted-dark)' }}
                          >
                            {phase.desc}
                          </p>
                          <div
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>Core Output: {phase.deliverable}</span>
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
