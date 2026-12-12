import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CalendarPlus, ChevronRight, Search } from 'lucide-react';
import Sheet, { SheetFacts } from './Sheet';
import { deadlineCalendar, downloadCalendar } from '../lib/calendarFile';

// Listings from external organisers, checked against each organiser's own site on
// 11 December 2026. State only what that site says: write "Not stated" rather than guess.
// `deadline` is an ISO date (end of that day, local time); listings without one
// run on an annual cycle described by `when`. `entryClosed` marks a cycle new teams
// can no longer join, so it is not listed as upcoming.
const OPPORTUNITIES = [
  {
    id: 'conrad-challenge',
    title: 'The Conrad Challenge (2026–2027)',
    category: 'Global',
    deadline: '2027-01-07',
    deadlineLabel: 'Entered teams submit by',
    entryClosed: true,
    eligibility: 'Ages 13–18, teams of 2–5 with an adult coach. New teams could enter until Oct 29, 2026',
    cost: 'Entry stage free. $499 per team to submit by Jan 7. Financial aid applications closed Dec 3, 2026',
    organiser: 'Conrad Foundation & Space Center Houston',
    window: 'Entry closed Oct 29, 2026. Entered teams submit by Jan 7, 2027 (US Central). Summit Apr 21–24, 2027',
    summary:
      'Global STEM & entrepreneurship challenge tackling aerospace, cyber-tech, energy, health, and sustainability with real business plans and prototypes.',
    url: 'https://conrad.spacecenter.org/',
  },
  {
    id: 'diamond-challenge',
    title: 'Diamond Challenge: high school entrepreneurship',
    category: 'Global',
    deadline: '2027-01-14',
    deadlineLabel: 'Submissions close',
    eligibility: 'High school students (ages 14–18), teams of 2–4',
    cost: 'Free',
    organiser: 'Horn Entrepreneurship, University of Delaware',
    window: 'Submit by Jan 14, 2027. Finals Apr 29–30, 2027',
    summary:
      'Premier global high school business & social innovation competition offering a written submission round, a live or virtual pitch round, and Limitless World Summit finals.',
    url: 'https://diamondchallenge.org/',
  },
  {
    id: 'blue-ocean-pitch',
    title: 'Blue Ocean Student Entrepreneur Competition',
    category: 'Global',
    deadline: '2027-02-21',
    deadlineLabel: 'Video pitch due',
    eligibility: 'High school / grades 9–12, individuals or teams up to 5',
    cost: 'Free',
    organiser: 'Blue Ocean Student Entrepreneur Competition',
    window: 'Video pitch due Feb 21, 2027. Winners May 13, 2027',
    summary:
      'Fully virtual global pitch competition focused on value innovation — includes a free mini-course and a video pitch of up to 5 minutes, reviewed by experienced entrepreneurs.',
    url: 'https://blueoceancompetition.org/',
  },
  {
    id: 'technovation-girls',
    title: 'Technovation Challenge (2026–2027)',
    category: 'Girls in STEM',
    deadline: '2027-03-11',
    deadlineLabel: 'Registration closes',
    eligibility: 'Ages 8–18, teams of 1–5. Girls Track, and a co-ed track new for 2027',
    cost: 'Free',
    organiser: 'Technovation Global',
    window: 'Register by Mar 11, 2027. Submit May 5, 2027',
    summary:
      'Global tech entrepreneurship programme where teams build an app or AI tool for a problem in their community. It has a Girls Track and, from 2027, a co-ed track.',
    url: 'https://technovationchallenge.org/',
  },
  {
    id: 'atl-marathon',
    title: 'ATL Marathon: national innovation challenge',
    category: 'National (India)',
    when: 'No new cycle announced yet',
    eligibility: 'Classes 6–12, schools across India',
    cost: 'Not stated by the organiser',
    organiser: 'Atal Innovation Mission, NITI Aayog',
    window: 'The last cycle shown is 2024–25. Check the AIM portal for the next one',
    summary:
      'Flagship national innovation challenge where student squads identify local community problems and build working prototypes or MVPs, with top teams earning Student Innovator Internships.',
    url: 'https://aim.gov.in/',
  },
  {
    id: 'inspire-manak',
    title: 'INSPIRE Awards: MANAK',
    category: 'National (India)',
    when: 'Annual. 2026–27 nominations closed',
    eligibility: 'Classes 6–12, nominated by the school (Classes 11–12: Science stream only)',
    cost: 'No fee published. ₹10,000 award for shortlisted ideas',
    organiser: 'Dept. of Science & Technology (DST) & NIF India',
    window: '2026–27 nominations are closed. Schools nominate once a year',
    summary:
      'Original science and societal innovation ideas nominated via school portals for district, state, and national exhibitions with direct prototype support.',
    url: 'https://inspireawards-dst.gov.in/',
  },
  {
    id: 'iris-fair',
    title: 'IRIS National Science & Engineering Fair',
    category: 'National (India)',
    when: 'Annual, ISEF feeder',
    eligibility: 'Classes 5–12, individuals or teams of two',
    cost: '₹5,000 plus tax per project. Fee waiver for economically weaker sections (EWS)',
    organiser: 'EXSTEMPLAR Education Linkers Foundation',
    window: '2026–27 submissions closed Oct 13, 2026. Runs yearly',
    summary:
      'National pre-college STEM research fair, affiliated with ISEF. Top performers are selected as Team India for the Regeneron International Science & Engineering Fair.',
    url: 'https://www.irisnationalfair.org/',
  },
  {
    id: 'eureka-junior',
    title: 'Eureka! Junior: IIT Bombay E-Cell',
    category: 'National (India)',
    when: 'Annual cycle',
    eligibility: 'Classes 6–12, solo or teams of up to 3',
    cost: 'Not stated by the organiser',
    organiser: 'Entrepreneurship Cell (E-Cell), IIT Bombay',
    window: 'Runs yearly. Check the official site for the next dates',
    summary:
      'National business-model competition for school students, with entrepreneurship training, mentoring for shortlisted teams and a final round.',
    url: 'https://www.ecell.in/eurekajunior/',
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'india', label: 'India' },
  { id: 'global', label: 'Global' },
  { id: 'girls', label: 'Girls in STEM' },
];

