import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MARQUEE_SHOWCASES } from '../data/originData';

function ShowcaseBand({ item, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const marqueeX = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ['4%', '-22%'] : ['-22%', '4%']
  );

  return (
    <div
      ref={ref}
      className="relative min-h-[92vh] w-full flex flex-col items-center justify-center py-24 overflow-hidden border-t border-white/10"
    >
      {/* Atmospheric Tinted Ambient Gradient + Subtle Blurred Layer (clean, zero broken img) */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-30"
        style={{ backgroundImage: `url(${item.image})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/80" />

      {/* Aldena Giant Running Serif Background Marquee Behind Card */}
      <motion.div
        style={{ x: marqueeX }}
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 whitespace-nowrap"
      >
        <span className="font-serif text-[19vw] md:text-[13.5vw] leading-none text-white/[0.19] tracking-[-0.025em]">
          {item.marquee.repeat(3)}
        </span>
      </motion.div>

      {/* Sharp Zero-Radius Editorial Foreground Frame (Exact Aldena 00:03-00:05 Look!) */}
      <div className="relative z-20 max-w-[540px] w-full mx-auto px-5">
        <div
          data-cursor="lens"
          className="relative aspect-[4/4.1] w-full overflow-hidden shadow-[0_32px_95px_rgba(0,0,0,0.7)] border border-white/15 bg-black"
        >
          <motion.img
            style={{ y: imgY }}
            src={item.image}
            alt={item.title}
            className="w-full h-[114%] -top-[7%] relative object-cover"
          />
        </div>

        {/* Minimalist Monochrome Caption Block Directly Underneath (Aldena exact) */}
        <div className="mt-5 text-white">
          <div className="flex items-baseline justify-between gap-4 mb-2">
            <h3 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
              {item.title}
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 shrink-0">
              {item.year}
            </span>
          </div>
          <p className="text-sm text-white/75 leading-relaxed mb-5">{item.subtitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
            {item.stats.map((s) => (
              <div key={s.k}>
                <div
                  className="font-mono text-[9px] uppercase tracking-[0.2em] mb-0.5"
                  style={{ color: 'var(--accent)' }}
                >
                  {s.k}
                </div>
                <div className="text-xs font-medium text-white/90">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarqueeShowcase() {
  return (
    <section id="showcase" className="relative scroll-mt-16 bg-black text-white">
      {MARQUEE_SHOWCASES.map((item, idx) => (
        <ShowcaseBand key={item.id} item={item} index={idx} />
      ))}
    </section>
  );
}
