import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RollButton } from './Navbar';

function ScrubWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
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
    'ORIGIN is an independent, student-led entrepreneurship ecosystem built for schools that would rather ship real solutions than host one-day speeches.'.split(
      ' '
    );
  const p2 =
    'Execution over appearance. Continuity over one-time events. Every E-Cell runs weekly challenges, real user validation, and working prototypes — under teacher supervision.'.split(
      ' '
    );
  const totalWords = p1.length + p2.length;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative py-28 md:py-40 theme-transition"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
      }}
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Visual Card (Aldena Studio Signature) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <div
            className="relative aspect-[4/4.6] rounded-2xl overflow-hidden border shadow-2xl mb-6"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            <img
              src="/images/hero-builders.png"
              alt="ORIGIN student founders building together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif italic text-3xl md:text-4xl text-white/95 tracking-wide drop-shadow-lg">
                Origin
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
              <span>FRAMEWORK v1.0</span>
              <span style={{ color: 'var(--accent)' }}>STUDENTS × BUILDERS</span>
            </div>
          </div>

          <RollButton
            onClick={() => onOpenModal('school')}
            className="px-5 py-3 rounded-lg border font-mono text-[11px] uppercase tracking-[0.16em]"
            style={{
              borderColor: 'var(--border-dark)',
              color: 'var(--text-on-dark)',
              backgroundColor: 'rgba(255,255,255,0.03)',
            }}
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            More About Origin
          </RollButton>
        </div>

        {/* Right Word-by-Word Scroll-Scrubbed Manifesto */}
        <div className="lg:col-span-8 space-y-12 md:space-y-16">
          <div
            className="font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--accent)' }}
          >
            01 — OUR OPERATING PHILOSOPHY
          </div>

          <p className="font-sans font-medium text-2xl sm:text-4xl md:text-[42px] leading-[1.22] tracking-[-0.025em]">
            {p1.map((word, idx) => {
              const start = idx / totalWords;
              const end = (idx + 1) / totalWords;
              return (
                <ScrubWord key={`p1-${idx}`} word={word} progress={scrollYProgress} range={[start, end]} />
              );
            })}
          </p>

          <p className="font-sans font-medium text-2xl sm:text-4xl md:text-[42px] leading-[1.22] tracking-[-0.025em]">
            {p2.map((word, idx) => {
              const globalIdx = p1.length + idx;
              const start = globalIdx / totalWords;
              const end = (globalIdx + 1) / totalWords;
              return (
                <ScrubWord key={`p2-${idx}`} word={word} progress={scrollYProgress} range={[start, end]} />
              );
            })}
          </p>

          {/* 4 Core Principles Pill Grid */}
          <div
            className="pt-8 border-t grid grid-cols-2 sm:grid-cols-4 gap-4"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            {[
              ['01', 'Execution First', 'Real student outputs over vanity visibility'],
              ['02', 'Accountable Owners', 'Named School, City & Department leads'],
              ['03', 'Accessible Core', 'Never gated by a student’s ability to pay'],
              ['04', 'Responsible Scale', 'Expand only when pilot evidence justifies it'],
            ].map(([num, title, desc]) => (
              <div key={num} className="space-y-1.5">
                <div className="font-mono text-[10px]" style={{ color: 'var(--accent)' }}>
                  {num}
                </div>
                <div className="text-sm font-semibold">{title}</div>
                <div className="text-xs leading-relaxed" style={{ color: 'var(--text-muted-dark)' }}>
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
