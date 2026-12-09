import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Info, Calendar } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Upcoming 2027',
  'National (India)',
  'Global',
  'Girls in STEM',
];

// Verified Real Youth Innovation Programmes & Upcoming 2026–2027 Deadlines
// Section 7H Standard: Every listing cites verified eligibility, cost, organiser & official source.
const OPPORTUNITIES = [
  {
    id: 'conrad-challenge',
    title: 'The Conrad Challenge (2026–2027)',
    category: 'Global',
    upcoming2027: true,
    statusLabel: 'DEADLINE · JAN 7, 2027',
    statusColor: '#e63926',
    eligibility: 'Ages 13–18 · Teams of 2–5 Students',
    cost: 'Activation stage fee (waivers available)',
    organiser: 'Conrad Foundation & Space Center Houston',
    window: 'Plan Due Jan 7, 2027 · Summit Apr 21–24, 2027',
    summary:
      'Global STEM & entrepreneurship challenge tackling aerospace, cyber-tech, energy, health, and sustainability with real business plans and prototypes.',
    url: 'https://www.conradchallenge.org/',
  },
  {
    id: 'diamond-challenge',
    title: 'Diamond Challenge — High School Entrepreneurship',
    category: 'Global',
    upcoming2027: true,
    statusLabel: 'DEADLINE · JAN 14, 2027',
    statusColor: '#e63926',
    eligibility: 'High School Students (Ages 14–18) · Teams of 2–4',
    cost: 'Free',
    organiser: 'Horn Entrepreneurship, University of Delaware',
    window: 'Submit by Jan 14, 2027 · Finals Apr 29–30, 2027',
    summary:
      'Premier global high school business & social innovation competition offering written pitch feedback, virtual semifinals, and Limitless World Summit finals.',
    url: 'https://diamondchallenge.org/',
  },
  {
    id: 'blue-ocean-pitch',
    title: 'Blue Ocean Student Entrepreneur Competition',
    category: 'Global',
    upcoming2027: true,
    statusLabel: 'DEADLINE · FEB 21, 2027',
    statusColor: '#d97706',
    eligibility: 'High School / Grades 9–12 · Individual or Teams up to 5',
    cost: 'Free',
    organiser: 'Blue Ocean Student Entrepreneur Competition',
    window: 'Video Pitch Due Feb 21, 2027 · Winners May 13, 2027',
    summary:
      'Fully virtual global pitch competition focused on value innovation — includes a free mini-course and a 3–5 minute video pitch reviewed by experienced entrepreneurs.',
    url: 'https://blueoceancompetition.org/',
  },
  {
    id: 'technovation-girls',
    title: 'Technovation Girls Global Challenge (2026–2027)',
    category: 'Girls in STEM',
    upcoming2027: true,
    statusLabel: 'REG. CLOSES · MAR 11, 2027',
    statusColor: '#16a34a',
    eligibility: 'Girls Ages 8–18 · Teams of 1–5',
    cost: 'Free',
    organiser: 'Technovation Global',
    window: 'Register by Mar 11, 2027 · Submit May 5, 2027',
    summary:
      '12-week global tech entrepreneurship programme where girls build real mobile or AI applications addressing local community problems aligned with UN SDGs.',
    url: 'https://technovationchallenge.org/',
  },
  {
    id: 'atl-marathon',
    title: 'ATL Marathon — National Innovation Challenge',
    category: 'National (India)',
    upcoming2027: true,
    statusLabel: 'ANNUAL CYCLE · AIM',
    statusColor: '#2563eb',
    eligibility: 'Classes 6–12 · ATL & Non-ATL Schools',
    cost: 'Free',
    organiser: 'Atal Innovation Mission, NITI Aayog',
    window: 'Annual National Cycle · Check AIM / MyGov Portal',
    summary:
      'Flagship national innovation challenge where student squads identify local community problems and build working prototypes or MVPs, with top teams earning Student Innovator Internships.',
    url: 'https://aim.gov.in/',
  },
  {
    id: 'inspire-manak',
    title: 'INSPIRE Awards — MANAK',
    category: 'National (India)',
    upcoming2027: false,
    statusLabel: 'ANNUAL · SUMMER–FALL',
    statusColor: '#2563eb',
    eligibility: 'Classes 6–12 · Ages 10–17 (School-Nominated)',
    cost: 'Free (₹10,000 DBT prototype grant for selected ideas)',
    organiser: 'Dept. of Science & Technology (DST) & NIF India',
    window: 'Annual School Nomination Window',
    summary:
      'Original science and societal innovation ideas nominated via school portals for district, state, and national exhibitions with direct prototype support.',
    url: 'https://inspireawards-dst.gov.in/',
  },
  {
    id: 'iris-fair',
    title: 'IRIS National Science & Engineering Fair',
    category: 'National (India)',
    upcoming2027: false,
    statusLabel: 'ANNUAL · ISEF FEEDER',
    statusColor: '#2563eb',
    eligibility: 'Classes 5–12 · Individual or 2-Student Teams',
    cost: 'Free',
    organiser: 'EXSTEMPLAR Education Linkers Foundation',
    window: 'Annual Research Cycle · Check Official Portal',
    summary:
      'India’s official pre-college STEM research competition serving as the national feeder selecting Team India for the Regeneron International Science & Engineering Fair (ISEF).',
    url: 'https://www.irisnationalfair.org/',
  },
  {
    id: 'sih-junior',
    title: 'Smart India Hackathon — Junior Edition',
    category: 'National (India)',
    upcoming2027: false,
    statusLabel: 'ANNUAL · NATIONAL',
    statusColor: '#2563eb',
    eligibility: 'Classes 6–12 · School Teams',
    cost: 'Free',
    organiser: 'Ministry of Education Innovation Cell (MIC) & AICTE',
    window: 'Annual National Hackathon Cycle',
    summary:
      'Nationwide hardware and software innovation challenge inviting school teams to design practical prototypes addressing real ministry and civic problem statements.',
    url: 'https://www.sih.gov.in/',
  },
  {
    id: 'eureka-junior',
    title: 'Eureka! Junior — IIT Bombay E-Cell',
    category: 'National (India)',
    upcoming2027: false,
    statusLabel: 'ANNUAL · JUL–DEC',
    statusColor: '#2563eb',
    eligibility: 'Classes 6–12 · School Students Across India',
    cost: 'Free',
    organiser: 'Entrepreneurship Cell (E-Cell), IIT Bombay',
    window: 'Annual Cycle · Opens Mid-Summer (Finals Dec)',
    summary:
      'One of Asia’s largest school business-model and entrepreneurship competitions featuring workshops, mentorship, and an offline national finale at IIT Bombay.',
    url: 'https://www.ecell.in/eurekajunior/',
  },
];

