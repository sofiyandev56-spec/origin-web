import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileDown } from 'lucide-react';
import { HERO_SPOTLIGHT_TICKS } from '../data/originData';
import { RollButton } from './Navbar';
import { SITE_CONFIG } from '../config/siteConfig';

const TICK_COLORS = ['#e63926', '#2563eb', '#16a34a', '#d97706'];
const TICK_THUMBS = [
  '/images/ecell-workshop.png',
  '/images/pathway-blueprint.png',
  '/images/venture-sprint.png',
  '/images/safeguarding-charter.png',
];

// =========================================================================
// INTERACTIVE PARTICLE-SHATTER OFFICIAL ORIGIN LOGO CANVAS
// Rasterizes ORIGIN's exact diagonal-slashed O mark + wide-tracked "RIGIN"
// into thousands of live kinetic particles that shatter with crisp vermilion
// kinetic energy around the pointer and snap magnetically back into shape.
// =========================================================================
function ParticleOriginLogo() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    let particles = [];
    let rafId;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 122,
    };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(150, Math.floor(rect.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, width, height);

      // Draw official ORIGIN logo: slashed-O mark on left + wide-tracked "R I G I N"
      const markSize = Math.min(height * 0.82, width * 0.185);
      const fontSize = markSize * 0.68;
      const letterGap = fontSize * 0.34;
      const letters = ['R', 'I', 'G', 'I', 'N'];

      octx.font = `600 ${fontSize}px "Inter", "Syne", sans-serif`;
      const letterWidths = letters.map((ch) => octx.measureText(ch).width);
      const textTotalW =
        letterWidths.reduce((a, b) => a + b, 0) + letterGap * (letters.length - 1);
      const gapAfterMark = markSize * 0.24;
      const totalW = markSize + gapAfterMark + textTotalW;

      const startX = (width - totalW) / 2;
      const centerY = height / 2;

      // 1. Official diagonal-slashed O mark
      const cx = startX + markSize / 2;
      const cy = centerY;
      const r = markSize * 0.32;
      const strokeW = markSize * 0.115;

      octx.save();
      octx.strokeStyle = '#ffffff';
      octx.lineWidth = strokeW;
      octx.beginPath();
      octx.arc(cx, cy, r, 0, Math.PI * 2);
      octx.stroke();

      // Carve clean diagonal split channel
      octx.globalCompositeOperation = 'destination-out';
      octx.lineWidth = strokeW * 1.15;
      octx.beginPath();
      octx.moveTo(cx - markSize * 0.45, cy + markSize * 0.45);
      octx.lineTo(cx + markSize * 0.45, cy - markSize * 0.45);
      octx.stroke();

      // Draw razor-tapered diagonal blade (tagged with slight red channel marker)
      octx.globalCompositeOperation = 'source-over';
      octx.fillStyle = '#fff5f4';
      const bladeHalf = markSize * 0.49;
      const bladeThick = markSize * 0.048;
      octx.beginPath();
      octx.moveTo(cx + bladeHalf, cy - bladeHalf);
      octx.lineTo(cx + bladeThick, cy + bladeThick);
      octx.lineTo(cx - bladeHalf, cy + bladeHalf);
      octx.lineTo(cx - bladeThick, cy - bladeThick);
      octx.closePath();
      octx.fill();
      octx.restore();

      // 2. Wide-tracked geometric "R I G I N"
      octx.fillStyle = '#ffffff';
      octx.textAlign = 'left';
      octx.textBaseline = 'middle';
      let cursorX = startX + markSize + gapAfterMark;
      letters.forEach((ch, idx) => {
        octx.fillText(ch, cursorX, centerY + fontSize * 0.04);
        cursorX += letterWidths[idx] + letterGap;
      });

      const imgData = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 3 : 2;
      const nextParticles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const alpha = imgData[idx + 3];
          if (alpha > 110) {
            const isBlade = imgData[idx + 2] < 248;
            // Subtle entry scatter on first paint so logo snaps dramatically into place!
            const scatter = Math.random() * 26 - 13;
            nextParticles.push({
              ox: x,
              oy: y,
              x: x + scatter,
              y: y + scatter * 0.6,
              vx: 0,
              vy: 0,
              size: step === 2 ? 1.95 : 2.5,
              alpha: alpha / 255,
              seed: Math.random() * Math.PI * 2,
              isBlade,
            });
          }
        }
      }
      particles = nextParticles;
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildParticles);
    } else {
      buildParticles();
    }

    const onResize = () => buildParticles();
    window.addEventListener('resize', onResize);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        e.clientX >= rect.left - 30 &&
        e.clientX <= rect.right + 30 &&
        e.clientY >= rect.top - 30 &&
        e.clientY <= rect.bottom + 30;
    };

    const onPointerLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let introTime = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      introTime += dt;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      let fx = mouse.x;
      let fy = mouse.y;
      let fRadius = mouse.radius;
      let forceOn = mouse.active;

      // Smooth repeating subtle kinetic sweep when pointer is idle so Hero always feels alive
      if (!mouse.active) {
        const cycle = introTime % 7.5;
        if (cycle > 1.0 && cycle < 3.1) {
          const t = (cycle - 1.0) / 2.1;
          fx = width * (0.14 + t * 0.72);
          fy = height * (0.5 + Math.sin(t * Math.PI * 2) * 0.12);
          fRadius = 74;
          forceOn = true;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (forceOn) {
          const dx = p.x - fx;
          const dy = p.y - fy;
          const distSq = dx * dx + dy * dy;
          const rSq = fRadius * fRadius;
          if (distSq < rSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / fRadius) * 18;
            const angle = Math.atan2(dy, dx) + Math.sin(p.seed + now * 0.005) * 0.6;
            p.vx += Math.cos(angle) * force * 0.48;
            p.vy += Math.sin(angle) * force * 0.48;
          }
        }

        const homeDx = p.ox - p.x;
        const homeDy = p.oy - p.y;
        p.vx += homeDx * 0.095;
        p.vy += homeDy * 0.095;
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.abs(homeDx) + Math.abs(homeDy);

        // Displaced sparks & diagonal blade micro-shimmer flash crisp ORIGIN vermilion!
        if (disp > 11 && (p.isBlade || (i & 7) === 0)) {
          ctx.fillStyle = '#e63926';
          ctx.globalAlpha = Math.min(1, p.alpha * 0.96);
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = disp > 4 ? Math.min(1, p.alpha * 0.92) : p.alpha;
        }
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (mouse.active) {
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#e63926';
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[155px] sm:h-[215px] md:h-[265px] lg:h-[305px] select-none"
      aria-label="ORIGIN — Youth Entrepreneurship & Innovation Network"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <h1 className="sr-only">ORIGIN — Youth Entrepreneurship & Innovation Network</h1>
    </div>
  );
}

