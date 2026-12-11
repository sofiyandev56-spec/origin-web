import React, { useState } from 'react';
import { FileDown, ChevronDown, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import Sheet, { SheetList } from './Sheet';

const SCHOOL_GIVES = [
  'One named Faculty Coordinator as campus point of contact',
  'Written permission to pilot with a 10–15 student founding cohort',
  'Existing classroom space and 1 session every 1–2 weeks on timetable',
  'Guidance on school rules, student safety, and parent/guardian consent',
  'Candid feedback at the end of Week 13 to evaluate continuation',
];

const ORIGIN_PROVIDES = [
  'Structured ORIGIN Club handbook & 8-stage progression pathway',
  'Age-appropriate challenge briefs, problem canvases & test log templates',
  '8-criterion written rubric reviews, internal showcase & peer feedback',
  'Curated noticeboard of verified external competitions & showcases',
  'Complete end-of-pilot evaluation report summarising student outcomes',
];

const AUTONOMY =
  'Participating schools are never asked to endorse unverified claims, commit funding, purchase specialist equipment, or surrender authority over student safeguarding.';

const RUBRIC_CRITERIA = [
  {
    name: 'Problem definition',
    question: 'Is the problem specific, understandable, and supported by observations or credible research?',
    evidence: 'Written 1-page Problem Brief citing concrete campus/community friction rather than vague slogans.',
    feedback: '“Narrowed from ‘campus waste’ to ‘uneven segregation in Block B lunchrooms’ with 3 days of observation logs.”',
  },
  {
    name: 'User understanding',
    question: 'Has the team considered who experiences the problem and what they actually need?',
    evidence: 'Dated, consent-aware notes from stakeholder conversations highlighting recurring pain points.',
    feedback: '“Spoke with 12 students and 3 cafeteria staff; discovered bin height and signage clarity were the primary blockers.”',
  },
  {
    name: 'Solution relevance',
    question: 'Does the proposed solution directly address the stated problem?',
    evidence: 'Idea note comparing at least 2–3 candidate approaches and justifying why the selected path fits.',
    feedback: '“Skipped building an unnecessary mobile app and designed color-coded visual tray stations instead.”',
  },
  {
    name: 'Feasibility',
    question: 'Can the team explain resources, constraints, risks, and a realistic next step?',
    evidence: 'Completed Idea Feasibility Checklist using low-cost, readily available school or digital materials.',
    feedback: '“Build cost kept under ₹400 using recycled cardboard signage and school printouts; zero special hardware needed.”',
  },
  {
    name: 'Prototype and evidence',
    question: 'Has the team built or demonstrated something tangible and documented what happened?',
    evidence: 'Working mock-up, paper/cardboard prototype, software walkthrough, or service simulation + task log.',
    feedback: '“Ran a 3-day lunchroom mock-up trial with photos and daily count logs showing measurable reduction in sorting errors.”',
  },
  {
    name: 'Iteration',
    question: 'Did feedback lead to meaningful improvement or a justified change in direction?',
    evidence: 'Clear v1 → v2 change record documenting what failed during testing and what was revised.',
    feedback: '“Initial text labels were ignored in rush hour; v2 replaced text with 3 bold iconography zones and doubled compliance.”',
  },
  {
    name: 'Ethics and safety',
    question: 'Has the team considered privacy, inclusion, safety, permissions, and unintended effects?',
    evidence: 'Pre-test risk check, faculty sign-off, zero unconsented personal data, and safe testing boundaries.',
    feedback: '“No student faces photographed without consent; coordinator approved trial placement before testing began.”',
  },
  {
    name: 'Communication',
    question: 'Can the team explain the work clearly, including honest limitations and unknowns?',
    evidence: 'Structured Week 13 portfolio presentation articulating both validated wins and open questions.',
    feedback: '“Candidly reported that peak-day crowding still caused 18% errors and proposed a clear next-term experiment.”',
  },
];

function RubricList() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <p className="text-[16px] leading-relaxed text-white/80 mb-5">
        Reviewers look at eight criteria and give written feedback with a next step. A numeric score
        is never used as a proxy for a student’s worth.
      </p>
      <ul className="space-y-2">
        {RUBRIC_CRITERIA.map((c, idx) => {
          const isOpen = open === idx;
          const panelId = `rubric-panel-${idx}`;
          return (
            <li key={c.name} className="well rounded-[18px]">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full min-h-[52px] px-4 flex items-center justify-between gap-3 text-left rounded-[18px]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="w-4 tabular-nums text-[14px] text-white/45">{idx + 1}</span>
                  <span className="text-[16px] font-semibold text-white">{c.name}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-white/60 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div id={panelId} className="px-4 pb-4 pl-11 space-y-3 text-[15px] leading-relaxed">
                  <p className="text-white">{c.question}</p>
                  <p className="text-white/70">
                    <span className="text-white/50">Expected evidence: </span>
                    {c.evidence}
                  </p>
                  <p className="text-white/70">
                    <span className="text-white/50">Sample written review: </span>
                    {c.feedback}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-[14px] text-white/55">
        The sample reviews are illustrative examples of the written format, not results from a
        completed pilot.
      </p>
    </>
  );
}

const TILES = [
  {
    id: 'gives',
    title: 'What a school gives',
    text: 'A coordinator, a room and one session every one or two weeks.',
    cta: 'See all five',
    dark: false,
  },
  {
    id: 'provides',
    title: 'What ORIGIN provides',
    text: 'A handbook, challenge briefs, written reviews and an end-of-pilot report.',
    cta: 'See all five',
    dark: true,
  },
  {
    id: 'rubric',
    title: 'How projects are reviewed',
    text: 'Eight criteria, with written feedback instead of a single score.',
    cta: 'See the rubric',
    dark: false,
  },
];

const SHEET_TITLES = {
  gives: 'What ORIGIN asks of a school',
  provides: 'What ORIGIN provides',
  rubric: 'The 8-point review rubric',
};

export default function PrincipalBriefRubric({ onOpenModal }) {
  const [open, setOpen] = useState(false);
  const [which, setWhich] = useState('gives');
  const show = (name) => {
    setWhich(name);
    setOpen(true);
  };

  return (
    <section id="schools" className="relative scroll-mt-20 bg-white text-ink py-24 md:py-36">
      <div className="max-w-[1240px] mx-auto px-5 md:px-10">
        <div className="max-w-[760px]">
          <h2 className="t-section">Clear terms for every school.</h2>
          <p className="t-lead mt-5 text-[#6e6e73]">
            Schools keep full authority over permissions, safety and the timetable.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => onOpenModal('school')} className="btn btn-lg btn-accent">
              Discuss a pilot
            </button>
            <a
              href={SITE_CONFIG.principalBriefPdfPath}
              download="ORIGIN_Principal_Summary.pdf"
              className="btn btn-lg btn-ghost-light"
            >
              <FileDown />
              Principal brief (PDF)
            </a>
          </div>
        </div>

        <ul className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {TILES.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => show(t.id)}
                className={`group w-full h-full min-h-[220px] rounded-card p-7 flex flex-col justify-between text-left transition-transform duration-300 ease-apple-out active:scale-[0.98] ${
                  t.dark ? 'bg-ink text-white' : 'bg-mist text-ink'
                }`}
              >
                <span>
                  <span className="block font-display font-bold text-[24px] leading-tight tracking-[-0.025em]">
                    {t.title}
                  </span>
                  <span className={`block mt-3 text-[16px] leading-relaxed ${t.dark ? 'text-white/70' : 'text-[#6e6e73]'}`}>
                    {t.text}
                  </span>
                </span>
                <span
                  className={`mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold ${t.dark ? 'text-white' : 'text-accent-ink'}`}
                >
                  {t.cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={SHEET_TITLES[which]}
        kicker="For schools"
        size={which === 'rubric' ? 'lg' : 'md'}
        footer={
          which !== 'rubric' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                requestAnimationFrame(() => onOpenModal('school'));
              }}
              className="btn btn-accent w-full sm:w-auto"
            >
              Discuss a pilot
            </button>
          )
        }
      >
        {which === 'gives' && (
          <>
            <SheetList items={SCHOOL_GIVES} />
            <div className="mt-7 well rounded-[18px] p-5">
              <h3 className="text-[16px] font-semibold text-white">School autonomy guarantee</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{AUTONOMY}</p>
            </div>
          </>
        )}
        {which === 'provides' && (
          <>
            <p className="text-[16px] text-white/70 mb-5">Proposed delivery for a 13-week pilot.</p>
            <SheetList items={ORIGIN_PROVIDES} />
          </>
        )}
        {which === 'rubric' && <RubricList />}
      </Sheet>
    </section>
  );
}
