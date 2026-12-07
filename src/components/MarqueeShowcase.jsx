import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MARQUEE_SHOWCASES } from '../data/originData';

function ShowcaseBand({ item, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const marqueeX = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ['0%', '-18%'] : ['-18%', '0%']
  );

  return (
    <div
      ref={ref}
      className="relative min-h-[92vh] w-full flex flex-col items-center justify-center py-24 overflow-hidden border-t"
      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
    >
      {/* Blurred Atmospheric Full-Bleed Backdrop (Aldena Signature) */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover scale-110 blur-2xl opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />
      </div>

      {/* Giant Running Serif Background Marquee Behind Card */}
      <motion.div
        style={{ x: marqueeX }}
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 whitespace-nowrap"
      >
        <span className="font-serif text-[18vw] md:text-[13vw] leading-none text-white/[0.18] tracking-[-0.02em]">
          {item.marquee.repeat(3)}
        </span>
      </motion.div>

      {/* Sharp Centered Foreground Card + Editorial Caption Below */}
      <div className="relative z-20 max-w-xl w-full mx-auto px-5">
        <div className="relative aspect-[4/4.2] w-full rounded-2xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)] border border-white/15 bg-black">
          <motion.img
            style={{ y: imgY }}
            src={item.image}
            alt={item.title}
            className="w-full h-[116%] -top-[8%] relative object-cover"
          />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-[0.18em] text-white/90">
            {item.label}
          </div>
          <div
            className="absolute top-4 right-4 px-3 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {item.year}
          </div>
        </div>

        {/* Crisp Editorial Footer Below Card (Aldena layout) */}
        <div className="mt-6 text-white">
          <div className="flex items-baseline justify-between gap-4 mb-2">
            <h3 className="font-serif text-3xl sm:text-4xl leading-tight">{item.title}</h3>
            <span className="font-mono text-xs text-white/60 shrink-0">0{index + 1}</span>
          </div>
          <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed mb-5">
            {item.subtitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/15">
            {item.stats.map((s) => (
              <div key={s.k}>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.16em] mb-0.5"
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
    <section id="showcase" className="relative bg-black text-white">
      {MARQUEE_SHOWCASES.map((item, idx) => (
        <ShowcaseBand key={item.id} item={item} index={idx} />
      ))}
    </section>
  );
}
