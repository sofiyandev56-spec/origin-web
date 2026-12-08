import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SPOTLIGHT_TICKS } from '../data/originData';

// =========================================================================
// INTERACTIVE PARTICLE-SHATTER SERIF WORDMARK (Exact Aldena Hero Effect!)
// Moving the mouse across "Origin Studio" disperses the serif letters into
// thousands of crisp organic dust particles that spring smoothly back home.
// =========================================================================
function ParticleWordmark({ text = 'Origin Studio' }) {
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
      radius: 105,
    };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(150, Math.floor(rect.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Offscreen rasterization of giant editorial serif wordmark
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');

      // Scale font cleanly to span edge-to-edge like Aldena Studio
      const fontSize = Math.min(height * 0.84, width * 0.165);
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#ffffff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `500 ${fontSize}px "Instrument Serif", "Cormorant Garamond", Georgia, serif`;
      octx.fillText(text, width / 2, height / 2 + fontSize * 0.04);

      const imgData = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 3 : 2;
      const nextParticles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imgData[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            nextParticles.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: step === 2 ? 1.85 : 2.5,
              alpha: alpha / 255,
              seed: Math.random() * Math.PI * 2,
            });
          }
        }
      }
      particles = nextParticles;
    };

    // Wait briefly for web fonts so Instrument Serif is guaranteed loaded before sampling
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
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };

    const onPointerLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    // Subtle initial ambient scatter pulse across the middle letters right after mount (so effect is visible immediately!)
    let introTime = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      introTime += dt;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Gentle ambient demo ripple across center letters for 1.6s after load if user hasn't hovered yet
      let fx = mouse.x;
      let fy = mouse.y;
      let fRadius = mouse.radius;
      let forceOn = mouse.active;

      if (!mouse.active && introTime > 0.9 && introTime < 2.8) {
        const t = (introTime - 0.9) / 1.9;
        fx = width * (0.28 + t * 0.44);
        fy = height * (0.56 + Math.sin(t * Math.PI * 2) * 0.08);
        fRadius = 78;
        forceOn = true;
      }

      ctx.fillStyle = '#ffffff';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (forceOn) {
          const dx = p.x - fx;
          const dy = p.y - fy;
          const distSq = dx * dx + dy * dy;
          const rSq = fRadius * fRadius;
          if (distSq < rSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / fRadius) * 16;
            const angle = Math.atan2(dy, dx) + Math.sin(p.seed + now * 0.004) * 0.55;
            p.vx += Math.cos(angle) * force * 0.45;
            p.vy += Math.sin(angle) * force * 0.45;
          }
        }

        // Elastic spring back to crisp serif home position
        const homeDx = p.ox - p.x;
        const homeDy = p.oy - p.y;
        p.vx += homeDx * 0.095;
        p.vy += homeDy * 0.095;
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        // Slight crisp white sparkle on displaced particles
        const disp = Math.abs(homeDx) + Math.abs(homeDy);
        ctx.globalAlpha = disp > 4 ? Math.min(1, p.alpha * 0.92) : p.alpha;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      // Draw crisp small cyan/accent dot right at pointer while scattering (exact Aldena detail!)
      if (mouse.active) {
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2);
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
  }, [text]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[140px] sm:h-[200px] md:h-[250px] lg:h-[290px] select-none"
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <h1 className="sr-only">{text}</h1>
    </div>
  );
}

