import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RollButton } from './Navbar';
import { OriginWordmark } from './OriginLogo';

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
    'ORIGIN is a youth entrepreneurship and innovation network helping school students turn real-world problems into tested projects — not isolated one-day talks.'.split(
      ' '
    );
  const p2 =
    'Its defining proposition is continuity: connecting school-level ORIGIN Clubs with inter-school collaboration, milestone reviews, mentors, and verified opportunity pathways.'.split(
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
        {/* Left Sticky Sharp Editorial Portrait Card with Official ORIGIN Logo */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <div
            className="relative aspect-[4/4.5] overflow-hidden border mb-6"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            <img
              src="/images/hero-builders.png"
              alt="ORIGIN student founders building together"
              className="w-full h-full object-cover grayscale contrast-[1.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <OriginWordmark className="h-9 text-xl drop-shadow-lg" color="#ffffff" />
            </div>
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/75">
              <span>INSTITUTIONAL PACKAGE</span>
              <span>DEC 2026</span>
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
            Explore Pilot Proposal
          </RollButton>
        </div>

        {/* Right Word-by-Word Scroll-Scrubbed Manifesto + Official 6 Operating Principles */}
        <div className="lg:col-span-8 space-y-12 md:space-y-16">
          <div
            className="font-mono text-[10px] uppercase tracking-[0.24em]"
            style={{ color: 'var(--accent)' }}
          >
            01 — EXECUTIVE OVERVIEW & POSITIONING
          </div>

          <p className="font-sans font-medium text-2xl sm:text-4xl md:text-[42px] leading-[1.2] tracking-[-0.03em]">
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

          <p className="font-sans font-medium text-2xl sm:text-4xl md:text-[42px] leading-[1.2] tracking-[-0.03em]">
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

          {/* Official 6 Operating Principles (Section 2, Pages 3–4) */}
          <div
            className="pt-8 border-t grid grid-cols-2 sm:grid-cols-3 gap-6"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            {[
              ['01', 'Learning by Doing', 'Students create and test work rather than only attend sessions.'],
              ['02', 'Problem-First Thinking', 'Every project begins with an identifiable real-world user need.'],
              ['03', 'Open Access + Safeguards', 'Transparent, age-appropriate, inclusive campus participation.'],
              ['04', 'Evidence Over Claims', 'Progress recorded via project artefacts, feedback & milestones.'],
              ['05', 'Continuity', 'Every activity connects to a next step, never just a certificate.'],
              ['06', 'Institutional Respect', 'Schools retain full authority over permissions, schedules & safety.'],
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
