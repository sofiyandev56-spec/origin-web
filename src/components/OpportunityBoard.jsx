import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';

const CATEGORIES = ['All', 'National', 'Hackathons', 'Global', 'Girls in STEM'];

const OPPORTUNITIES = [
  {
    id: 'sih-junior',
    title: 'Smart India Hackathon — Junior Edition',
    category: 'Hackathons',
    eligibility: 'Classes 6–12 · School Teams',
    cost: 'Free',
    organiser: 'Ministry of Education Innovation Cell (MoE / AICTE)',
    window: 'Annual · Aug–Nov',
    summary: 'National hardware & software problem-solving challenge tackling real civic and industry statements.',
    url: 'https://www.sih.gov.in/',
  },
  {
    id: 'inspire-manak',
    title: 'INSPIRE Awards — MANAK',
    category: 'National',
    eligibility: 'Classes 6–10 · Ages 10–15',
    cost: 'Free (₹10,000 prototype grant for selected ideas)',
    organiser: 'DST, Govt. of India & NIF India',
    window: 'Annual · Jun–Sep',
    summary: 'Original science and societal innovation ideas nominated via school portals for district, state, and national showcases.',
    url: 'https://www.inspireawards-dst.gov.in/',
  },
  {
    id: 'atl-marathon',
    title: 'ATL Marathon — National Innovation Challenge',
    category: 'National',
    eligibility: 'School Students (ATL & Non-ATL Schools)',
    cost: 'Free',
    organiser: 'Atal Innovation Mission, NITI Aayog',
    window: 'Annual · Oct–Feb',
    summary: 'Student squads identify local community problems and ship functional prototypes across themes like climate, health, and education.',
    url: 'https://aim.gov.in/',
  },
  {
    id: 'iris-fair',
    title: 'IRIS National Science & Innovation Fair',
    category: 'National',
    eligibility: 'Classes 5–12 · Individual or 2-Student Teams',
    cost: 'Free',
    organiser: 'EXSTEMPLAR Education Linkers Foundation',
    window: 'Annual · Jul–Oct',
    summary: 'India’s premier research and engineering fair with progression pathway to the International Science & Engineering Fair (ISEF).',
    url: 'https://www.irisnationalfair.org/',
  },
  {
    id: 'technovation',
    title: 'Technovation Girls Global Challenge',
    category: 'Girls in STEM',
    eligibility: 'Girls Ages 8–18 · Teams of 1–5',
    cost: 'Free',
    organiser: 'Technovation Global',
    window: 'Annual · Oct–Apr',
    summary: '12-week global technology entrepreneurship programme where girls build real mobile or AI apps addressing UN SDG problems.',
    url: 'https://technovationchallenge.org/',
  },
  {
    id: 'imagine-cup-jr',
    title: 'Microsoft Imagine Cup Junior',
    category: 'Global',
    eligibility: 'Students Ages 5–18 · Educator-Led Teams',
    cost: 'Free',
    organiser: 'Microsoft Education',
    window: 'Annual · Jan–May',
    summary: 'Global AI-for-Good student challenge introducing responsible AI, sustainability, and accessibility concepts.',
    url: 'https://imaginecup.microsoft.com/',
  },
];

const CATEGORY_DOTS = {
  National: '#2563eb',
  Hackathons: '#e63926',
  Global: '#16a34a',
  'Girls in STEM': '#d97706',
};

export default function OpportunityBoard({ onOpenModal }) {
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All' ? OPPORTUNITIES : OPPORTUNITIES.filter((item) => item.category === filter);

  return (
    <section
      id="opportunities"
      className="relative scroll-mt-16 py-28 md:py-36 border-t theme-transition"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-on-dark)',
        borderColor: 'var(--border-dark)',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.24em] mb-3"
              style={{ color: 'var(--accent)' }}
            >
              SECTION 7H · CURATED OPPORTUNITY NOTICEBOARD
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-[62px] leading-[1.02] tracking-[-0.025em]">
              Verified pathways beyond campus walls.
            </h2>
            <p
              className="mt-4 text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--text-muted-dark)' }}
            >
              Opportunity shouldn’t depend on who you know. Every listing displays clear
              eligibility, organiser, cost, and official source — helping ORIGIN Club teams take
              tested projects further.
            </p>
          </div>

          {/* Crisp Minimal Monochrome Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              const dotColor = CATEGORY_DOTS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className="px-3.5 py-2 border font-mono text-[10px] uppercase tracking-[0.16em] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: active ? '#ffffff' : 'transparent',
                    color: active ? '#080808' : 'rgba(255,255,255,0.72)',
                    borderColor: active ? '#ffffff' : 'var(--border-dark)',
                  }}
                >
                  {dotColor && (
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Opportunity Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((opp) => (
              <motion.article
                key={opp.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="p-6 border flex flex-col justify-between group hover:border-white/30 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-dark)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.18em] mb-4">
                    <span className="inline-flex items-center gap-1.5 text-white/85">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: CATEGORY_DOTS[opp.category] || '#e63926' }}
                      />
                      <span>{opp.category}</span>
                    </span>
                    <span className="text-white/50">{opp.window}</span>
                  </div>

                  <h3 className="font-sans font-semibold text-lg sm:text-xl leading-snug mb-2.5 text-white">
                    {opp.title}
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--text-muted-dark)' }}
                  >
                    {opp.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                        Eligibility
                      </div>
                      <div className="text-white/85 mt-0.5">{opp.eligibility}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                        Cost
                      </div>
                      <div className="text-white/85 mt-0.5">{opp.cost}</div>
                    </div>
                  </div>
                  <div className="text-[11px]">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                      Organiser:{' '}
                    </span>
                    <span className="text-white/75">{opp.organiser}</span>
                  </div>

                  <a
                    href={opp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white group-hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span>Official Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Section 7H Honesty Notice + Submit an Opportunity CTA */}
        <div
          className="mt-8 p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            borderColor: 'var(--border-dark)',
            backgroundColor: 'rgba(255,255,255,0.02)',
          }}
        >
          <div className="flex items-start gap-3 text-xs leading-relaxed text-white/65 max-w-2xl">
            <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
            <span>
              Listings are curated from verified external organisers to broaden student access.
              ORIGIN is not affiliated with these programmes unless formally documented and never
              implies guaranteed selection or funding.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('contributor')}
            className="font-mono text-[10px] uppercase tracking-[0.18em] px-4 py-2.5 border border-white/20 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap self-start sm:self-center"
          >
            Suggest an Opportunity →
          </button>
        </div>
      </div>
    </section>
  );
}
