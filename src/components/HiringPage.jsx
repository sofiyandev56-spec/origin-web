import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Check, CheckCircle2, Loader2, Mail, AlertCircle, Plus } from 'lucide-react';
import { OriginWordmark } from './OriginLogo';
import { SITE_CONFIG } from '../config/siteConfig';
import useFormSubmit, { FIELD_LIMITS, focusOnMount } from '../hooks/useFormSubmit';
import Honeypot, { HONEYPOT_NAME } from './Honeypot';
import Sheet, { SheetList } from './Sheet';
import useGlassTone from '../hooks/useGlassTone';
import useDraft from '../hooks/useDraft';

// Titles are stored in the hiring register as sent: keep them unchanged
const INTERN_ROLES = [
  {
    id: 'programme-ops',
    title: 'Programme & School Operations Intern',
    commitment: 'Part-time, remote or hybrid',
    summary:
      'Support pilot school coordination, session schedules, club handbooks, and Week 1–13 milestone tracking alongside the Founder.',
    skills: ['Clear written communication', 'Google Workspace / Notion', 'Structured execution'],
  },
  {
    id: 'tech-web',
    title: 'Technology & Web Systems Intern',
    commitment: 'Part-time, remote',
    summary:
      'Maintain the ORIGIN web platform, simple form/CRM integrations, student portfolio templates, and lightweight digital tooling.',
    skills: ['React / HTML / CSS / JS', 'Clean minimal UI sense', 'Git & basic APIs'],
  },
  {
    id: 'design-comms',
    title: 'Design & Communications Intern',
    commitment: 'Part-time, remote',
    summary:
      'Craft crisp monochrome editorial decks, challenge briefs, campus posters, and honest documentation for schools and students.',
    skills: ['Figma / Canva / Editorial layout', 'Strong typography taste', 'Concise copywriting'],
  },
  {
    id: 'research-opps',
    title: 'Research & Opportunity Curation Intern',
    commitment: 'Part-time, remote',
    summary:
      'Verify national and global youth competitions, hackathons, fellowships, eligibility rules, and student challenge briefs.',
    skills: ['Fact-checking & desk research', 'Attention to detail', 'Structured documentation'],
  },
];

const AVAILABILITY_OPTIONS = [
  '5–8 hrs / week (Alongside classes)',
  '8–12 hrs / week',
  '12+ hrs / week (Break / Full-focus)',
];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  college: '',
  city: '',
  role: INTERN_ROLES[0].title,
  availability: AVAILABILITY_OPTIONS[0],
  portfolio: '',
  notes: '',
  consent: false,
};

const FIELD =
  'w-full min-h-[48px] px-4 py-3 rounded-[14px] bg-white/[0.07] border border-white/15 text-[16px] text-white placeholder:text-white/35 transition-colors focus:border-white/70 focus:bg-white/[0.1]';
const SELECT =
  'w-full min-h-[48px] px-4 py-3 rounded-[14px] bg-[#1c1c1e] border border-white/15 text-[16px] text-white transition-colors focus:border-white/70';
const LABEL = 'block text-[14px] font-medium text-white/70 mb-1.5';

