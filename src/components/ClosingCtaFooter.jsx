import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RollButton } from './Navbar';

export default function ClosingCtaFooter({ onOpenModal }) {
  const ctaRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'center center'],
  });

  // Aldena-Inspired Split-Text Converging Animation!
  const leftX = useTransform(scrollYProgress, [0, 1], ['-28%', '0%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['28%', '0%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

  return (
    <>
      {/* Converging Split-Text Closing CTA Section */}
      <section
        ref={ctaRef}
        className="relative py-28 md:py-40 overflow-hidden theme-transition"
        style={{
          backgroundColor: 'var(--bg-dark)',
          color: 'var(--text-on-dark)',
        }}
      >
        {/* Top Metadata Strip */}
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 mb-14 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] opacity-60">
          <span>DELHI PILOT · 2026</span>
          <span>STUDENTS × BUILDERS</span>
        </div>

        {/* Converging Split-Text + Centered Visual */}
        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-center min-h-[380px] md:min-h-[480px]">
          <motion.div
            style={{ scale: imgScale }}
            className="relative w-[260px] sm:w-[340px] md:w-[400px] aspect-[4/4.4] rounded-2xl overflow-hidden shadow-2xl border border-white/15"
          >
            <img
              src="/images/delhi-pilot.png"
              alt="ORIGIN Delhi School Innovation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          </motion.div>

          {/* Left & Right Giant Serif Words Converging Across Center */}
          <div className="pointer-events-none absolute inset-0 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10 md:gap-14 px-4">
            <motion.span
              style={{ x: leftX }}
              className="font-serif text-6xl sm:text-7xl md:text-[108px] leading-none text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.85)]"
            >
              Real Ideas
            </motion.span>
            <motion.span
              style={{ x: rightX, color: 'var(--accent)' }}
              className="font-serif italic text-6xl sm:text-7xl md:text-[108px] leading-none drop-shadow-[0_12px_30px_rgba(0,0,0,0.85)]"
            >
              Start Here
            </motion.span>
          </div>
        </div>

        {/* Bottom CTA Row */}
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] opacity-60">
            PROPOSED 5–10 SCHOOL E-CELLS · YEAR 1
          </div>

          <RollButton
            onClick={() => onOpenModal('school')}
            className="px-7 py-3.5 rounded-full font-mono text-xs font-semibold uppercase tracking-[0.16em]"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
            icon={<ArrowUpRight className="w-4 h-4" />}
          >
            Start an Origin E-Cell
          </RollButton>

          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] opacity-60">
            BASED IN DELHI, INDIA
          </div>
        </div>
      </section>

      {/* Editorial Footer + Giant Ghosted ORIGIN Wordmark (Aldena Signature) */}
      <footer
        className="relative pt-20 pb-24 overflow-hidden theme-transition border-t"
        style={{
          backgroundColor: 'var(--bg-light)',
          color: 'var(--text-on-light)',
          borderColor: 'var(--border-light)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Left: Transparency & Updates */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-display font-extrabold text-2xl tracking-[-0.04em]">ORIGIN</div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted-light)' }}>
              Building the next generation of school-level problem-solvers and builders through
              teacher-supervised Innovation & Entrepreneurship Cells.
            </p>
            <div
              className="p-4 rounded-xl border text-xs leading-relaxed"
              style={{
                borderColor: 'var(--border-light)',
                backgroundColor: 'rgba(11,19,36,0.03)',
                color: 'var(--text-muted-light)',
              }}
            >
              <strong style={{ color: 'var(--text-on-light)' }}>Transparency Notice:</strong> ORIGIN
              currently operates as an independent, unregistered, student-led initiative preparing
              its initial Delhi pilot. Partnerships and school cohorts are represented only upon
              formal written approval.
            </div>
          </div>

          {/* Center Links */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.18em] mb-3"
              style={{ color: 'var(--accent)' }}
            >
              Navigation
            </div>
            {[
              ['Manifesto', '#manifesto'],
              ['Builder Cycle', '#cycle'],
              ['E-Cell Model', '#showcase'],
              ['12-Week Sprint', '#sprint'],
              ['Governance & IP', '#governance'],
              ['Get Involved', '#join'],
            ].map(([label, href]) => (
              <div key={href}>
                <a href={href} className="hover:underline opacity-80 hover:opacity-100">
                  {label}
                </a>
              </div>
            ))}
          </div>

          {/* Right Contact */}
          <div className="md:col-span-4 space-y-3">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.18em]"
              style={{ color: 'var(--accent)' }}
            >
              Institutional Enquiries
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('school')}
              className="text-left font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.02em] hover:opacity-75 transition-opacity"
            >
              hello@originbuilders.in
            </button>
            <div className="text-xs space-y-1 pt-2" style={{ color: 'var(--text-muted-light)' }}>
              <div>Leadership: Gurkeerat (Co-Founder & CEO) · Somesh (Co-Founder & CFO)</div>
              <div>© {new Date().getFullYear()} ORIGIN — Students × Builders</div>
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge Ghosted Wordmark (Aldena Footer Signature) */}
        <div className="pointer-events-none select-none w-full overflow-hidden flex justify-center">
          <span
            className="font-serif text-[25vw] leading-[0.82] tracking-[-0.04em] opacity-[0.09]"
            style={{ color: 'var(--text-on-light)' }}
          >
            Origin
          </span>
        </div>
      </footer>
    </>
  );
}
