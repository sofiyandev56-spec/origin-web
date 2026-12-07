import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RollButton } from './Navbar';

function ScrubWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  );
}

export default function ManifestoScrub({ onOpenModal }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.78', 'end 0.55'],
  });

  const p1 =
    'ORIGIN is a student-led entrepreneurship studio for schools that would rather build real prototypes than host one-day speeches.'.split(
      ' '
    );
  const p2 =
    'Execution over appearance. Continuity over isolated events. Fewer claims, closer execution — work that holds up in real classrooms and real user tests.'.split(
      ' '
    );
  const totalWords = p1.length + p2.length;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative scroll-mt-16 py-28 md:py-40 theme-transition border-t"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
        borderColor: 'var(--border-dark)',
      }}
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Sticky Sharp Editorial Portrait Card (Aldena Signature) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <div
            className="relative aspect-[4/4.5] overflow-hidden border mb-6"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            <img
              src="/images/hero-builders.png"
              alt="ORIGIN student founders building together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif italic text-4xl text-white/95 tracking-tight">
                Origin
              </span>
            </div>
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/75">
              <span>FRAMEWORK v1.0</span>
              <span>DELHI PILOT</span>
            </div>
          </div>

          <RollButton
            onClick={() => onOpenModal('school')}
            className="px-5 py-3 border font-mono text-[10px] uppercase tracking-[0.2em] whitespace-nowrap"
            style={{
              borderColor: 'var(--border-dark)',
              color: 'var(--text-on-dark)',
            }}
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            More About Us
          </RollButton>
        </div>

        {/* Right Aldena Word-by-Word Scroll-Scrubbed Manifesto */}
        <div className="lg:col-span-8 space-y-12 md:space-y-16">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.24em]"
            style={{ color: 'var(--accent)' }}
          >
            01 — MANIFESTO
          </div>

          <p className="font-sans font-medium text-2xl sm:text-4xl md:text-[44px] leading-[1.18] tracking-[-0.03em]">
            {p1.map((word, idx) => {
              const start = idx / totalWords;
              const end = (idx + 1) / totalWords;
              return (
                <ScrubWord
                  key={`p1-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>

          <p className="font-sans font-medium text-2xl sm:text-4xl md:text-[44px] leading-[1.18] tracking-[-0.03em]">
            {p2.map((word, idx) => {
              const globalIdx = p1.length + idx;
              const start = globalIdx / totalWords;
              const end = (globalIdx + 1) / totalWords;
              return (
                <ScrubWord
                  key={`p2-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>

          {/* Clean Swiss Hairline Principles Strip */}
          <div
            className="pt-8 border-t grid grid-cols-2 sm:grid-cols-4 gap-6"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            {[
              ['01', 'Execution First', 'Measured student outputs over announcements'],
              ['02', 'Named Owners', 'Clear School, City & Department accountability'],
              ['03', 'Accessible Core', 'Never dependent on a student’s ability to pay'],
              ['04', 'Evidence-Gated', 'Expand only when pilot outcomes prove ready'],
            ].map(([num, title, desc]) => (
              <div key={num} className="space-y-1.5">
                <div className="font-mono text-[10px]" style={{ color: 'var(--accent)' }}>
                  {num}
                </div>
                <div className="text-sm font-medium">{title}</div>
                <div
                  className="text-xs leading-relaxed"
                  style={{ color: 'var(--text-muted-dark)' }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
