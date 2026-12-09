import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight, Mail, ShieldCheck, FileDown } from 'lucide-react';
import { RollButton } from './Navbar';
import { OriginWordmark } from './OriginLogo';
import { SITE_CONFIG } from '../config/siteConfig';

// =========================================================================
// BLOCKBUSTER FOOTER FINALE:
// As you scroll to the bottom of the page:
// 1. A crisp red dot resting on top of the "I" launches upward in a clean
//    parabolic arc over the "R" straight onto the top-right edge of "O"
// 2. Impact ripple bursts at the strike point
// 3. The dot ignites into ORIGIN's diagonal blade, slicing cleanly through
//    the giant "O" from top-right to bottom-left while the two arcs recoil apart
// 4. "R I G I N" illuminates sequentially into stark pitch-black lock-up!
// =========================================================================
function BlockbusterOriginFooterMark() {
  const stageRef = useRef(null);
  const [replayKey, setReplayKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 0.95', 'end end'],
  });

  // Smooth spring-damped progress so the arc flight + slash feels weighty & cinematic
  const p = useSpring(scrollYProgress, { stiffness: 125, damping: 24, mass: 0.65 });

  // Normalized flight parameter t in [0, 1] as dot arcs from above the "I" (546, 16) -> over "R" -> into "O" (186, 44)
  const flightT = useTransform(p, [0.06, 0.48], [0, 1]);

  // Exact Quadratic Bezier trajectory: P0=(546,16), P1=(366,-155), P2=(186,44)
  const dotX = useTransform(flightT, (t) => {
    const u = 1 - t;
    return u * u * 546 + 2 * u * t * 366 + t * t * 186;
  });
  const dotY = useTransform(flightT, (t) => {
    const u = 1 - t;
    return u * u * 16 + 2 * u * t * -155 + t * t * 44;
  });

  const dotScale = useTransform(p, [0.0, 0.08, 0.28, 0.47, 0.56], [1, 1.15, 1.3, 1.5, 0]);
  const dotOpacity = useTransform(p, [0.0, 0.05, 0.48, 0.56], [0.95, 1, 1, 0]);
  const arcTrailOpacity = useTransform(p, [0.06, 0.16, 0.52, 0.68], [0, 0.6, 0.55, 0]);

  // Subtle highlight on the first "I" right as the dot sits on it & launches off
  const i1LaunchOpacity = useTransform(p, [0.0, 0.12, 0.7, 0.84], [0.35, 0.55, 0.25, 1]);

  // BEAT 2 (0.46 -> 0.64): Impact shockwave ring at (186, 44)
  const rippleScale = useTransform(p, [0.46, 0.64], [0.2, 2.9]);
  const rippleOpacity = useTransform(p, [0.46, 0.51, 0.66], [0, 0.92, 0]);

  // BEAT 3 (0.48 -> 0.80): Diagonal razor blade slices from top-right to bottom-left
  const slashProgress = useTransform(p, [0.48, 0.8], [0, 1]);
  const bladeClip = useTransform(
    slashProgress,
    (v) => `inset(0% 0% ${Math.max(0, (1 - v) * 100).toFixed(1)}% ${Math.max(0, (1 - v) * 100).toFixed(1)}%)`
  );

  // Two severed halves of the giant O recoil cleanly apart on slice
  const topHalfShift = useTransform(p, [0.55, 0.82], [0, -5]);
  const bottomHalfShift = useTransform(p, [0.55, 0.82], [0, 5]);

  const oInkOpacity = useTransform(p, [0.0, 0.46, 0.62], [0.16, 0.45, 1]);
  const redBladeOpacity = useTransform(p, [0.48, 0.74, 0.94], [0, 1, 0.92]);

  // BEAT 4 (0.64 -> 0.98): Staggered illumination of R - I - G - I - N
  const rOpacity = useTransform(p, [0.64, 0.78], [0.12, 1]);
  const gOpacity = useTransform(p, [0.75, 0.89], [0.12, 1]);
  const i2Opacity = useTransform(p, [0.8, 0.94], [0.12, 1]);
  const nOpacity = useTransform(p, [0.84, 0.98], [0.12, 1]);

  const rY = useTransform(p, [0.64, 0.78], [12, 0]);
  const i1Y = useTransform(p, [0.7, 0.84], [12, 0]);
  const gY = useTransform(p, [0.75, 0.89], [12, 0]);
  const i2Y = useTransform(p, [0.8, 0.94], [12, 0]);
  const nY = useTransform(p, [0.84, 0.98], [12, 0]);

  const letters = [
    { ch: 'R', x: 315, opacity: rOpacity, y: rY },
    { ch: 'I', x: 515, opacity: i1LaunchOpacity, y: i1Y },
    { ch: 'G', x: 645, opacity: gOpacity, y: gY },
    { ch: 'I', x: 865, opacity: i2Opacity, y: i2Y },
    { ch: 'N', x: 995, opacity: nOpacity, y: nY },
  ];

  return (
    <div
      ref={stageRef}
      key={replayKey}
      className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 pb-10 select-none"
    >
      {/* Subtle Architectural Cue Above Giant Finale */}
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-black/40 mb-2">
        <span>ORIGIN · FINAL MARK</span>
        <button
          type="button"
          onClick={() => {
            window.scrollTo({
              top: document.body.scrollHeight - window.innerHeight * 1.45,
              behavior: 'smooth',
            });
            setTimeout(() => {
              window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            }, 420);
            setReplayKey((k) => k + 1);
          }}
          className="hover:text-black transition-colors cursor-pointer"
        >
          ↻ REPLAY CUT
        </button>
      </div>

      {/* Blockbuster Responsive Full-Width SVG Wordmark */}
      <div className="relative w-full overflow-visible">
        <svg
          viewBox="0 -115 1190 365"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="ORIGIN Official Animated Logo Finale"
        >
          <defs>
            {/* Dynamic white diagonal cut mask growing right behind the slicing blade */}
            <mask id="origin-o-cut-mask">
              <rect x="-40" y="-40" width="320" height="320" fill="white" />
              <motion.line
                x1="205"
                y1="25"
                x2="25"
                y2="205"
                stroke="black"
                strokeWidth="26"
                strokeLinecap="butt"
                style={{ pathLength: slashProgress }}
              />
            </mask>
          </defs>

          {/* BEAT 1: Curved Parabolic Flight Arc Trail from top of "I" (546,16) over "R" to "O" (186,44) */}
          <motion.path
            d="M 546 16 Q 366 -155 186 44"
            fill="none"
            stroke="#e63926"
            strokeWidth="2.5"
            strokeDasharray="6 7"
            style={{
              pathLength: flightT,
              opacity: arcTrailOpacity,
            }}
          />

          {/* Tiny subtle origin anchor ring left behind above the "I" after dot leaps off */}
          <motion.circle
            cx="546"
            cy="16"
            r="5"
            fill="none"
            stroke="#e63926"
            strokeWidth="1.5"
            style={{ opacity: arcTrailOpacity }}
          />

          {/* The Flying Red Dot launching off the "I" and striking the "O" */}
          <motion.circle
            cx={dotX}
            cy={dotY}
            r="11.5"
            fill="#e63926"
            style={{
              scale: dotScale,
              opacity: dotOpacity,
            }}
          />

          {/* BEAT 2: Impact Shockwave Ring right at the strike point (186, 44) */}
          <motion.circle
            cx="186"
            cy="44"
            r="16"
            fill="none"
            stroke="#e63926"
            strokeWidth="2.5"
            style={{
              scale: rippleScale,
              opacity: rippleOpacity,
              transformOrigin: '186px 44px',
            }}
          />

          {/* GIANT ARCHITECTURAL "O" — Starts whole, then splits diagonally with micro-recoil! */}
          <motion.g style={{ opacity: oInkOpacity }} mask="url(#origin-o-cut-mask)">
            {/* Top-left half of the giant O (recoils gently up-left as blade cuts through) */}
            <motion.path
              d="M 176 54 A 86 86 0 1 0 54 176"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth="31"
              strokeLinecap="butt"
              style={{ x: topHalfShift, y: topHalfShift }}
            />
            {/* Bottom-right half of the giant O (recoils gently down-right as blade cuts through) */}
            <motion.path
              d="M 54 176 A 86 86 0 1 0 176 54"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth="31"
              strokeLinecap="butt"
              style={{ x: bottomHalfShift, y: bottomHalfShift }}
            />
          </motion.g>

          {/* BEAT 3: The Razor-Tapered Official ORIGIN Diagonal Blade slicing from top-right to bottom-left */}
          <motion.g style={{ clipPath: bladeClip }}>
            {/* Solid jet-black official blade */}
            <polygon points="220,10 112,126 10,220 118,104" fill="#0A0A0A" />
            {/* Thin razor vermilion edge highlight along the slice */}
            <motion.line
              x1="216"
              y1="14"
              x2="14"
              y2="216"
              stroke="#e63926"
              strokeWidth="3"
              style={{ opacity: redBladeOpacity }}
            />
          </motion.g>

          {/* BEAT 4: Giant Staggered "R I G I N" Wordmark locking into stark pitch black */}
          {letters.map((item) => (
            <motion.text
              key={`${item.ch}-${item.x}`}
              x={item.x}
              y="196"
              fill="#0A0A0A"
              fontFamily="'Inter', 'Syne', sans-serif"
              fontWeight="700"
              fontSize="218"
              letterSpacing="0.04em"
              style={{
                opacity: item.opacity,
                y: item.y,
              }}
            >
              {item.ch}
            </motion.text>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function ClosingCtaFooter({ onOpenModal, onOpenPrivacy }) {
  const activeSocials = SITE_CONFIG.socials.filter((s) => Boolean(s.url && s.url.trim()));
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
      {/* Converging Split-Text Closing Banner */}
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
              className="w-full h-full object-cover grayscale contrast-[1.1]"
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
            className="px-6 py-3 bg-white text-black font-mono text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap hover:bg-white/90 transition-colors"
            icon={<ArrowUpRight className="w-3.5 h-3.5 shrink-0" />}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#e63926] mr-1" />
            Start an ORIGIN Club
          </RollButton>

          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">
            BEGIN SMALL · LEARN RIGOROUSLY
          </div>
        </div>
      </section>

      {/* Pure White Editorial Footer + Blockbuster Dot-Drop & Diagonal O-Slash Finale */}
      <footer
        className="relative pt-20 pb-16 overflow-hidden theme-transition border-t"
        style={{
          backgroundColor: 'var(--bg-light)',
          color: 'var(--text-on-light)',
          borderColor: 'var(--border-light)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-6">
          <div className="md:col-span-5 space-y-4">
            <OriginWordmark className="h-7 text-lg" color="var(--text-on-light)" />
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted-light)' }}>
              <strong>Document Control & Status Notice:</strong> ORIGIN is presented as a working
              institutional concept and operating proposal for pilot planning. It is not a
              registered company, government programme, funding commitment, or confirmed partner
              network unless separately documented. All school activities operate strictly with
              written school approval, faculty supervision, and safeguarding compliance.
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65 pt-1">
              DOCUMENT OWNER: {SITE_CONFIG.brandName} · LEADERSHIP: {SITE_CONFIG.founder.name.toUpperCase()} ({SITE_CONFIG.founder.role.toUpperCase()})
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] underline hover:opacity-70 transition-opacity"
              >
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>Data, Privacy &amp; Safeguarding Notice</span>
              </button>
              <a
                href={SITE_CONFIG.principalBriefPdfPath}
                download="ORIGIN_Principal_Summary.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] underline hover:opacity-70 transition-opacity"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Principal Summary PDF</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            {[
              ['The Origin Story', '#story'],
              ['Manifesto & Principles', '#manifesto'],
              ['Selected Pillars', '#models'],
              ['8-Stage ORIGIN Pathway', '#cycle'],
              ['For Schools & Rubric', '#schools'],
              ['Opportunity Noticeboard', '#opportunities'],
              ['First 90-Day Pilot', '#sprint'],
              ['Join & Official FAQ', '#join'],
            ].map(([label, href]) => (
              <div key={href}>
                <a href={href} className="opacity-75 hover:opacity-100 hover:underline">
                  {label}
                </a>
              </div>
            ))}
          </div>

          <div className="md:col-span-4 space-y-3">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent)' }}
            >
              Institutional Discussions &amp; Pilots
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('school')}
              className="text-left font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] hover:opacity-70 transition-opacity block"
            >
              Start a Conversation →
            </button>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-flex items-center gap-2 font-mono text-xs hover:underline opacity-85"
            >
              <Mail className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>{SITE_CONFIG.contactEmail}</span>
            </a>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {activeSocials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border border-black/15 hover:bg-black hover:text-white transition-colors"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}

            <div className="text-xs pt-2" style={{ color: 'var(--text-muted-light)' }}>
              © {new Date().getFullYear()} ORIGIN — Youth Entrepreneurship &amp; Innovation Network.
            </div>
          </div>
        </div>

        {/* BLOCKBUSTER SCROLL-DRIVEN DOT-DROP & DIAGONAL O-SLASH FINALE */}
        <BlockbusterOriginFooterMark />
      </footer>
    </>
  );
}
