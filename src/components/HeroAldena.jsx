import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FileDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const CANVAS_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, "Segoe UI", sans-serif';

// =========================================================================
// PARTICLE ORIGIN LOGO
// Rasterises the slashed-O mark and "RIGIN" into particles that scatter
// around the pointer and spring back. Runs only while on screen, and draws
// once, still, when the visitor asks for reduced motion.
// =========================================================================
function ParticleOriginLogo({ reduce }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    let particles = [];
    let rafId = 0;
    let running = false;
    let visible = true;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999, active: false, radius: 122 };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');

      const markSize = Math.min(height * 0.86, width * 0.19);
      const fontSize = markSize * 0.7;
      const letterGap = fontSize * 0.3;
      const letters = ['R', 'I', 'G', 'I', 'N'];

      octx.font = `700 ${fontSize}px ${CANVAS_FONT}`;
      const letterWidths = letters.map((ch) => octx.measureText(ch).width);
      const textTotalW = letterWidths.reduce((a, b) => a + b, 0) + letterGap * (letters.length - 1);
      const gapAfterMark = markSize * 0.22;
      const totalW = markSize + gapAfterMark + textTotalW;
      const startX = (width - totalW) / 2;
      const centerY = height / 2;

      // Slashed-O mark
      const cx = startX + markSize / 2;
      const cy = centerY;
      const r = markSize * 0.32;
      const strokeW = markSize * 0.12;
      octx.save();
      octx.strokeStyle = '#ffffff';
      octx.lineWidth = strokeW;
      octx.beginPath();
      octx.arc(cx, cy, r, 0, Math.PI * 2);
      octx.stroke();
      octx.globalCompositeOperation = 'destination-out';
      octx.lineWidth = strokeW * 1.15;
      octx.beginPath();
      octx.moveTo(cx - markSize * 0.45, cy + markSize * 0.45);
      octx.lineTo(cx + markSize * 0.45, cy - markSize * 0.45);
      octx.stroke();
      octx.globalCompositeOperation = 'source-over';
      octx.fillStyle = '#fff5f4'; // blade pixels are tagged by their blue channel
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

      // "RIGIN"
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
      const next = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const alpha = imgData[idx + 3];
          if (alpha > 110) {
            const scatter = reduce ? 0 : Math.random() * 26 - 13;
            next.push({
              ox: x,
              oy: y,
              x: x + scatter,
              y: y + scatter * 0.6,
              vx: 0,
              vy: 0,
              size: step === 2 ? 1.95 : 2.5,
              alpha: alpha / 255,
              seed: Math.random() * Math.PI * 2,
              isBlade: imgData[idx + 2] < 248,
            });
          }
        }
      }
      particles = next;
    };

    const drawStill = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ffffff';
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.ox, p.oy, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    };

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

      // The one moving thing: a slow sweep across the mark while the pointer is away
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
          if (distSq < fRadius * fRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / fRadius) * 18;
            const angle = Math.atan2(dy, dx) + Math.sin(p.seed + now * 0.005) * 0.6;
            p.vx += Math.cos(angle) * force * 0.48;
            p.vy += Math.sin(angle) * force * 0.48;
          }
        }
        const homeDx = p.ox - p.x;
        const homeDy = p.oy - p.y;
        p.vx = (p.vx + homeDx * 0.095) * 0.8;
        p.vy = (p.vy + homeDy * 0.095) * 0.8;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.abs(homeDx) + Math.abs(homeDy);
        if (disp > 11 && (p.isBlade || (i & 7) === 0)) {
          ctx.fillStyle = '#e63926';
          ctx.globalAlpha = Math.min(1, p.alpha * 0.96);
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = disp > 4 ? Math.min(1, p.alpha * 0.92) : p.alpha;
        }
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (reduce || running || !visible || document.hidden) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const rebuild = () => {
      buildParticles();
      if (reduce) drawStill();
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        rebuild();
        start();
      });
    } else {
      rebuild();
      start();
    }

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(rebuild, 120);
    };
    window.addEventListener('resize', onResize);

    // Pause when off screen or in a background tab (plan item 14)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(container);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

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
    if (!reduce) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      stop();
      io.disconnect();
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reduce]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[140px] sm:h-[200px] md:h-[250px] lg:h-[300px] xl:h-[330px] select-none"
    >
      <canvas ref={canvasRef} style={{ touchAction: 'pan-y' }} className="block w-full h-full" />
    </div>
  );
}

export default function HeroAldena({ onOpenModal }) {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col bg-black text-white"
    >
      {/* Photograph, dimmed, lit by one key light from the top left */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/photos/hero.webp"
          alt=""
          className="w-full h-full object-cover object-center grayscale brightness-[0.34] contrast-[1.1]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 16% 0%, rgba(255,255,255,0.13) 0%, rgba(0,0,0,0) 55%), linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 72%, #000 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-12 sm:pt-28 sm:pb-24 md:pb-28">
        <div className="w-full max-w-[1320px]">
          <ParticleOriginLogo reduce={reduce} />
        </div>

        <div className="mt-6 sm:mt-8 md:mt-10 max-w-[720px] text-center">
          <h1 className="font-display font-bold text-[28px] sm:text-[36px] md:text-[44px] leading-[1.05] tracking-[-0.035em] text-balance">
            <span className="sr-only">ORIGIN: </span>
            Youth entrepreneurship and innovation network
          </h1>
          <p className="t-lead mt-3 sm:mt-4 text-white/70 max-w-[560px] mx-auto">
            School students turn real-world problems into tested projects, through ORIGIN Clubs run
            with their school.
          </p>
        </div>

        {/* One glass dock holds the primary action */}
        <div className="glass-bar glass-prism mt-6 sm:mt-9 p-1.5 rounded-[30px] sm:rounded-full flex flex-col sm:flex-row items-stretch gap-1.5 w-full max-w-[340px] sm:w-auto sm:max-w-none">
          <button type="button" onClick={() => onOpenModal('school')} className="btn btn-lg btn-accent">
            Start an ORIGIN Club
          </button>
          <a
            href={SITE_CONFIG.principalBriefPdfPath}
            download="ORIGIN_Principal_Summary.pdf"
            aria-label="Download the two-page principal brief (PDF)"
            className="btn btn-lg well text-white hover:bg-white/15"
          >
            <FileDown />
            Principal brief
          </a>
        </div>

        <div className="md:hidden mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-white/55 text-center">
          <span>8-stage pathway</span>
          <span>100% student IP</span>
        </div>
      </div>

      {/* Facts pinned to the corners */}
      <div className="hidden md:flex absolute z-10 bottom-7 inset-x-8 lg:inset-x-12 justify-between text-[13px] text-white/55">
        <span>An 8-stage pathway, from problem to venture</span>
        <span>Students keep 100% of their work</span>
      </div>
    </section>
  );
}
