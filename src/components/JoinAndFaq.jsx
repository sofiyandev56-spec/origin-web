import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { JOIN_TRACKS, FAQS } from '../data/originData';

export default function JoinAndFaq({ onOpenModal }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="join"
      className="relative py-28 md:py-36 theme-transition"
      style={{
        backgroundColor: 'var(--bg-light)',
        color: 'var(--text-on-light)',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Aldena-Inspired 3-Column Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div
            className="font-mono text-[11px] uppercase tracking-[0.22em] mb-3"
            style={{ color: 'var(--accent)' }}
          >
            GET INVOLVED
          </div>
          <h2 className="font-sans font-semibold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em]">
            Build with Origin.
          </h2>
          <p className="mt-4 text-sm sm:text-base" style={{ color: 'var(--text-muted-light)' }}>
            Whether you lead a school, want to start an E-Cell on your campus, or bring engineering
            and founder mentorship — pick your path below.
          </p>
        </div>

        {/* 3-Column Hover-Reveal Editorial Cards (Aldena Studio Signature) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-28">
          {JOIN_TRACKS.map((track) => (
            <motion.article
              key={track.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onOpenModal(track.id)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden mb-5 bg-slate-900 shadow-lg">
                <img
                  src={track.image}
                  alt={track.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Top Metadata Strip */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/95">
                  <span className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md">
                    {track.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md">
                    {track.meta}
                  </span>
                </div>

                {/* Hover Slide-Up Glassmorphic Summary Overlay (Aldena Signature) */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-between p-6 text-white">
                  <div />
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-300 scale-75 group-hover:scale-100 shadow-xl"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                  <p className="text-xs sm:text-sm text-center leading-relaxed text-white/95 translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    {track.hoverText}
                  </p>
                </div>
              </div>

              <h3 className="font-sans font-semibold text-xl sm:text-2xl leading-snug mb-2 group-hover:opacity-80 transition-opacity">
                {track.title}
              </h3>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                <span>{track.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.article>
          ))}
        </div>

        {/* Clean Institutional FAQ Section */}
        <div
          className="pt-20 border-t grid grid-cols-1 lg:grid-cols-12 gap-12"
          style={{ borderColor: 'var(--border-light)' }}
        >
          <div className="lg:col-span-4">
            <div
              className="font-mono text-[11px] uppercase tracking-[0.22em] mb-3"
              style={{ color: 'var(--accent)' }}
            >
              TRANSPARENCY & FAQ
            </div>
            <h3 className="font-serif text-4xl sm:text-5xl leading-tight mb-4">
              Honest answers before you commit.
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted-light)' }}>
              Every claim on this site aligns with ORIGIN’s Institutional Framework & Readiness
              Charter — distinguishing active plans from completed results.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y" style={{ borderColor: 'var(--border-light)' }}>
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
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{
                        backgroundColor: isOpen ? 'var(--accent)' : 'rgba(11,19,36,0.06)',
                        color: isOpen ? 'var(--accent-ink)' : 'var(--text-on-light)',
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
                          className="pt-3 pr-10 text-sm sm:text-[15px] leading-relaxed"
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
