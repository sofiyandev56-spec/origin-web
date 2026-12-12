import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// The top of every page other than home: the page's name and one line on
// what it holds, on black like the hiring page. `width` matches the section
// below, so their left edges line up.
export default function PageHeader({ title, lead, width = 'max-w-[1240px]' }) {
  const reduce = useReducedMotion();
  return (
    <header className="relative bg-black text-white pt-24 sm:pt-32 md:pt-40">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        className={`${width} mx-auto px-5 md:px-10`}
      >
        <div className="pb-8 sm:pb-10 md:pb-12 border-b border-white/15">
          {/* tabIndex -1: the router moves focus here after a change of page */}
          <h1 tabIndex={-1} className="t-display text-[42px] sm:text-[72px] md:text-[96px] text-balance">
            {title}
          </h1>
          <p className="t-lead mt-4 sm:mt-5 md:mt-6 max-w-[640px] text-white/70">{lead}</p>
        </div>
      </motion.div>
    </header>
  );
}
