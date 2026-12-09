import React from 'react';
import { NINE_DEPARTMENTS, STACKING_CARDS } from '../data/originData';
import { SITE_CONFIG } from '../config/siteConfig';

export default function StackingGovernance() {
  return (
    <section
      id="governance"
      className="relative scroll-mt-16 pb-32 md:pb-40 theme-transition"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
      }}
    >
      {/* Aldena Monochrome Infinite Logo / Department Marquee Strip */}
      <div
        className="py-7 border-y overflow-hidden"
        style={{
          borderColor: 'var(--border-dark)',
          backgroundColor: 'rgba(255,255,255,0.015)',
        }}
      >
        <div className="animate-marquee-slow flex items-center gap-12">
          {[...NINE_DEPARTMENTS, ...NINE_DEPARTMENTS].map((dept, i) => (
            <div key={`${dept}-${i}`} className="flex items-center gap-12 shrink-0">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 whitespace-nowrap">
                {dept}
              </span>
              <span
                className="w-1 h-1 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Aldena Sticky Stacking Editorial Deck with Side Anchor Labels */}
      <div className="relative max-w-[1380px] mx-auto px-5 md:px-10 pt-24">
        {/* Subtle Flanking Vertical Labels (Exact Aldena 00:08 detail) */}
        <div className="hidden xl:flex pointer-events-none justify-between sticky top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 z-0">
          <span>INSTITUTIONAL CHARTER</span>
          <span>100% STUDENT-OWNED IP</span>
        </div>

        {/* Stacking Crisp Print-Style Editorial Cards */}
        <div className="relative z-10 max-w-[780px] mx-auto space-y-10 xl:-mt-6">
          {STACKING_CARDS.map((card, idx) => {
            const stickyTop = 88 + idx * 24;
            return (
              <article
                key={card.id}
                className="sticky p-8 sm:p-11 md:p-12 shadow-[0_28px_80px_rgba(0,0,0,0.55)] border theme-transition"
                style={{
                  top: `${stickyTop}px`,
                  backgroundColor: 'var(--card-light)',
                  color: 'var(--text-on-light)',
                  borderColor: 'var(--border-light)',
                }}
              >
                {/* Top Index & Giant Serif Quotation Mark (Exact Aldena 00:07 layout) */}
                <div className="flex items-start justify-between mb-4">
                  <span
                    className="font-serif text-6xl leading-none select-none opacity-25"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    {card.index}
                  </span>
                </div>

                {/* Statement Quote */}
                <p className="font-sans font-medium text-xl sm:text-2xl md:text-[26px] leading-[1.32] tracking-[-0.02em] mb-8">
                  {card.quote}
                </p>

                {/* Structured Items or 9 Departments */}
                {card.items && (
                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y mb-7"
                    style={{ borderColor: 'var(--border-light)' }}
                  >
                    {card.items.map((item) => (
                      <div key={item.label}>
                        <div className="font-semibold text-xs uppercase tracking-wider mb-1">
                          {item.label}
                        </div>
                        <div
                          className="text-xs leading-relaxed"
                          style={{ color: 'var(--text-muted-light)' }}
                        >
                          {item.role}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {card.departments && (
                  <div
                    className="flex flex-wrap gap-2 py-6 border-y mb-7"
                    style={{ borderColor: 'var(--border-light)' }}
                  >
                    {card.departments.map((dept, dIdx) => (
                      <span
                        key={dept}
                        className="px-3 py-1.5 text-[11px] font-medium border flex items-center gap-1.5"
                        style={{ borderColor: 'var(--border-light)' }}
                      >
                        <span className="font-mono text-[9px]" style={{ color: 'var(--accent)' }}>
                          0{dIdx + 1}
                        </span>
                        <span>{dept}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Aldena Bottom Attribution Row (Name Left + Monogram Tile Right) */}
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="font-sans font-semibold text-sm">
                      {card.id === 'governance'
                        ? `${SITE_CONFIG.founder.name} · ${SITE_CONFIG.founder.role}`
                        : card.author}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted-light)' }}>
                      {card.role}
                    </div>
                  </div>
                  <div
                    className="w-14 h-14 flex items-center justify-center font-serif italic text-xl shrink-0"
                    style={{
                      backgroundColor: 'var(--bg-dark)',
                      color: 'var(--text-on-dark)',
                    }}
                  >
                    {card.monogram}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