const DAY = 86400000;
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Status from today's date, so a passed deadline never reads as upcoming
function statusOf(opp, now) {
  if (!opp.deadline) return { kind: 'annual', upcoming: Boolean(opp.upcoming) };
  const [y, m, d] = opp.deadline.split('-').map(Number);
  const end = new Date(y, m - 1, d, 23, 59, 59);
  if (end < now) return { kind: 'passed', upcoming: false, date: end };
  // Whole calendar days from today to the deadline day (0 on the day itself)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysLeft = Math.round((new Date(y, m - 1, d) - today) / DAY);
  return { kind: 'open', upcoming: !opp.entryClosed, date: end, daysLeft };
}

// Lower case, with every dash typed or printed the same, so "14-18" finds "14–18"
const plain = (text) => text.toLowerCase().replace(/[–—]/g, '-');

// Every word typed must appear in the name, organiser or eligibility text
function matches(opp, query) {
  const haystack = plain(`${opp.title} ${opp.organiser} ${opp.eligibility}`);
  return plain(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

function addToCalendar(opp) {
  const what = `${opp.deadlineLabel} ${dateFormat.format(statusOf(opp, new Date()).date)}.`;
  const closed = opp.entryClosed ? '\nClosed to new teams.' : '';
  const text = deadlineCalendar({
    uid: opp.id,
    date: opp.deadline,
    title: `Deadline: ${opp.title}`,
    description: `${what}${closed}\nCheck the organiser's site for the latest date.\n${opp.url}`,
    url: opp.url,
  });
  downloadCalendar(`${opp.id}-${opp.deadline}.ics`, text);
}

function StatusText({ opp, status }) {
  if (status.kind === 'annual') return <span className="text-white/60">{opp.when}</span>;
  if (status.kind === 'passed') {
    return (
      <span className="text-white/45">
        Deadline passed <span className="sr-only">on {dateFormat.format(status.date)}</span>
      </span>
    );
  }
  if (opp.entryClosed) {
    return (
      <span className="flex flex-col sm:items-end">
        <span className="text-white/70">Closed to new teams</span>
        <span className="text-white/55">
          {opp.deadlineLabel} {dateFormat.format(status.date)}
        </span>
      </span>
    );
  }
  const left = status.daysLeft === 0 ? 'Closes today' : status.daysLeft === 1 ? '1 day left' : `${status.daysLeft} days left`;
  return (
    <span className="flex flex-col sm:items-end">
      <span className="text-white">
        {opp.deadlineLabel} {dateFormat.format(status.date)}
      </span>
      <span className={`tabular-nums ${status.daysLeft <= 14 ? 'text-accent' : 'text-white/55'}`}>{left}</span>
    </span>
  );
}

export default function OpportunityBoard({ onOpenModal }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(OPPORTUNITIES[0].id);
  const [open, setOpen] = useState(false);

  const now = useMemo(() => new Date(), []);
  const rows = useMemo(() => {
    const withStatus = OPPORTUNITIES.map((o) => ({ ...o, status: statusOf(o, now) }));
    // Open to enter first, then listings with no open date, then passed deadlines
    const rank = (o) => (o.status.upcoming ? 0 : o.status.kind === 'passed' ? 2 : 1);
    withStatus.sort((a, b) => rank(a) - rank(b) || (a.status.date || 0) - (b.status.date || 0));
    return withStatus.filter((o) => {
      if (!matches(o, query)) return false;
      if (filter === 'upcoming') return o.status.upcoming;
      if (filter === 'india') return o.category === 'National (India)';
      if (filter === 'global') return o.category === 'Global';
      if (filter === 'girls') return o.category === 'Girls in STEM';
      return true;
    });
  }, [filter, query, now]);
  const searching = query.trim() !== '';

  const selected = OPPORTUNITIES.find((o) => o.id === selectedId);
  const selectedStatus = statusOf(selected, now);

  return (
    <section id="opportunities" className="relative scroll-mt-20 bg-black text-white pt-14 pb-24 md:pt-20 md:pb-36">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">
        <div className="max-w-[720px]">
          <h2 className="t-section">Verified opportunities for students.</h2>
          <p className="t-lead mt-5 text-white/65">
            Opportunity should not depend on who you know. Every listing links to its official
            source.
          </p>
        </div>

        <div className="relative mt-10 max-w-[480px]">
          <label htmlFor="opp-search" className="sr-only">
            Search opportunities by name, organiser or eligibility
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-white/45" aria-hidden="true" />
          <input
            id="opp-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, organiser or eligibility"
            className="w-full min-h-[48px] pl-11 pr-4 rounded-full bg-white/[0.07] border border-white/15 text-[16px] text-white placeholder:text-white/45 transition-colors focus:border-white/70 focus:bg-white/[0.1]"
          />
        </div>
        <p role="status" className="sr-only">
          {searching ? `${rows.length} ${rows.length === 1 ? 'listing' : 'listings'} shown` : ''}
        </p>

        <div role="group" aria-label="Filter opportunities" className="mt-3 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`btn btn-sm ${active ? 'text-[#0a0a0a]' : 'btn-ghost-dark'}`}
              >
                {active && (
                  <motion.span
                    layoutId="opp-filter-platter"
                    transition={
                      reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-6 border-t border-white/10">
          {rows.map((opp) => (
            <li key={opp.id} className="border-b border-white/10">
              <button
                type="button"
                onClick={() => {
                  setSelectedId(opp.id);
                  setOpen(true);
                }}
                className="group w-full py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-left rounded-[12px]"
              >
                <span className="flex-1 min-w-0">
                  <span className="block text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-white group-hover:underline underline-offset-4 decoration-1">
                    {opp.title}
                  </span>
                  <span className="block mt-0.5 text-[14px] text-white/55">{opp.organiser}</span>
                </span>
                <span className="text-[14px] sm:text-right shrink-0">
                  <StatusText opp={opp} status={opp.status} />
                </span>
                <ChevronRight className="hidden sm:block w-5 h-5 text-white/35 shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
          {rows.length === 0 && (
            <li className="py-8 flex flex-wrap items-center gap-x-4 gap-y-3 text-white/60">
              {searching ? (
                <>
                  <span className="min-w-0 break-words">No listing here matches “{query.trim()}”.</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      // The button leaves with the empty state, so hand focus back to the search box
                      e.currentTarget.closest('section').querySelector('#opp-search').focus();
                      setQuery('');
                      setFilter('all');
                    }}
                    className="btn btn-sm btn-ghost-dark"
                  >
                    Clear search
                  </button>
                </>
              ) : (
                'Nothing in this group right now.'
              )}
            </li>
          )}
        </ul>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[14px] leading-relaxed text-white/50 max-w-[620px]">
            Listings are curated from verified external organisers to broaden student access.
            ORIGIN is not affiliated with these programmes unless formally documented, and never
            implies guaranteed selection or funding. Details were checked on 11 December 2026;
            confirm exact dates on the official portal.
          </p>
          <button
            type="button"
            onClick={() => onOpenModal('contributor')}
            className="btn btn-ghost-dark self-start sm:self-center"
          >
            Suggest an opportunity
          </button>
        </div>
      </div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={selected.title}
        kicker={selected.category}
        footer={
          <>
            <a href={selected.url} target="_blank" rel="noopener noreferrer" className="btn btn-white w-full sm:w-auto">
              Official site
              <ArrowUpRight /> {/* slop-ok: the arrow says the link leaves the site */}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {selectedStatus.kind === 'open' && (
              <button type="button" onClick={() => addToCalendar(selected)} className="btn btn-ghost-dark w-full sm:w-auto">
                <CalendarPlus />
                Add to calendar
              </button>
            )}
          </>
        }
      >
        <p className="text-[17px] leading-relaxed text-white/85">{selected.summary}</p>
        <div className="mt-6">
          <SheetFacts
            facts={[
              ['Eligibility', selected.eligibility],
              ['Cost', selected.cost],
              ['Timeline', selected.window],
              ['Organiser', selected.organiser],
            ]}
          />
        </div>
        {selectedStatus.kind === 'passed' && (
          <p className="mt-5 text-[15px] text-white/75">
            This deadline has passed. Check the official site for the next cycle.
          </p>
        )}
        <p className="mt-5 text-[14px] text-white/55">
          ORIGIN is not affiliated with this programme and cannot guarantee selection or funding.
          Confirm dates and eligibility on the official site.
        </p>
      </Sheet>
    </section>
  );
}
