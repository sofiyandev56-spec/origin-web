import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, FileDown } from 'lucide-react';
import { OriginWordmark } from './OriginLogo';
import { SITE_CONFIG } from '../config/siteConfig';

const DISPLAY_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro", Inter, system-ui, sans-serif';

// Footer slash: a red dot leaves the "I", lands on the "O", and becomes the
// blade that cuts it; then R-I-G-I-N settle in. Reduced motion shows the end state.
function FooterMark() {
  const stageRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start 0.95', 'end end'] });
  const spring = useSpring(scrollYProgress, { stiffness: 125, damping: 24, mass: 0.65 });
  const finished = useMotionValue(1);
  const p = reduce ? finished : spring;

  // Dot flight along a quadratic curve from the "I" (546,16) to the "O" (186,44)
  const flightT = useTransform(p, [0.06, 0.48], [0, 1]);
  const dotX = useTransform(flightT, (t) => (1 - t) * (1 - t) * 546 + 2 * (1 - t) * t * 366 + t * t * 186);
  const dotY = useTransform(flightT, (t) => (1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * -155 + t * t * 44);
  const dotScale = useTransform(p, [0, 0.47, 0.56], [1, 1.4, 0]);
  const dotOpacity = useTransform(p, [0, 0.48, 0.56], [1, 1, 0]);

  const rippleScale = useTransform(p, [0.46, 0.64], [0.2, 2.9]);
  const rippleOpacity = useTransform(p, [0.46, 0.51, 0.66], [0, 0.9, 0]);

  const slashProgress = useTransform(p, [0.48, 0.8], [0, 1]);
  const bladeClip = useTransform(slashProgress, (v) => {
    const cut = Math.max(0, (1 - v) * 100).toFixed(1);
    return `inset(0% 0% ${cut}% ${cut}%)`;
  });
  const topHalfShift = useTransform(p, [0.55, 0.82], [0, -5]);
  const bottomHalfShift = useTransform(p, [0.55, 0.82], [0, 5]);
  const oInkOpacity = useTransform(p, [0, 0.46, 0.62], [0.16, 0.45, 1]);
  const redEdgeOpacity = useTransform(p, [0.48, 0.74], [0, 1]);

  const letters = [
    { ch: 'R', x: 315, range: [0.64, 0.78] },
    { ch: 'I', x: 515, range: [0.7, 0.84] },
    { ch: 'G', x: 645, range: [0.75, 0.89] },
    { ch: 'I', x: 865, range: [0.8, 0.94] },
    { ch: 'N', x: 995, range: [0.84, 0.98] },
  ];

  return (
    <div ref={stageRef} className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 pb-4 sm:pt-16 sm:pb-6 select-none">
      <svg viewBox="0 -115 1190 365" className="w-full h-auto overflow-visible" role="img" aria-label="ORIGIN">
        <defs>
          <mask id="origin-o-cut-mask">
            <rect x="-40" y="-40" width="320" height="320" fill="white" />
            <motion.line x1="205" y1="25" x2="25" y2="205" stroke="black" strokeWidth="26" style={{ pathLength: slashProgress }} />
          </mask>
        </defs>

        <motion.circle cx={dotX} cy={dotY} r="11.5" fill="#e63926" style={{ scale: dotScale, opacity: dotOpacity }} />
        <motion.circle
          cx="186"
          cy="44"
          r="16"
          fill="none"
          stroke="#e63926"
          strokeWidth="2.5"
          style={{ scale: rippleScale, opacity: rippleOpacity, transformOrigin: '186px 44px' }}
        />

        <motion.g style={{ opacity: oInkOpacity }} mask="url(#origin-o-cut-mask)">
          <motion.path
            d="M 176 54 A 86 86 0 1 0 54 176"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="31"
            style={{ x: topHalfShift, y: topHalfShift }}
          />
          <motion.path
            d="M 54 176 A 86 86 0 1 0 176 54"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="31"
            style={{ x: bottomHalfShift, y: bottomHalfShift }}
          />
        </motion.g>

        <motion.g style={{ clipPath: bladeClip }}>
          <polygon points="220,10 112,126 10,220 118,104" fill="#0A0A0A" />
          <motion.line x1="216" y1="14" x2="14" y2="216" stroke="#e63926" strokeWidth="3" style={{ opacity: redEdgeOpacity }} />
        </motion.g>

        {letters.map((item) => (
          <Letter key={`${item.ch}-${item.x}`} item={item} progress={p} />
        ))}
      </svg>
    </div>
  );
}

function Letter({ item, progress }) {
  const opacity = useTransform(progress, item.range, [0.12, 1]);
  const y = useTransform(progress, item.range, [12, 0]);
  return (
    <motion.text
      x={item.x}
      y="196"
      fill="#0A0A0A"
      fontFamily={DISPLAY_FONT}
      fontWeight="800"
      fontSize="218"
      letterSpacing="0.02em"
      style={{ opacity, y }}
    >
      {item.ch}
    </motion.text>
  );
}

// Sections of the home page, then the pages (src/routes.js) and the FAQ
const LINKS = [
  ['Story', '/#story'],
  ['Pathway', '/#cycle'],
  ['Join', '/#join'],
  ['About ORIGIN', '/about'],
  ['About Us', '/about-us'],
  ['For schools', '/schools'],
  ['Opportunities', '/opportunities'],
  ['Idea Box', '/ideas'],
  ['FAQ', '/about#faq'],
  ['Photo credits', '/credits'],
];

export default function ClosingCtaFooter({ currentPath, onOpenModal, onOpenPrivacy }) {
  const activeSocials = SITE_CONFIG.socials.filter((s) => Boolean(s.url && s.url.trim()));

  return (
    <footer data-tone="light" className="relative pt-16 pb-8 sm:pt-24 sm:pb-10 overflow-hidden bg-white text-ink">
      <div className="max-w-[1240px] mx-auto px-5 md:px-10">
        {/* Closing call to action */}
        <div className="max-w-[760px]">
          <h2 className="t-section">Bring ORIGIN to your school.</h2>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onOpenModal('school')} className="btn btn-lg btn-accent w-full sm:w-auto">
              Start a conversation
            </button>
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="btn btn-lg btn-ghost-light w-full sm:w-auto">
              <Mail />
              {SITE_CONFIG.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-14 sm:mt-20 pt-8 sm:pt-10 border-t border-black/10 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-6 space-y-4">
            <OriginWordmark className="h-7 text-lg" color="#0a0a0a" />
            <p className="text-[13px] leading-relaxed text-[#6e6e73] max-w-[520px]">
              <strong className="text-ink font-semibold">Document Control & Status Notice:</strong> ORIGIN is presented as a working
              institutional concept and operating proposal for pilot planning. It is not a
              registered company, government programme, funding commitment, or confirmed partner
              network unless separately documented. All school activities operate strictly with
              written school approval, faculty supervision, and safeguarding compliance.
            </p>
            <p className="text-[13px] text-[#6e6e73]">
              Document owner: {SITE_CONFIG.brandName}. Leadership: {SITE_CONFIG.founder.name} ({SITE_CONFIG.founder.role}).
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="space-y-1 text-[15px]">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a href={href} aria-current={href === currentPath ? 'page' : undefined} className="inline-flex min-h-[32px] items-center text-[#3a3a3c] hover:text-ink hover:underline underline-offset-4 aria-[current=page]:text-ink aria-[current=page]:font-semibold">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/hiring"
                  className="inline-flex min-h-[32px] items-center font-semibold text-accent-ink hover:underline underline-offset-4"
                >
                  Hiring: apply for an internship
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3 space-y-1 text-[15px]">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="flex min-h-[32px] items-center text-left text-[#3a3a3c] hover:text-ink hover:underline underline-offset-4"
            >
              Data, privacy and safeguarding notice
            </button>
            <a
              href={SITE_CONFIG.principalBriefPdfPath}
              download="ORIGIN_Principal_Summary.pdf"
              className="flex min-h-[32px] items-center gap-1.5 text-[#3a3a3c] hover:text-ink hover:underline underline-offset-4"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              Principal summary (PDF)
            </a>
            {activeSocials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[32px] items-center gap-1 text-[#3a3a3c] hover:text-ink hover:underline underline-offset-4"
              >
                {soc.label}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" /> {/* slop-ok: external link */}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
            <p className="pt-3 text-[13px] text-[#6e6e73]">
              © {new Date().getFullYear()} ORIGIN, Youth Entrepreneurship &amp; Innovation Network.
            </p>
          </div>
        </div>
      </div>

      <FooterMark />
    </footer>
  );
}
