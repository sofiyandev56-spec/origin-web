import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShieldCheck, ArrowUpRight, Printer, Sparkles } from 'lucide-react';
import { RollButton } from './Navbar';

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

const RUBRIC_CRITERIA = [
  {
    num: '01',
    name: 'Problem Definition',
    question: 'Is the problem specific, understandable, and supported by observations or credible research?',
    evidence: 'Written 1-page Problem Brief citing concrete campus/community friction rather than vague slogans.',
    feedback: '“Narrowed from ‘campus waste’ to ‘uneven segregation in Block B lunchrooms’ with 3 days of observation logs.”',
  },
  {
    num: '02',
    name: 'User Understanding',
    question: 'Has the team considered who experiences the problem and what they actually need?',
    evidence: 'Dated, consent-aware notes from stakeholder conversations highlighting recurring pain points.',
    feedback: '“Spoke with 12 students and 3 cafeteria staff; discovered bin height and signage clarity were the primary blockers.”',
  },
  {
    num: '03',
    name: 'Solution Relevance',
    question: 'Does the proposed solution directly address the stated problem?',
    evidence: 'Idea note comparing at least 2–3 candidate approaches and justifying why the selected path fits.',
    feedback: '“Skipped building an unnecessary mobile app and designed color-coded visual tray stations instead.”',
  },
  {
    num: '04',
    name: 'Feasibility',
    question: 'Can the team explain resources, constraints, risks, and a realistic next step?',
    evidence: 'Completed Idea Feasibility Checklist using low-cost, readily available school or digital materials.',
    feedback: '“Build cost kept under ₹400 using recycled cardboard signage and school printouts; zero special hardware needed.”',
  },
  {
    num: '05',
    name: 'Prototype & Evidence',
    question: 'Has the team built or demonstrated something tangible and documented what happened?',
    evidence: 'Working mock-up, paper/cardboard prototype, software walkthrough, or service simulation + task log.',
    feedback: '“Ran a 3-day lunchroom mock-up trial with photos and daily count logs showing measurable reduction in sorting errors.”',
  },
  {
    num: '06',
    name: 'Iteration',
    question: 'Did feedback lead to meaningful improvement or a justified change in direction?',
    evidence: 'Clear v1 → v2 change record documenting what failed during testing and what was revised.',
    feedback: '“Initial text labels were ignored in rush hour; v2 replaced text with 3 bold iconography zones and doubled compliance.”',
  },
  {
    num: '07',
    name: 'Ethics & Safety',
    question: 'Has the team considered privacy, inclusion, safety, permissions, and unintended effects?',
    evidence: 'Pre-test risk check, faculty sign-off, zero unconsented personal data, and safe testing boundaries.',
    feedback: '“No student faces photographed without consent; coordinator approved trial placement before testing began.”',
  },
  {
    num: '08',
    name: 'Communication',
    question: 'Can the team explain the work clearly, including honest limitations and unknowns?',
    evidence: 'Structured Week 13 portfolio presentation articulating both validated wins and open questions.',
    feedback: '“Candidly reported that peak-day crowding still caused 18% errors and proposed a clear next-term experiment.”',
  },
];

