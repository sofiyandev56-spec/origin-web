import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RollButton } from './Navbar';
import { OriginWordmark } from './OriginLogo';

export default function ClosingCtaFooter({ onOpenModal }) {
  const ctaRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'center center'],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], ['-34%', '0%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['34%', '0%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <>
      {/* Aldena Converging Split-Text Closing Banner */}
      <section
        ref={ctaRef}
        className="relative py-28 md:py-36 overflow-hidden theme-transition"
        style={{
          backgroundColor: 'var(--bg-dark)',
          color: 'var(--text-on-dark)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 mb-12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] opacity-55">
          <span>PILOT PLANNING · DEC 2026</span>
          <span>YOUTH ENTREPRENEURSHIP & INNOVATION NETWORK</span>
        </div>

        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-center min-h-[360px] md:min-h-[460px]">
          <motion.div
            style={{ scale: imgScale }}
            className="relative w-[260px] sm:w-[340px] md:w-[390px] aspect-[4/4.3] overflow-hidden shadow-2xl border border-white/15 bg-black"
          >
            <img
              src="/images/delhi-pilot.png"
              alt="ORIGIN School Pilot"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-10 md:gap-14 px-4">
            <motion.span
              style={{ x: leftX }}
              className="font-serif text-6xl sm:text-7xl md:text-[112px] leading-none text-white drop-shadow-[0_14px_32px_rgba(0,0,0,0.85)] whitespace-nowrap"
            >
              Real Work
            </motion.span>
            <motion.span
              style={{ x: rightX }}
              className="font-serif text-6xl sm:text-7xl md:text-[112px] leading-none text-white drop-shadow-[0_14px_32px_rgba(0,0,0,0.85)] whitespace-nowrap"
            >
              Starts Here
            </motion.span>
          </div>
        </div>

        <div className="max-w-[1380px] mx-auto px-5 md:px-10 mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">
            FIRST 90-DAY SCHOOL PILOT · 13 WEEKS
          </div>

          <RollButton
            onClick={() => onOpenModal('school')}
            className="px-6 py-3 border font-mono text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
            icon={<ArrowUpRight className="w-3.5 h-3.5 shrink-0" />}
          >
            Start an ORIGIN Club
          </RollButton>

          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">
            BEGIN SMALL · LEARN RIGOROUSLY
          </div>
        </div>
      </section>

      {/* Editorial Footer + Official Logo & Document Control Transparency Notice */}
      <footer
        className="relative pt-20 pb-24 overflow-hidden theme-transition border-t"
        style={{
          backgroundColor: 'var(--bg-light)',
          color: 'var(--text-on-light)',
          borderColor: 'var(--border-light)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5 space-y-4">
            <OriginWordmark className="h-7 text-lg" color="var(--text-on-light)" />
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted-light)' }}>
              <strong>Document Control & Status Notice:</strong> ORIGIN is presented as a working
              institutional concept and operating proposal for pilot planning. It is not a
              registered company, government programme, funding commitment, or confirmed partner
              network unless separately documented. All school activities operate strictly with
              written school approval, faculty supervision, and safeguarding compliance.
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-55 pt-1">
              DOCUMENT OWNER: ORIGIN · LEADERSHIP DESIGNATION: FOUNDER & CEO
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            {[
              ['Manifesto & Principles', '#manifesto'],
              ['Selected Pillars', '#models'],
              ['8-Stage ORIGIN Pathway', '#cycle'],
              ['For Schools & Rubric', '#schools'],
              ['Opportunity Noticeboard', '#opportunities'],
              ['First 90-Day Pilot', '#sprint'],
              ['Governance & IP', '#governance'],
              ['Join & Official FAQ', '#join'],
            ].map(([label, href]) => (
              <div key={href}>
                <a href={href} className="opacity-75 hover:opacity-100 hover:underline">
                  {label}
                </a>
              </div>
            ))}
          </div>

          <div className="md:col-span-4 space-y-2">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent)' }}
            >
              Institutional Discussions & Pilots
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('school')}
              className="text-left font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] hover:opacity-70 transition-opacity"
            >
              Start a Conversation →
            </button>
            <div className="text-xs pt-2" style={{ color: 'var(--text-muted-light)' }}>
              © {new Date().getFullYear()} ORIGIN — Youth Entrepreneurship & Innovation Network.
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge Ghosted ORIGIN Wordmark */}
        <div className="pointer-events-none select-none w-full overflow-hidden flex justify-center">
          <span
            className="font-sans font-bold uppercase text-[23vw] leading-[0.82] tracking-[0.12em] opacity-[0.075]"
            style={{ color: 'var(--text-on-light)' }}
          >
            ORIGIN
          </span>
        </div>
      </footer>
    </>
  );
}
