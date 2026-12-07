import React from 'react';
import { ShieldCheck, Layers, Users } from 'lucide-react';
import { NINE_DEPARTMENTS, STACKING_CARDS } from '../data/originData';

const ICONS = [Users, Layers, ShieldCheck];

export default function StackingGovernance() {
  return (
    <section
      id="governance"
      className="relative pb-28 md:pb-36 theme-transition"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
      }}
    >
      {/* Aldena-Inspired Infinite Logo / Department Marquee Bar */}
      <div
        className="py-7 border-y overflow-hidden"
        style={{
          borderColor: 'var(--border-dark)',
          backgroundColor: 'rgba(255,255,255,0.02)',
        }}
      >
        <div className="animate-marquee-slow flex items-center gap-12">
          {[...NINE_DEPARTMENTS, ...NINE_DEPARTMENTS].map((dept, i) => (
            <div key={`${dept}-${i}`} className="flex items-center gap-12 shrink-0">
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-white/60 whitespace-nowrap">
                {dept}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Section Intro */}
      <div className="max-w-[1160px] mx-auto px-5 md:px-10 pt-24 pb-12 text-center">
        <div
          className="font-mono text-[11px] uppercase tracking-[0.22em] mb-3"
          style={{ color: 'var(--accent)' }}
        >
          ORGANISATIONAL ARCHITECTURE & SAFEGUARDS
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04]">
          Structured like an institution.{' '}
          <span className="italic opacity-75">Built for students.</span>
        </h2>
      </div>

      {/* Aldena-Inspired Sticky Stacking Editorial Cards */}
      <div className="max-w-[980px] mx-auto px-5 md:px-10 space-y-10">
        {STACKING_CARDS.map((card, idx) => {
          const Icon = ICONS[idx] || ShieldCheck;
          const stickyTop = 92 + idx * 24;

          return (
            <article
              key={card.id}
              className="sticky rounded-3xl p-7 sm:p-10 md:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.45)] border theme-transition"
              style={{
                top: `${stickyTop}px`,
                backgroundColor: 'var(--card-light)',
                color: 'var(--text-on-light)',
                borderColor: 'var(--border-light)',
              }}
            >
              {/* Card Top Meta */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <span
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--accent)' }}
                >
                  <Icon className="w-4 h-4" />
                  <span>{card.index}</span>
                </span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full border"
                  style={{
                    borderColor: 'var(--border-light)',
                    color: 'var(--text-muted-light)',
                  }}
                >
                  {card.tag}
                </span>
              </div>

              {/* Card Headline & Quote */}
              <h3 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">{card.title}</h3>
              <p
                className="text-base sm:text-lg leading-relaxed mb-8 max-w-3xl"
                style={{ color: 'var(--text-muted-light)' }}
              >
                “{card.quote}”
              </p>

              {/* Structured Details */}
              {card.items && (
                <div
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t"
                  style={{ borderColor: 'var(--border-light)' }}
                >
                  {card.items.map((item) => (
                    <div
                      key={item.label}
                      className="p-4 rounded-2xl border"
                      style={{
                        borderColor: 'var(--border-light)',
                        backgroundColor: 'rgba(11,19,36,0.03)',
                      }}
                    >
                      <div className="font-semibold text-sm mb-1">{item.label}</div>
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
                  className="flex flex-wrap gap-2.5 pt-6 border-t"
                  style={{ borderColor: 'var(--border-light)' }}
                >
                  {card.departments.map((dept, dIdx) => (
                    <span
                      key={dept}
                      className="px-3.5 py-2 rounded-full text-xs font-medium border flex items-center gap-2"
                      style={{
                        borderColor: 'var(--border-light)',
                        backgroundColor: 'rgba(11,19,36,0.03)',
                      }}
                    >
                      <span className="font-mono text-[10px]" style={{ color: 'var(--accent)' }}>
                        0{dIdx + 1}
                      </span>
                      <span>{dept}</span>
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
