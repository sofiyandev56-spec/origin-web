import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { JOIN_TRACKS, FAQS } from '../data/originData';

// Home: the three ways in. Each whole card is one button.
export function JoinCards({ onOpenModal }) {
  return (
    <section id="join" className="relative scroll-mt-20 bg-black text-white py-16 sm:py-24 md:py-36">
      <div className="max-w-[1240px] mx-auto px-5 md:px-10">
        <div className="max-w-[720px] mb-10 sm:mb-12 md:mb-16">
          <h2 className="t-section">Join the network.</h2>
          <p className="t-lead mt-5 text-white/65">Three ways in: for schools, for students and for mentors.</p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {JOIN_TRACKS.map((track) => (
            <li key={track.id}>
              <button
                type="button"
                onClick={() => onOpenModal(track.id)}
                className="group w-full h-full flex flex-col text-left rounded-card bg-graphite overflow-hidden transition-transform duration-300 ease-apple-out active:scale-[0.98]"
              >
                <span className="block relative aspect-[16/10] overflow-hidden">
                  <img
                    src={track.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-[filter,transform] duration-700 ease-apple-out"
                  />
                </span>
                <span className="flex-1 flex flex-col p-6">
                  <span className="text-[14px] text-white/55">{track.category}</span>
                  <span className="mt-1.5 font-display font-bold text-[22px] leading-tight tracking-[-0.025em]">
                    {track.title}
                  </span>
                  <span className="mt-3 text-[15px] leading-relaxed text-white/70 flex-1">{track.blurb}</span>
                  <span className="mt-6 btn btn-sm btn-white self-start pointer-events-none">{track.cta}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// About page: questions and answers, one open at a time
export function Faq() {
  const [openFaq, setOpenFaq] = useState(-1);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="relative scroll-mt-20 bg-black text-white py-16 sm:py-24 md:py-36">
      <div className="max-w-[1240px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display font-bold text-[32px] sm:text-[40px] leading-[1.05] tracking-[-0.035em]">
              Honest answers before you commit.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/60">
              What is a working proposal today, and what is confirmed.
            </p>
          </div>

          <ul className="lg:col-span-8 border-t border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <li key={item.q} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full min-h-[60px] py-4 flex items-center justify-between gap-4 text-left rounded-[12px]"
                  >
                    <span className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em]">{item.q}</span>
                    <Plus
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45 text-accent' : 'text-white/60'}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-[16px] leading-relaxed text-white/70">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