export default function HiringPage({ onBack, onOpenPrivacy }) {
  const formRef = useRef(null);
  const reduce = useReducedMotion();
  const { status, errorMsg, submit, reset } = useFormSubmit();
  const sending = status === 'submitting';
  const [detail, setDetail] = useState(INTERN_ROLES[0]);
  const [detailOpen, setDetailOpen] = useState(false);
  const [form, setForm, clearForm, dirty] = useDraft('origin-draft-intern', EMPTY_FORM, {
    saved: status === 'synced',
  });

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  const selectRoleAndScroll = (roleTitle) => {
    // The track cannot change under an application that is being sent
    if (!sending) {
      setForm((prev) => ({ ...prev, role: roleTitle }));
      reset();
    }
    scrollToForm();
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `ORIGIN Intern Application — ${form.role} — ${form.name}`
  )}&body=${encodeURIComponent(
    [
      `Role: ${form.role}`,
      `Full Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone}`,
      `College & Year: ${form.college}`,
      `City: ${form.city}`,
      `Weekly Availability: ${form.availability}`,
      `Portfolio / LinkedIn / Resume: ${form.portfolio || '(not provided)'}`,
      `Why ORIGIN / Work Sample: ${form.notes}`,
      `Privacy & Safeguarding Acknowledged: Yes`,
    ].join('\n')
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    submit({
      track: 'intern',
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      org: form.college.trim(),
      city: form.city.trim(),
      role: form.role,
      availability: form.availability,
      portfolio: form.portfolio.trim(),
      notes: form.notes.trim(),
      consent: form.consent,
      hp: new FormData(e.currentTarget).get(HONEYPOT_NAME),
      submittedAt: new Date().toISOString(),
    });
  };

  const resetForm = () => {
    clearForm();
    reset();
  };

  const light = useGlassTone() === 'light';

  return (
    <div className="min-h-screen bg-black text-white selection:bg-accent selection:text-white">
      {/* Glass navigation capsule, as on the home page */}
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3">
        <div className={`glass-bar ${light ? 'glass-light' : ''} mx-auto max-w-[1180px] h-14 rounded-full px-2 flex items-center justify-between gap-3`}>
          <button type="button" onClick={onBack} className={`btn btn-sm ${light ? 'text-ink/80 hover:text-ink' : 'text-white/85 hover:text-white'}`}>
            <ArrowLeft />
            <span>Back</span>
          </button>
          <button type="button" onClick={onBack} className="rounded-full px-2 py-2">
            <OriginWordmark className="h-5 text-sm" color={light ? '#1d1d1f' : '#ffffff'} />
            <span className="sr-only"> home</span>
          </button>
          <button type="button" onClick={scrollToForm} className="btn btn-sm btn-accent">
            Apply
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-28 pb-14 sm:pt-40 sm:pb-20 md:pt-48 md:pb-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-[1180px] mx-auto px-5 md:px-10"
        >
          <p className="text-[16px] sm:text-[17px] font-semibold text-accent mb-3 sm:mb-4">Intern hiring for the first pilot</p>
          <h1 className="t-display text-[40px] sm:text-[64px] md:text-[84px] text-balance max-w-[900px]">Build ORIGIN from the ground up.</h1>
          <p className="t-lead mt-6 max-w-[640px] text-white/70">
            For college students and young builders. Part-time and flexible around exams, remote or
            hybrid in India, with your scope confirmed in writing.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button type="button" onClick={scrollToForm} className="btn btn-lg btn-accent">
              Apply now
            </button>
            <a href="#roles" className="btn btn-lg btn-ghost-dark">
              See the four roles
            </a>
          </div>
        </motion.div>
      </section>

      {/* Roles: four tiles, each opens a sheet */}
      <section data-tone="light" id="roles" className="scroll-mt-24 py-14 sm:py-20 md:py-28 bg-white text-ink">
        <div className="max-w-[1180px] mx-auto px-5 md:px-10">
          <div className="max-w-[680px] mb-8 sm:mb-12">
            <h2 className="t-section">Four open roles.</h2>
            <p className="t-lead mt-5 text-[#6e6e73]">
              No polished résumé needed. Show curiosity, reliability and one thing you have built,
              researched, designed or organised.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {INTERN_ROLES.map((role) => {
              const selected = form.role === role.title;
              return (
                <li key={role.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setDetail(role);
                      setDetailOpen(true);
                    }}
                    className="group w-full h-full min-h-[168px] rounded-card bg-mist p-7 flex flex-col justify-between gap-6 text-left transition-transform duration-300 ease-apple-out active:scale-[0.98]"
                  >
                    <span>
                      <span className="block text-[14px] text-[#6e6e73]">{role.commitment}</span>
                      <span className="mt-1.5 block font-display font-bold text-[22px] sm:text-[24px] leading-tight tracking-[-0.025em]">
                        {role.title}
                      </span>
                    </span>
                    <span className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-accent-ink">
                        {selected ? (
                          <span className="inline-flex items-center gap-1.5">
                            <Check className="w-4 h-4" aria-hidden="true" />
                            Selected in your application
                          </span>
                        ) : (
                          'Role details'
                        )}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center" aria-hidden="true">
                        <Plus className="w-5 h-5" />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Sheet
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={detail.title}
        kicker={detail.commitment}
        footer={
          <button
            type="button"
            onClick={() => {
              setDetailOpen(false);
              requestAnimationFrame(() => selectRoleAndScroll(detail.title));
            }}
            className="btn btn-accent w-full sm:w-auto"
          >
            Apply for this role
          </button>
        }
      >
        <p className="text-[17px] leading-relaxed text-white/85 mb-6">{detail.summary}</p>
        <h3 className="text-[15px] font-semibold text-white/60 mb-3">Useful to have</h3>
        <SheetList items={detail.skills} />
      </Sheet>

      {/* Application form */}
      <section ref={formRef} id="apply" className="scroll-mt-24 py-14 sm:py-20 md:py-28 bg-black text-white">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="t-section">Tell us who you are.</h2>
            <p className="text-[16px] leading-relaxed text-white/65">
              Keep it short and honest. Applications are reviewed by{' '}
              <strong className="text-white font-semibold">{SITE_CONFIG.founder.name}</strong> (
              {SITE_CONFIG.founder.role}) and the core coordination team.
            </p>
            <div className="rounded-[20px] bg-graphite p-5 space-y-3 text-[14px] text-white/70 leading-relaxed">
              <h3 className="text-[15px] font-semibold text-white">Transparency note</h3>
              <p>
                ORIGIN is currently in its First 90-Day Pilot preparation stage. Internships are
                collaborative, learning-focused, and structured around real deliverables. Exact
                expectations, duration, credit/letter policy, and any stipend terms are always agreed
                transparently in writing before you start.
              </p>
              <p className="text-white/55">
                All interns interacting with school students follow ORIGIN’s minor-safe channels and
                safeguarding charter strictly.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-panel bg-graphite p-6 sm:p-8">
              {status === 'synced' || status === 'mailto_ready' ? (
                <div className="py-10 text-center space-y-4">
                  <div
                    className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center ${
                      status === 'synced' ? 'bg-[#30d158]/15 text-[#30d158]' : 'bg-accent/15 text-accent'
                    }`}
                  >
                    {status === 'synced' ? <CheckCircle2 className="w-7 h-7" /> : <Mail className="w-6 h-6" />}
                  </div>

                  <h3
                    ref={focusOnMount}
                    tabIndex={-1}
                    className="font-display font-bold text-[28px] tracking-[-0.03em] text-white focus:outline-none"
                  >
                    {status === 'synced' ? 'Application received' : 'Your email is ready to send'}
                  </h3>

                  <p className="text-[15px] text-white/70 max-w-md mx-auto leading-relaxed">
                    {status === 'synced' ? (
                      <>
                        Thank you, <strong className="text-white">{form.name}</strong>. Your application
                        for <strong className="text-white">{form.role}</strong> has been logged in
                        ORIGIN’s intern hiring sheet for review.
                      </>
                    ) : (
                      <>
                        Thank you, <strong className="text-white">{form.name}</strong>. Send the
                        pre-filled application to{' '}
                        <span className="text-white">{SITE_CONFIG.contactEmail}</span> from your email
                        app.
                      </>
                    )}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a href={mailtoHref} className={`btn ${status === 'synced' ? 'btn-ghost-dark' : 'btn-white'}`}>
                      {status === 'synced' ? 'Also send an email copy' : 'Open email app'}
                    </a>
                    <button type="button" onClick={resetForm} className="btn btn-white">
                      Submit another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <fieldset disabled={sending} className="min-w-0 space-y-4">
                    {status === 'error' && errorMsg && (
                      <div
                        ref={focusOnMount}
                        role="alert"
                        tabIndex={-1}
                        className="p-4 rounded-[16px] bg-accent/15 text-[14px] text-white/90 flex items-start gap-3 scroll-mt-24 focus:outline-none"
                      >
                        <AlertCircle className="w-5 h-5 text-accent shrink-0" />
                        <div className="space-y-1.5">
                          <p>{errorMsg}</p>
                          <a href={mailtoHref} className="underline underline-offset-2 text-white">
                            Send directly to {SITE_CONFIG.contactEmail}
                          </a>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="intern-name" className={LABEL}>
                          Full name
                        </label>
                        <input
                          id="intern-name"
                          maxLength={FIELD_LIMITS.name}
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={FIELD}
                        />
                      </div>
                      <div>
                        <label htmlFor="intern-email" className={LABEL}>
                          Email
                        </label>
                        <input
                          id="intern-email"
                          maxLength={FIELD_LIMITS.email}
                          required
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@college.edu"
                          className={FIELD}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="intern-phone" className={LABEL}>
                          Phone or WhatsApp
                        </label>
                        <input
                          id="intern-phone"
                          maxLength={FIELD_LIMITS.phone}
                          required
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className={FIELD}
                        />
                      </div>
                      <div>
                        <label htmlFor="intern-city" className={LABEL}>
                          City
                        </label>
                        <input
                          id="intern-city"
                          maxLength={FIELD_LIMITS.city}
                          required
                          autoComplete="address-level2"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g. Delhi"
                          className={FIELD}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="intern-college" className={LABEL}>
                        College or school, and current year
                      </label>
                      <input
                        id="intern-college"
                        maxLength={FIELD_LIMITS.org}
                        required
                        value={form.college}
                        onChange={(e) => setForm({ ...form, college: e.target.value })}
                        placeholder="e.g. B.Tech 2nd year, Computer Science"
                        className={FIELD}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="intern-role" className={LABEL}>
                          Role
                        </label>
                        <select
                          id="intern-role"
                          required
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className={SELECT}
                        >
                          {INTERN_ROLES.map((r) => (
                            <option key={r.id} value={r.title}>
                              {r.title}
                            </option>
                          ))}
                          <option value="Open / Multi-Track Intern">Open / Multi-Track Intern</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="intern-availability" className={LABEL}>
                          Weekly availability
                        </label>
                        <select
                          id="intern-availability"
                          required
                          value={form.availability}
                          onChange={(e) => setForm({ ...form, availability: e.target.value })}
                          className={SELECT}
                        >
                          {AVAILABILITY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="intern-portfolio" className={LABEL}>
                        LinkedIn, GitHub, portfolio or résumé link{' '}
                        <span className="text-white/45 font-normal">(optional)</span>
                      </label>
                      <input
                        id="intern-portfolio"
                        maxLength={FIELD_LIMITS.portfolio}
                        type="url"
                        value={form.portfolio}
                        onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                        placeholder="https://"
                        className={FIELD}
                      />
                    </div>

                    <div>
                      <label htmlFor="intern-notes" className={LABEL}>
                        Why ORIGIN, and one thing you have built or organised
                      </label>
                      <textarea
                        id="intern-notes"
                        maxLength={FIELD_LIMITS.notes}
                        required
                        rows={4}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Three to five sentences is plenty."
                        className={FIELD}
                      />
                    </div>

                    <Honeypot />

                    <label className="flex items-start gap-3 p-4 rounded-[16px] bg-white/[0.05] text-[14px] leading-relaxed text-white/75 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-1 w-[18px] h-[18px] accent-[#cc2f1d] shrink-0"
                      />
                      <span>
                        I acknowledge ORIGIN’s{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            if (onOpenPrivacy) onOpenPrivacy();
                          }}
                          className="text-white underline underline-offset-2 hover:opacity-80"
                        >
                          Data, Privacy &amp; Safeguarding Notice
                        </button>{' '}
                        and consent to ORIGIN reviewing my application details.
                      </span>
                    </label>

                    <button type="submit" className="btn btn-lg btn-accent w-full disabled:opacity-60">
                      {sending ? (
                        <>
                          <Loader2 className="animate-spin" />
                          Sending application
                        </>
                      ) : (
                        'Send application'
                      )}
                    </button>
                    <p className="text-center text-[13px] text-white/50">
                      {SITE_CONFIG.formsUrl
                        ? 'Saved straight to ORIGIN’s intern hiring sheet.'
                        : `Goes to ${SITE_CONFIG.contactEmail}.`}
                    </p>
                    {dirty && (
                      <button
                        type="button"
                        onClick={(e) => {
                          // The button goes once the form is empty, so move focus to the first field
                          e.currentTarget.form.querySelector('#intern-name').focus();
                          resetForm();
                        }}
                        className="mx-auto block min-h-[44px] px-4 rounded-full text-[14px] text-white/70 underline underline-offset-4 hover:text-white"
                      >
                        Clear form
                      </button>
                    )}
                  </fieldset>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="py-10 bg-white text-ink">
        <div className="max-w-[1180px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px]">
          <div className="flex flex-wrap items-center gap-4">
            <OriginWordmark className="h-5 text-sm" color="#0A0A0A" />
            <span className="text-[#6e6e73]">
              © {new Date().getFullYear()} ORIGIN, Youth Entrepreneurship &amp; Innovation Network
            </span>
          </div>
          <div className="flex items-center gap-5">
            <button type="button" onClick={onOpenPrivacy} className="min-h-[44px] text-[#3a3a3c] hover:text-ink hover:underline underline-offset-4">
              Privacy and safeguarding
            </button>
            <button type="button" onClick={onBack} className="min-h-[44px] text-[#3a3a3c] hover:text-ink hover:underline underline-offset-4">
              Main website
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
