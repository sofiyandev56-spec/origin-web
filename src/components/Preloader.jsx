import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 720;
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[140] bg-[#060606] text-[#f3efea] flex flex-col justify-between p-6 md:p-10"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
            <span>ORIGIN — STUDENTS × BUILDERS</span>
            <span>DELHI PILOT · v1.0</span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <span className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-[-0.03em] leading-none">
              Origin<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
            <span className="font-mono text-4xl sm:text-6xl font-light tracking-[-0.04em] tabular-nums">
              {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="w-full h-[1px] bg-white/10 overflow-hidden">
            <div
              className="h-full transition-all duration-75"
              style={{
                width: `${count}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
