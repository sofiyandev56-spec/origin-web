import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { JOIN_TRACKS, FAQS } from '../data/originData';

export default function JoinAndFaq({ onOpenModal }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="join"
      className="relative scroll-mt-16 py-28 md:py-36 theme-transition"
      style={{
        backgroundColor: 'var(--bg-light)',
        color: 'var(--text-on-light)',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Aldena Editorial Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-sans font-semibold text-4xl sm:text-5xl md:text-[58px] tracking-[-0.035em] leading-[1.04]">
            Join the network.
          </h2>
          <p className="mt-4 text-sm sm:text-base" style={{ color: 'var(--text-muted-light)' }}>
            Three transparent pathways for school principals, student squads, and domain mentors
            to explore an ORIGIN Club pilot.
          </p>
        </div>

        {/* Aldena 3-Column Sharp Cards with Dark-Wash Curtain Hover (Video 3, 00:12-00:14) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-28">
          {JOIN_TRACKS.map((track) => (
            <article
              key={track.id}
              className="group relative cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/4.3] overflow-hidden mb-4 bg-black">
                <img
                  src={track.image}
                  alt={track.title}
                  className="w-full h-full object-cover grayscale contrast-[1.08] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />

                {/* Top-Left Clean Mono Stamp (Aldena exact — no multi-line pill wrapping!) */}
                <div className="absolute top-3.5 left-4 right-4 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-white drop-shadow sm:whitespace-nowrap md:whitespace-normal xl:whitespace-nowrap">
                  {track.category} <span className="mx-1.5 opacity-60">·</span> {track.meta}
                </div>

                {/* Hover Dark Wash Curtain + Rising Bottom Summary */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <p className="text-xs sm:text-sm leading-relaxed text-white/95 translate-y-3 group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300">
                    {track.hoverText}
                  </p>
                </div>
              </div>

              <h3 className="font-sans font-medium text-lg sm:text-xl leading-snug mb-2 group-hover:opacity-75 transition-opacity">
                {track.title}
              </h3>
              {/* One real button whose ::after stretches over the whole card */}
              <button
                type="button"
                onClick={() => onOpenModal(track.id)}
                aria-label={`${track.cta}: ${track.title}`}
                className="self-start text-left font-mono text-[10px] uppercase tracking-[0.18em] font-semibold whitespace-nowrap after:absolute after:inset-0 after:z-20 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#e63926]"
                style={{ color: 'var(--accent)' }}
              >
                {track.cta} →
              </button>
            </article>
          ))}
        </div>

        {/* Institutional Transparency FAQ */}
        <div
          className="pt-20 border-t grid grid-cols-1 lg:grid-cols-12 gap-12"
          style={{ borderColor: 'var(--border-light)' }}
        >
          <div className="lg:col-span-4">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.22em] mb-3"
              style={{ color: 'var(--accent)' }}
            >
              TRANSPARENCY & FAQ
            </div>
            <h3 className="font-serif text-4xl sm:text-5xl leading-[1.04] mb-4">
              Honest answers before you commit.
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted-light)' }}>
              Clear, transparent answers distinguishing our working pilot proposal from confirmed
              outcomes — zero hype, zero hidden commitments.
            </p>
          </div>

          <div className="lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="py-5 border-b"
                  style={{ borderColor: 'var(--border-light)' }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-sans font-medium text-base sm:text-lg">{item.q}</span>
                    <span
                      className="w-7 h-7 flex items-center justify-center shrink-0 transition-transform duration-300"
                      style={{
                        color: isOpen ? 'var(--accent)' : 'var(--text-on-light)',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      }}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="pt-3 pr-8 text-sm leading-relaxed"
                          style={{ color: 'var(--text-muted-light)' }}
                        >
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