const UPCOMING_TIMELINE = [
  {
    date: 'JAN 7, 2027',
    event: 'Conrad Challenge',
    action: 'Innovation & Business Plan Due',
    dot: '#e63926',
    url: 'https://www.conradchallenge.org/',
  },
  {
    date: 'JAN 14, 2027',
    event: 'Diamond Challenge',
    action: 'High School Pitch Submission Closes',
    dot: '#e63926',
    url: 'https://diamondchallenge.org/',
  },
  {
    date: 'FEB 21, 2027',
    event: 'Blue Ocean Pitch',
    action: 'Virtual Video Pitch Deadline',
    dot: '#d97706',
    url: 'https://blueoceancompetition.org/',
  },
  {
    date: 'MAR 11, 2027',
    event: 'Technovation Girls',
    action: 'Team Registration Closes (Submit May 5)',
    dot: '#16a34a',
    url: 'https://technovationchallenge.org/',
  },
];

const CATEGORY_DOTS = {
  'Upcoming 2027': '#e63926',
  'National (India)': '#2563eb',
  Global: '#16a34a',
  'Girls in STEM': '#d97706',
};

export default function OpportunityBoard({ onOpenModal }) {
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All'
      ? OPPORTUNITIES
      : filter === 'Upcoming 2027'
      ? OPPORTUNITIES.filter((item) => item.upcoming2027)
      : OPPORTUNITIES.filter((item) => item.category === filter);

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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.24em] mb-3"
              style={{ color: 'var(--accent)' }}
            >
              CURATED OPPORTUNITY NOTICEBOARD · REAL 2027 EVENTS
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-[62px] leading-[1.02] tracking-[-0.025em]">
              Verified pathways &amp; upcoming real events.
            </h2>
            <p
              className="mt-4 text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--text-muted-dark)' }}
            >
              Opportunity shouldn’t depend on who you know. Every listing cites verified
              eligibility, organiser, cost, and the official portal so ORIGIN Club squads can
              prepare for real national and global deadlines.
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

        {/* Verified Upcoming Early-2027 Deadlines Strip */}
        <div
          className="mb-10 border p-5 sm:p-6"
          style={{
            borderColor: 'var(--border-dark)',
            backgroundColor: 'rgba(255,255,255,0.02)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
              <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>VERIFIED UPCOMING DEADLINES · EARLY 2027 CYCLE</span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
              ALWAYS CONFIRM EXACT CUT-OFF TIMES ON OFFICIAL PORTALS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {UPCOMING_TIMELINE.map((ev) => (
              <a
                key={ev.event}
                href={ev.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 border border-white/10 hover:border-white/35 bg-[#0b0b0b] transition-colors group"
              >
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] mb-1.5">
                  <span className="inline-flex items-center gap-1.5 text-white/90">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: ev.dot }}
                    />
                    <span>{ev.date}</span>
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-white/40 group-hover:text-white transition-colors" />
                </div>
                <div className="font-sans font-semibold text-sm text-white group-hover:underline">
                  {ev.event}
                </div>
                <div className="text-[11px] text-white/60 mt-0.5">{ev.action}</div>
              </a>
            ))}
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
                        style={{ backgroundColor: opp.statusColor }}
                      />
                      <span>{opp.statusLabel}</span>
                    </span>
                    <span className="text-white/45">{opp.category}</span>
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
                      Timeline:{' '}
                    </span>
                    <span className="text-white/80">{opp.window}</span>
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
                    <span>Official Portal</span>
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