export default function HeroAldena({ theme, onOpenModal }) {
  const [tickIdx, setTickIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickIdx((prev) => (prev + 1) % HERO_SPOTLIGHT_TICKS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentTick = HERO_SPOTLIGHT_TICKS[tickIdx];

  // Art-directed atmospheric hero glaze matching each of the 3 studio palettes
  const heroGlaze =
    theme === 'solar-chrome'
      ? 'linear-gradient(125deg, rgba(10,12,10,0.68) 0%, rgba(16,24,12,0.52) 48%, rgba(4,4,4,0.82) 100%)'
      : theme === 'corso-film'
      ? 'linear-gradient(125deg, rgba(44,34,26,0.52) 0%, rgba(47,82,65,0.44) 50%, rgba(22,20,18,0.72) 100%)'
      : 'linear-gradient(125deg, rgba(145,28,22,0.72) 0%, rgba(168,36,24,0.58) 45%, rgba(62,12,10,0.82) 100%)';

  return (
    <section
      id="top"
      className="relative h-screen min-h-[620px] w-full overflow-hidden flex flex-col justify-between text-white film-grain"
      style={{ backgroundColor: '#1a0908' }}
    >
      {/* Full-Bleed Editorial Hero Photography + Warm Vermilion / Theme Studio Glaze */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src="/images/hero-builders.png"
          alt="ORIGIN Student Builders"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm Crimson / Theme Editorial Color Wash (Exact Aldena Studio Mood!) */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{ background: heroGlaze }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30" />
      </div>

      {/* Top Spacer for Centered Minimal Aldena Navbar */}
      <div className="h-20 relative z-10" />

      {/* Centerpiece: Giant Edge-to-Edge Particle-Shattering "Origin Studio" Wordmark */}
      <div className="relative z-20 w-full max-w-[1520px] mx-auto px-3 sm:px-6 -mt-6 md:-mt-10">
        <ParticleWordmark text="Origin Studio" />
      </div>

      {/* Bottom Row: Left Editorial Subtitle + 3-Line Manifesto | Right Aldena 01/04 Cycling Card */}
      <div className="relative z-20 w-full max-w-[1460px] mx-auto px-6 md:px-12 pb-12 md:pb-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
        {/* Bottom-Left (Exact Aldena "Creative Agency" + 3-Line Mono Stack) */}
        <div className="space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] leading-none tracking-[-0.02em] text-white drop-shadow">
            Students × Builders
          </h2>
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] leading-[1.7] text-white/85">
            <div>EXECUTION OVER APPEARANCE.</div>
            <div>CONTINUITY OVER ONE-TIME EVENTS.</div>
            <div>BUILT FOR REAL SCHOOLS.</div>
          </div>
        </div>

        {/* Bottom-Right (Exact Aldena Dark 01/04 Cycling Card with ← → Arrows & Progress Bar) */}
        <div
          className="w-full max-w-[360px] p-5 sm:p-6 backdrop-blur-md border border-white/10 shadow-2xl"
          style={{ backgroundColor: 'rgba(12, 10, 10, 0.86)' }}
        >
          {/* Thin Top Progress Bar */}
          <div className="w-full h-[1px] bg-white/15 overflow-hidden mb-3.5">
            <motion.div
              key={tickIdx}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.5, ease: 'linear' }}
              style={{ transformOrigin: 'left', backgroundColor: '#ffffff' }}
              className="h-full w-full"
            />
          </div>

          {/* Controls Row: ← → Left, 01/04 Right */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 text-white/65">
              <button
                type="button"
                onClick={() =>
                  setTickIdx(
                    (prev) => (prev - 1 + HERO_SPOTLIGHT_TICKS.length) % HERO_SPOTLIGHT_TICKS.length
                  )
                }
                className="hover:text-white transition-colors"
                aria-label="Previous highlight"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTickIdx((prev) => (prev + 1) % HERO_SPOTLIGHT_TICKS.length)}
                className="hover:text-white transition-colors"
                aria-label="Next highlight"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">
              {currentTick.num}
            </span>
          </div>

          {/* Cycling Headline & Copy */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tickIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              onClick={() => onOpenModal('school')}
              className="cursor-pointer group"
            >
              <div className="font-sans font-semibold text-base sm:text-lg text-white mb-1.5 group-hover:underline">
                {currentTick.title}
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-white/70">
                {currentTick.copy}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