export default function HeroAldena({ onOpenModal }) {
  const sectionRef = useRef(null);
  const [tickIdx, setTickIdx] = useState(0);
  const [pointer, setPointer] = useState({ x: 50, y: 44, nx: 0, ny: 0, active: false });

  useEffect(() => {
    const timer = setInterval(() => {
      setTickIdx((prev) => (prev + 1) % HERO_SPOTLIGHT_TICKS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: px, y: py, nx, ny, active: true });
  };

  const currentTick = HERO_SPOTLIGHT_TICKS[tickIdx];
  const tickColor = TICK_COLORS[tickIdx % TICK_COLORS.length];
  const tickThumb = TICK_THUMBS[tickIdx % TICK_THUMBS.length];

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="relative h-screen min-h-[650px] w-full overflow-hidden flex flex-col justify-between text-white film-grain bg-[#060606]"
    >
      {/* LAYER 1: Dramatic Silver-Gelatin Architectural Studio Photo with Subtle Cursor Parallax (Zero AI Faces) */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: pointer.active ? -pointer.nx * 14 : 0,
            y: pointer.active ? -pointer.ny * 10 : 0,
          }}
          transition={{ type: 'spring', stiffness: 75, damping: 24 }}
          className="absolute -inset-6"
        >
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            src="/images/ecell-workshop.png"
            alt="ORIGIN sunlit architectural workshop studio"
            className="w-full h-full object-cover object-center grayscale contrast-[1.24] brightness-[0.44]"
          />

          {/* LAYER 2: Interactive Cursor-Tracked Gallery Spotlight Reveal! */}
          <div
            className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
            style={{
              opacity: pointer.active ? 0.92 : 0.45,
              WebkitMaskImage: `radial-gradient(420px circle at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 42%, rgba(0,0,0,0) 76%)`,
              maskImage: `radial-gradient(420px circle at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 42%, rgba(0,0,0,0) 76%)`,
            }}
          >
            <img
              src="/images/ecell-workshop.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center contrast-[1.12] brightness-[0.78] saturate-[0.65]"
            />
          </div>
        </motion.div>

        {/* Fine Architectural Blueprint Grid + 45-Degree ORIGIN Axis */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />

        {/* Crisp Cinematic Edge Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(6,6,6,0.12) 0%, rgba(6,6,6,0.62) 62%, rgba(6,6,6,0.92) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
          style={{
            background: 'linear-gradient(180deg, rgba(6,6,6,0) 0%, rgba(6,6,6,0.94) 100%)',
          }}
        />
      </div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-20 relative z-10" />

      {/* Mid-Edge Architectural HUD Coordinates (Live Mouse Telemetry tying into Origin (0,0)) */}
      <div className="pointer-events-none hidden lg:flex absolute inset-x-10 top-1/2 -translate-y-1/2 z-20 items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
          <span>
            COORD ({pointer.nx >= 0 ? '+' : ''}
            {pointer.nx.toFixed(2)}, {pointer.ny >= 0 ? '+' : ''}
            {pointer.ny.toFixed(2)})
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span>PILOT COHORT · DEC 2026</span>
          <span className="w-6 h-[1px] bg-white/30" />
        </div>
      </div>

      {/* CENTERPIECE: Interactive Particle-Shattering Official Slashed-O ORIGIN Wordmark */}
      <div className="relative z-20 w-full max-w-[1520px] mx-auto px-3 sm:px-6 -mt-4 md:-mt-8">
        <div className="text-center font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-white/55 mb-2">
          MOVE CURSOR ACROSS MARK · INTERACTIVE ORIGIN FIELD
        </div>
        <ParticleOriginLogo />
      </div>

      {/* BOTTOM ROW: Editorial Positioning + Instant CTAs Left | Glass Spotlight Card Right */}
      <div className="relative z-20 w-full max-w-[1460px] mx-auto px-6 md:px-12 pb-10 md:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
            <span>SCHOOL CLUBS · 8-STAGE PATHWAY · 100% STUDENT IP</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[54px] leading-[0.98] tracking-[-0.025em] text-white drop-shadow">
            Youth Innovation Network
          </h2>

          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.17em] leading-[1.7] text-white/75">
            <div>PROBLEM → IDEA → BUILD → TEST → PITCH → CONNECT → OPPORTUNITY → VENTURE.</div>
          </div>

          {/* High-Contrast Above-the-Fold Actions */}
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <RollButton
              onClick={() => onOpenModal('school')}
              className="px-5 py-3 bg-white text-black font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-white/90 transition-colors whitespace-nowrap"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#e63926] mr-1" />
              Start an ORIGIN Club
            </RollButton>

            <a
              href={SITE_CONFIG.principalBriefPdfPath}
              download="ORIGIN_Principal_Summary.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 border border-white/25 bg-black/45 backdrop-blur-md font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/90 hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>2-Page Principal PDF</span>
            </a>
          </div>
        </div>

        {/* Upgraded Smoked-Glass 01/04 Cycling Spotlight Card with Micro-Thumbnail */}
        <div
          className="w-full max-w-[390px] p-5 backdrop-blur-xl border border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
          style={{ backgroundColor: 'rgba(8, 8, 8, 0.76)' }}
        >
          <div className="w-full h-[1.5px] bg-white/15 overflow-hidden mb-3.5">
            <motion.div
              key={tickIdx}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.8, ease: 'linear' }}
              style={{ transformOrigin: 'left', backgroundColor: tickColor }}
              className="h-full w-full"
            />
          </div>

          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-3 text-white/70">
              <button
                type="button"
                onClick={() =>
                  setTickIdx(
                    (prev) => (prev - 1 + HERO_SPOTLIGHT_TICKS.length) % HERO_SPOTLIGHT_TICKS.length
                  )
                }
                className="w-6 h-6 border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                aria-label="Previous highlight"
              >
                <ArrowLeft className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setTickIdx((prev) => (prev + 1) % HERO_SPOTLIGHT_TICKS.length)}
                className="w-6 h-6 border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                aria-label="Next highlight"
              >
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-white/80">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: tickColor }}
              />
              <span>{currentTick.num}</span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tickIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              onClick={() => onOpenModal('school')}
              className="cursor-pointer group flex items-start gap-3.5"
            >
              <div className="w-16 h-16 shrink-0 border border-white/15 overflow-hidden bg-black hidden sm:block">
                <img
                  src={tickThumb}
                  alt={currentTick.title}
                  className="w-full h-full object-cover grayscale contrast-[1.1] group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="min-w-0">
                <div className="font-sans font-semibold text-base text-white mb-1 group-hover:underline">
                  {currentTick.title}
                </div>
                <p className="text-xs leading-relaxed text-white/70">{currentTick.copy}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