export default function PrincipalBriefRubric({ onOpenModal }) {
  const [activeTab, setActiveTab] = useState('schools');
  const [selectedRubric, setSelectedRubric] = useState(0);

  const handleDownloadBrief = () => {
    const content = [
      'ORIGIN — YOUTH ENTREPRENEURSHIP & INNOVATION NETWORK',
      'SCHOOL PILOT OVERVIEW BRIEF (SECTION 19 & APPENDIX B)',
      '======================================================',
      '',
      'CORE JOURNEY:',
      'Problem -> Idea -> Build -> Test -> Pitch -> Connect -> Opportunity -> Venture',
      '',
      'SUGGESTED PILOT COMPOSITION (FIRST 90 DAYS / 13 WEEKS):',
      '- Founding Cohort: ~10–15 students organised into 3–5 student squads',
      '- Schedule: 1 regular session every 1–2 weeks adapted to school timetable',
      '- Supervision: Named Faculty Coordinator appointed by school administration',
      '- Cost & Tools: Existing classrooms and low-cost local/digital tools (no special equipment)',
      '',
      'WHAT THE SCHOOL PROVIDES:',
      ...SCHOOL_GIVES.map((item, i) => `${i + 1}. ${item}`),
      '',
      'WHAT ORIGIN PROVIDES:',
      ...ORIGIN_PROVIDES.map((item, i) => `${i + 1}. ${item}`),
      '',
      'SAFEGUARDING & STUDENT IP GUARANTEE:',
      '- School policies take precedence on campus.',
      '- Zero private one-to-one adult-minor mentor contact.',
      '- Students retain 100% ownership of original ideas, code, designs, and prototypes.',
      '- Working institutional proposal: no unconfirmed claims or informal fee collection.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ORIGIN_School_Pilot_Brief.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentCriterion = RUBRIC_CRITERIA[selectedRubric];

  return (
    <section
      id="schools"
      className="relative scroll-mt-16 py-28 md:py-36 border-t theme-transition"
      style={{
        backgroundColor: 'var(--bg-light)',
        color: 'var(--text-on-light)',
        borderColor: 'var(--border-light)',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Header + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div
              className="font-mono text-[10px] uppercase tracking-[0.24em] mb-3"
              style={{ color: 'var(--accent)' }}
            >
              BUILT FOR PRINCIPALS & EDUCATORS · SECTIONS 19 & APPENDIX B
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-[62px] leading-[1.02] tracking-[-0.025em]">
              Zero hype. Complete institutional clarity.
            </h2>
          </div>

          {/* Crisp Architectural Mode Tabs */}
          <div className="flex items-center border p-1 self-start lg:self-end" style={{ borderColor: 'var(--border-light)' }}>
            {[
              { id: 'schools', label: '01 · What Schools Get' },
              { id: 'rubric', label: '02 · 8-Point Review Rubric' },
            ].map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--text-on-light)' : 'transparent',
                    color: active ? 'var(--bg-light)' : 'var(--text-muted-light)',
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <AnimatePresence mode="wait">
          {activeTab === 'schools' ? (
            <motion.div
              key="schools-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Side-by-Side Comparison Grid */}
              <div
                className="grid grid-cols-1 lg:grid-cols-2 border"
                style={{ borderColor: 'var(--border-light)' }}
              >
                {/* Left: School Contribution */}
                <div
                  className="p-7 sm:p-10 border-b lg:border-b-0 lg:border-r"
                  style={{
                    backgroundColor: 'var(--card-light)',
                    borderColor: 'var(--border-light)',
                  }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                      POTENTIAL SCHOOL CONTRIBUTION
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border" style={{ borderColor: 'var(--border-light)' }}>
                      MODEST SCOPE
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl mb-6">What ORIGIN asks of a school</h3>
                  <ul className="space-y-4">
                    {SCHOOL_GIVES.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span
                          className="mt-1 w-4 h-4 flex items-center justify-center shrink-0 border"
                          style={{ borderColor: 'var(--border-light)' }}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span style={{ color: 'var(--text-muted-light)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: What ORIGIN Provides */}
                <div className="p-7 sm:p-10 bg-[#0b0b0b] text-[#f3efea]">
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: 'var(--accent)' }}
                    >
                      PROPOSED ORIGIN DELIVERY
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border border-white/15 text-white/75">
                      13-WEEK PILOT
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl mb-6 text-white">What ORIGIN provides</h3>
                  <ul className="space-y-4">
                    {ORIGIN_PROVIDES.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span
                          className="mt-1 w-4 h-4 flex items-center justify-center shrink-0"
                          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span className="text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Principal Trust Bar + 1-Click Pilot Brief Download */}
              <div
                className="p-6 sm:p-8 border flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                style={{
                  borderColor: 'var(--border-light)',
                  backgroundColor: 'var(--card-light)',
                }}
              >
                <div className="flex items-start gap-3.5 max-w-2xl">
                  <ShieldCheck
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                  />
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted-light)' }}>
                    <strong style={{ color: 'var(--text-on-light)' }}>School Autonomy Guarantee:</strong>{' '}
                    Participating schools are never asked to endorse unverified claims, commit
                    funding, purchase specialist equipment, or surrender authority over student
                    safeguarding.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadBrief}
                    className="inline-flex items-center gap-2 px-4 py-3 border font-mono text-[10px] uppercase tracking-[0.16em] hover:bg-black hover:text-white transition-colors whitespace-nowrap"
                    style={{ borderColor: 'var(--border-light)' }}
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Download Pilot Brief</span>
                  </button>
                  <RollButton
                    onClick={() => onOpenModal('school')}
                    className="px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Discuss a Pilot
                  </RollButton>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="rubric-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 border"
              style={{ borderColor: 'var(--border-light)' }}
            >
              {/* Left: Interactive 8-Criterion Selector */}
              <div
                className="lg:col-span-5 border-b lg:border-b-0 lg:border-r divide-y"
                style={{
                  borderColor: 'var(--border-light)',
                  backgroundColor: 'var(--card-light)',
                }}
              >
                {RUBRIC_CRITERIA.map((c, idx) => {
                  const active = selectedRubric === idx;
                  return (
                    <button
                      key={c.num}
                      type="button"
                      onClick={() => setSelectedRubric(idx)}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors"
                      style={{
                        backgroundColor: active ? '#0b0b0b' : 'transparent',
                        color: active ? '#f3efea' : 'var(--text-on-light)',
                        borderColor: 'var(--border-light)',
                      }}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className="font-mono text-[10px] tracking-[0.18em]"
                          style={{ color: active ? 'var(--accent)' : 'var(--text-muted-light)' }}
                        >
                          {c.num}
                        </span>
                        <span className="font-sans font-medium text-sm sm:text-base">
                          {c.name}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] opacity-55">
                        {active ? 'VIEWING →' : 'INSPECT'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Live Rubric Inspector Panel */}
              <div className="lg:col-span-7 p-7 sm:p-11 bg-[#0b0b0b] text-[#f3efea] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCriterion.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span style={{ color: 'var(--accent)' }}>
                        APPENDIX B · CRITERION {currentCriterion.num} / 08
                      </span>
                      <span className="text-white/50">WRITTEN FEEDBACK STANDARD</span>
                    </div>

                    <h3 className="font-serif text-4xl sm:text-5xl leading-tight">
                      {currentCriterion.name}
                    </h3>

                    <div className="space-y-5 pt-4 border-t border-white/10">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1.5">
                          What Reviewers Look For
                        </div>
                        <p className="text-base sm:text-lg text-white leading-relaxed">
                          {currentCriterion.question}
                        </p>
                      </div>

                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1.5">
                          Expected Student Artefact
                        </div>
                        <p className="text-sm text-white/80 leading-relaxed">
                          {currentCriterion.evidence}
                        </p>
                      </div>

                      <div
                        className="p-5 border"
                        style={{
                          borderColor: 'rgba(255,255,255,0.12)',
                          backgroundColor: 'rgba(255,255,255,0.03)',
                        }}
                      >
                        <div
                          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] mb-2"
                          style={{ color: 'var(--accent)' }}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Example Written Review Note</span>
                        </div>
                        <p className="font-serif italic text-lg sm:text-xl text-white/90 leading-snug">
                          {currentCriterion.feedback}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 pt-5 border-t border-white/10 text-xs text-white/50">
                  Every ORIGIN review delivers written feedback and a concrete next-step
                  recommendation — never using a numeric score as a proxy for a student’s worth.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
