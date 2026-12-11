import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { OriginMark } from './OriginLogo';
import { useViewportWidth } from '../hooks/useViewport';

// Architectural coordinate callouts radiating cleanly from Origin (0,0)
// Completely original Swiss/blueprint aesthetic — zero puffy stickers or Polaroids!
const RADIAL_NODES = [
  {
    id: 'n1',
    code: '01',
    dot: '#e63926',
    label: 'YOUTH-LED NETWORK',
    sub: 'Independent · Student-Driven',
    targetX: -320,
    targetY: -175,
    lineEnd: { x: 250, y: 150 },
  },
  {
    id: 'n2',
    code: '02',
    dot: '#2563eb',
    label: 'SCHOOL-TO-NETWORK',
    sub: 'ORIGIN Clubs + Inter-School',
    targetX: 315,
    targetY: -175,
    lineEnd: { x: 750, y: 150 },
  },
  {
    id: 'n3',
    code: '03',
    dot: '#16a34a',
    label: '8-STAGE PATHWAY',
    sub: 'Problem → Venture',
    targetX: -365,
    targetY: 8,
    lineEnd: { x: 200, y: 300 },
  },
  {
    id: 'n4',
    code: '04',
    dot: '#d97706',
    label: '100% STUDENT IP',
    sub: 'Creators Keep Ownership',
    targetX: 365,
    targetY: 8,
    lineEnd: { x: 800, y: 300 },
  },
  {
    id: 'n5',
    code: '05',
    dot: '#2563eb',
    label: 'FIRST 90-DAY PILOT',
    sub: '13-Week Validated Rhythm',
    targetX: -285,
    targetY: 180,
    lineEnd: { x: 270, y: 455 },
  },
  {
    id: 'n6',
    code: '06',
    dot: '#e63926',
    label: 'EST. DEC 2026',
    sub: 'Evidence Over Claims',
    targetX: 285,
    targetY: 180,
    lineEnd: { x: 730, y: 455 },
  },
];

const EXPANSION_PHASES = [
  ['01', 'Validate'],
  ['02', 'Standardise'],
  ['03', 'Inter-School'],
  ['04', 'Pathways'],
  ['05', 'Responsible Scale'],
];

function RadialCallout({ node, scrollYProgress, index, spread }) {
  const start = 0.06 + index * 0.025;
  const peak = start + 0.14;
  const fadeStart = 0.44;
  const fadeEnd = 0.54;

  const targetX = node.targetX * spread;
  const x = useTransform(scrollYProgress, [start, peak, fadeEnd], [0, targetX, targetX * 1.15]);
  const y = useTransform(scrollYProgress, [start, peak, fadeEnd], [0, node.targetY, node.targetY * 0.85]);
  const opacity = useTransform(scrollYProgress, [start, peak, fadeStart, fadeEnd], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [start, peak], [0.72, 1]);

  return (
    <motion.div
      style={{ x, y, opacity, scale }}
      className="hidden lg:flex absolute z-20 items-center gap-3 px-4 py-2.5 bg-white border border-black/15 shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
    >
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: node.dot }}
      />
      <div className="leading-tight">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] whitespace-nowrap">
          <span className="opacity-45 mr-1.5">{node.code}</span>
          {node.label}
        </div>
        <div className="text-[11px] text-[#5C5C5C] whitespace-nowrap">{node.sub}</div>
      </div>
    </motion.div>
  );
}

export default function OriginGenesis() {
  const trackRef = useRef(null);
  // Pull the callouts inward when the widest one (420px out, plus half its width)
  // would leave the screen
  const spread = Math.min(1, (useViewportWidth() / 2 - 130) / 420);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Phase 1 -> 2: Central Official Slashed-O Mark draws in, radiates sparks, then ascends cleanly into top crest
  const ringDraw = useTransform(scrollYProgress, [0, 0.16], [0, 1]);
  const bladeScale = useTransform(scrollYProgress, [0.06, 0.18], [0, 1]);
  const raysOpacity = useTransform(scrollYProgress, [0.08, 0.2, 0.42, 0.52], [0, 0.85, 0.85, 0]);
  const raysScale = useTransform(scrollYProgress, [0.08, 0.3], [0.65, 1.08]);

  const markY = useTransform(scrollYProgress, [0.42, 0.64], ['0vh', '-34vh']);
  const markScale = useTransform(scrollYProgress, [0.42, 0.64], [1, 0.42]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0.1, 0.22, 0.44, 0.56], [0, 1, 1, 0]);

  // Phase 2 -> 3: Crisp Architectural Film Frames + Center Vermilion Spine reveal
  const framesOpacity = useTransform(scrollYProgress, [0.54, 0.68], [0, 1]);
  const leftFrameX = useTransform(scrollYProgress, [0.52, 0.72], ['-18%', '0%']);
  const leftFrameY = useTransform(scrollYProgress, [0.52, 0.95], ['6%', '-4%']);
  const rightFrameX = useTransform(scrollYProgress, [0.52, 0.72], ['18%', '0%']);
  const rightFrameY = useTransform(scrollYProgress, [0.52, 0.95], ['12%', '-6%']);

  const spineScaleY = useTransform(scrollYProgress, [0.58, 0.84], [0, 1]);
  const thesisOpacity = useTransform(scrollYProgress, [0.72, 0.86], [0, 1]);
  const thesisY = useTransform(scrollYProgress, [0.72, 0.86], [24, 0]);

  return (
    <section
      id="story"
      ref={trackRef}
      className="relative h-[255vh] bg-white text-[#0A0A0A] border-t border-black/10"
    >
      {/* Sticky Full-Viewport Architectural Blueprint Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Precision Blueprint Coordinate Crosshair Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.38]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(17,16,15,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,16,15,0.06) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Top Blueprint Coordinate Metadata */}
        <div className="absolute top-20 left-5 right-5 md:left-10 md:right-10 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-black/45">
          <span>COORDINATE (0, 0) · THE ORIGIN POINT</span>
          <span className="hidden sm:inline">SCROLL TO UNFOLD THE NETWORK</span>
        </div>

        {/* SVG Precision Radial Leader Lines & Spark Rays (Phase 1) */}
        <motion.svg
          style={{ opacity: raysOpacity, scale: raysScale }}
          viewBox="0 0 1000 600"
          className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full max-w-[1200px] max-h-[680px] m-auto z-10"
        >
          {/* Thin compass circles */}
          <circle
            cx="500"
            cy="300"
            r="145"
            fill="none"
            stroke="rgba(17,16,15,0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="500"
            cy="300"
            r="245"
            fill="none"
            stroke="rgba(217,72,38,0.16)"
            strokeWidth="1"
          />
          {/* Radial leader lines connecting (500,300) to all 6 studio callout cards */}
          {RADIAL_NODES.map((n) => (
            <g key={n.id}>
              <line
                x1="500"
                y1="300"
                x2={n.lineEnd.x}
                y2={n.lineEnd.y}
                stroke="rgba(17,16,15,0.16)"
                strokeWidth="1"
              />
              <circle cx={n.lineEnd.x} cy={n.lineEnd.y} r="3.5" fill="#D94826" />
            </g>
          ))}
        </motion.svg>

        {/* Central Animated Official Slashed-O ORIGIN Emblem */}
        <motion.div
          style={{ y: markY, scale: markScale }}
          className="relative z-30 flex flex-col items-center justify-center"
        >
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
            <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
              <motion.path
                d="M 80 28 A 34 34 0 1 0 32 80"
                stroke="#11100F"
                strokeWidth="11.5"
                strokeLinecap="butt"
                style={{ pathLength: ringDraw }}
              />
              <motion.path
                d="M 40 92 A 34 34 0 1 0 88 40"
                stroke="#11100F"
                strokeWidth="11.5"
                strokeLinecap="butt"
                style={{ pathLength: ringDraw }}
              />
              <motion.polygon
                points="106,14 58,64 14,106 62,56"
                fill="#D94826"
                style={{
                  scale: bladeScale,
                  transformOrigin: '60px 60px',
                }}
              />
            </svg>
          </div>

          <motion.div
            style={{ opacity: wordmarkOpacity }}
            className="mt-3 text-center space-y-1.5"
          >
            <div className="font-sans font-bold text-3xl sm:text-4xl tracking-[0.34em] pl-[0.34em] text-[#11100F]">
              ORIGIN
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D94826]">
              Youth Entrepreneurship & Innovation Network
            </div>
          </motion.div>
        </motion.div>

        {/* 6 Radiating Architectural Callout Tags (Desktop) */}
        {RADIAL_NODES.map((node, idx) => (
          <RadialCallout
            key={node.id}
            node={node}
            scrollYProgress={scrollYProgress}
            index={idx}
            spread={spread}
          />
        ))}

        {/* Phase 2 -> 3: Crisp Architectural Film Frames + Central Drawing Vermilion Axis Spine */}
        <motion.div
          style={{ opacity: framesOpacity }}
          className="pointer-events-none absolute inset-0 max-w-[1380px] mx-auto px-5 md:px-12 flex items-center justify-between z-20"
        >
          {/* Left Crisp Minimal Monochrome Film Frame */}
          <motion.div
            style={{ x: leftFrameX, y: leftFrameY }}
            className="hidden md:block w-[180px] lg:w-[240px] xl:w-[340px] bg-white p-2.5 border border-black/15 shadow-[0_24px_65px_rgba(0,0,0,0.08)]"
          >
            <div className="aspect-[4/3.1] overflow-hidden bg-black">
              <img
                src="/images/ecell-workshop.png"
                alt="Campus ORIGIN Club session"
                className="w-full h-full object-cover grayscale contrast-[1.08]"
              />
            </div>
            <div className="pt-2.5 px-1 flex flex-wrap items-center justify-between gap-1 font-mono text-[9px] uppercase tracking-[0.18em] text-black/60">
              <span>FRAME 01 · CAMPUS CLUB</span>
              <span className="inline-flex items-center gap-1.5 text-black">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
                PROBLEM → IDEA
              </span>
            </div>
          </motion.div>

          {/* Center Vertical Axis Spine + Thesis Statement */}
          <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 pt-20">
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
              className="w-[1.5px] h-24 sm:h-28 bg-[#0A0A0A] mb-5"
            />
            <motion.div
              style={{ opacity: thesisOpacity, y: thesisY }}
              className="text-center max-w-lg bg-white/95 backdrop-blur-sm px-6 py-5 border border-black/15"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/55 mb-2 flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
                <span>A FIRST PROBLEM · ONE CONTINUOUS LINE</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl md:text-[42px] leading-[1.06] text-[#0A0A0A] mb-3">
                Not another isolated weekend event.
              </h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">
                ORIGIN connects school-level clubs, structured challenges, milestone reviews,
                mentors, and verified external opportunities into one repeatable student journey.
              </p>

              {/* 5-Phase Responsible Scale Micro-Rail */}
              <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-center gap-2">
                {EXPANSION_PHASES.map(([num, label]) => (
                  <span
                    key={num}
                    className="font-mono text-[9px] uppercase tracking-[0.14em] px-2 py-1 border border-black/15 bg-white text-black/75"
                  >
                    <strong className="text-[#e63926] mr-1">{num}</strong>
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Crisp Minimal Monochrome Film Frame */}
          <motion.div
            style={{ x: rightFrameX, y: rightFrameY }}
            className="hidden md:block w-[180px] lg:w-[240px] xl:w-[340px] bg-white p-2.5 border border-black/15 shadow-[0_24px_65px_rgba(0,0,0,0.08)]"
          >
            <div className="aspect-[4/3.1] overflow-hidden bg-black">
              <img
                src="/images/venture-sprint.png"
                alt="Student prototype iteration"
                className="w-full h-full object-cover grayscale contrast-[1.08]"
              />
            </div>
            <div className="pt-2.5 px-1 flex flex-wrap items-center justify-between gap-1 font-mono text-[9px] uppercase tracking-[0.18em] text-black/60">
              <span>FRAME 02 · PROTOTYPE</span>
              <span className="inline-flex items-center gap-1.5 text-black">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                BUILD → TEST
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Subtle Brand Strip */}
        <div className="absolute bottom-16 left-5 right-5 md:left-10 md:right-10 z-20 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-black/45">
          <span className="inline-flex items-center gap-2">
            <OriginMark className="w-3.5 h-3.5" color="#11100F" />
            <span>ORIGIN ARCHITECTURE</span>
          </span>
          <span>FIRST 90-DAY PILOT ARCHITECTURE</span>
        </div>
      </div>
    </section>
  );
}
