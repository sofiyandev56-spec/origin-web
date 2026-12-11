import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  AlertCircle,
  Shield,
  Briefcase,
  Clock,
  Globe,
} from 'lucide-react';
import { OriginWordmark } from './OriginLogo';
import { SITE_CONFIG } from '../config/siteConfig';
import useFormSubmit, { FIELD_LIMITS, focusOnMount } from '../hooks/useFormSubmit';
import Honeypot, { HONEYPOT_NAME } from './Honeypot';

const INTERN_ROLES = [
  {
    id: 'programme-ops',
    code: 'INT // 01',
    dot: '#e63926',
    title: 'Programme & School Operations Intern',
    commitment: 'Part-Time · Remote / Hybrid',
    summary:
      'Support pilot school coordination, session schedules, club handbooks, and Week 1–13 milestone tracking alongside the Founder.',
    skills: ['Clear written communication', 'Google Workspace / Notion', 'Structured execution'],
  },
  {
    id: 'tech-web',
    code: 'INT // 02',
    dot: '#2563eb',
    title: 'Technology & Web Systems Intern',
    commitment: 'Part-Time · Remote',
    summary:
      'Maintain the ORIGIN web platform, simple form/CRM integrations, student portfolio templates, and lightweight digital tooling.',
    skills: ['React / HTML / CSS / JS', 'Clean minimal UI sense', 'Git & basic APIs'],
  },
  {
    id: 'design-comms',
    code: 'INT // 03',
    dot: '#16a34a',
    title: 'Design & Communications Intern',
    commitment: 'Part-Time · Remote',
    summary:
      'Craft crisp monochrome editorial decks, challenge briefs, campus posters, and honest documentation for schools and students.',
    skills: ['Figma / Canva / Editorial layout', 'Strong typography taste', 'Concise copywriting'],
  },
  {
    id: 'research-opps',
    code: 'INT // 04',
    dot: '#d97706',
    title: 'Research & Opportunity Curation Intern',
    commitment: 'Part-Time · Remote',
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

export default function HiringPage({ onBack, onOpenPrivacy }) {
  const formRef = useRef(null);
  const { status, errorMsg, submit, reset } = useFormSubmit();
  const sending = status === 'submitting';
  const [form, setForm] = useState({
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
  });

  const selectRoleAndScroll = (roleTitle) => {
    // The track cannot change under an application that is being sent
    if (!sending) {
      setForm((prev) => ({ ...prev, role: roleTitle }));
      reset();
    }
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
    setForm({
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
    });
    reset();
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-white selection:text-black">
      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/92 backdrop-blur-xl">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to ORIGIN</span>
          </button>

          <button type="button" onClick={onBack} aria-label="ORIGIN Home">
            <OriginWordmark className="h-5 sm:h-6 text-sm sm:text-base" color="#ffffff" />
          </button>

          <button
            type="button"
            onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 bg-white text-black font-semibold hover:bg-white/90 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
            <span>Apply Now</span>
          </button>
        </div>
      </header>

      {/* Hero Header */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-20 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-5"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white/75">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e63926]" />
              <span>JOIN THE EARLY PILOT TEAM · INTERN HIRING</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-[72px] leading-[0.98] tracking-[-0.03em] text-white">
              Build ORIGIN from the ground up.
            </h1>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/70 max-w-2xl">
              We are inviting thoughtful college students and young builders to help launch
              ORIGIN’s First 90-Day School Pilot across operations, technology, design, and
              opportunity research. No fluff titles — real ownership, clear written scope, and
              flexible hours around your exams.
            </p>

            {/* Honest Scope Badges */}
            <div className="pt-3 flex flex-wrap gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 bg-white/[0.03] text-white/85">
                <Clock className="w-3.5 h-3.5 text-[#2563eb]" />
                <span>Part-Time · Flexible Around Exams</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 bg-white/[0.03] text-white/85">
                <Globe className="w-3.5 h-3.5 text-[#16a34a]" />
                <span>Remote / Hybrid · India</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 bg-white/[0.03] text-white/85">
                <Briefcase className="w-3.5 h-3.5 text-[#d97706]" />
                <span>Pilot Team · Scope Confirmed in Writing</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Open Intern Tracks */}
      <section className="py-16 md:py-24 bg-white text-[#0A0A0A] border-b border-black/10">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div
                className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
                style={{ color: 'var(--accent)' }}
              >
                OPEN INTERN TRACKS · FIRST 90-DAY PILOT
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04]">
                Select a track to apply.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5c5c5c] max-w-md">
              You don’t need a polished corporate resume. Show us curiosity, reliability, and one
              thing you’ve built, researched, designed, or organised.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {INTERN_ROLES.map((role) => {
              const selected = form.role === role.title;
              return (
                <article
                  key={role.id}
                  className="p-6 sm:p-8 border flex flex-col justify-between transition-colors"
                  style={{
                    borderColor: selected ? '#0A0A0A' : 'rgba(10,10,10,0.12)',
                    backgroundColor: selected ? '#fafafa' : '#ffffff',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.18em] mb-4">
                      <span className="inline-flex items-center gap-1.5 text-black/80">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: role.dot }}
                        />
                        <span>{role.code}</span>
                      </span>
                      <span className="text-black/50">{role.commitment}</span>
                    </div>

                    <h3 className="font-sans font-semibold text-xl sm:text-2xl tracking-[-0.02em] mb-2.5">
                      {role.title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed mb-5">{role.summary}</p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {role.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 border border-black/12 font-mono text-[10px] text-black/75 bg-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectRoleAndScroll(role.title)}
                    className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] font-semibold transition-colors"
                    style={{
                      backgroundColor: selected ? '#0A0A0A' : 'transparent',
                      color: selected ? '#ffffff' : '#0A0A0A',
                      border: '1px solid #0A0A0A',
                    }}
                  >
                    <span>{selected ? 'Selected · Fill Form Below' : 'Apply for This Track'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Intern Application Form */}
      <section ref={formRef} id="apply" className="py-20 md:py-28 bg-[#080808] text-white scroll-mt-16">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div
                className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
                style={{ color: 'var(--accent)' }}
              >
                APPLICATION FORM · BASIC DETAILS
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04]">
                Tell us who you are.
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-white/65">
              Keep it concise and honest. Applications are reviewed directly by{' '}
              <strong className="text-white">{SITE_CONFIG.founder.name}</strong> (
              {SITE_CONFIG.founder.role}) &amp; the core coordination team.
            </p>

            <div className="p-5 border border-white/12 bg-white/[0.02] space-y-3 text-xs text-white/70 leading-relaxed">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                Transparency Note
              </div>
              <p>
                ORIGIN is currently in its First 90-Day Pilot preparation stage. Internships are
                collaborative, learning-focused, and structured around real deliverables. Exact
                expectations, duration, credit/letter policy, and any stipend terms are always
                agreed transparently in writing before you start.
              </p>
              <p className="text-white/55">
                All interns interacting with school students follow ORIGIN’s minor-safe channels
                and safeguarding charter strictly.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-[#0e0e0e] p-6 sm:p-8">
              {status === 'synced' || status === 'mailto_ready' ? (
                <div className="py-10 text-center space-y-4">
                  <div
                    className="w-12 h-12 mx-auto border flex items-center justify-center"
                    style={{
                      borderColor: status === 'synced' ? '#16a34a' : 'var(--accent)',
                      color: status === 'synced' ? '#16a34a' : 'var(--accent)',
                    }}
                  >
                    {status === 'synced' ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Mail className="w-5 h-5" />
                    )}
                  </div>

                  <h3 ref={focusOnMount} tabIndex={-1} className="font-serif text-3xl text-white focus:outline-none">
                    {status === 'synced'
                      ? 'Application Received'
                      : 'Application Draft Ready'}
                  </h3>

                  <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                    {status === 'synced' ? (
                      <>
                        Thank you, <strong>{form.name}</strong>. Your application for{' '}
                        <strong className="text-white">{form.role}</strong> has been logged
                        directly into ORIGIN’s Intern Hiring sheet for review.
                      </>
                    ) : (
                      <>
                        Thank you, <strong>{form.name}</strong>. Click below to send your
                        pre-filled application directly to{' '}
                        <span className="text-white">{SITE_CONFIG.contactEmail}</span>.
                      </>
                    )}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{
                        backgroundColor: status === 'synced' ? 'transparent' : '#ffffff',
                        color: status === 'synced' ? '#ffffff' : '#080808',
                        border:
                          status === 'synced' ? '1px solid rgba(255,255,255,0.22)' : 'none',
                      }}
                    >
                      {status === 'synced' ? 'Send Email Copy Too' : 'Send via Email App →'}
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-2.5 bg-white text-black font-mono text-[10px] font-semibold uppercase tracking-[0.16em] hover:bg-white/90 transition-colors"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <fieldset disabled={sending} className="min-w-0 space-y-4">
                    {status === 'error' && errorMsg && (
                      <div
                        ref={focusOnMount}
                        role="alert"
                        tabIndex={-1}
                        className="p-3 border border-[#e63926]/50 bg-[#e63926]/10 text-xs text-white/85 flex items-start gap-2.5 scroll-mt-24 focus:outline-none"
                      >
                        <AlertCircle className="w-4 h-4 text-[#e63926] shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <p>{errorMsg}</p>
                          <a href={mailtoHref} className="underline font-mono text-[10px] uppercase">
                            Send directly to {SITE_CONFIG.contactEmail} →
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Row 1: Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="intern-name" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="intern-name"
                          maxLength={FIELD_LIMITS.name}
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="intern-email" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="intern-email"
                          maxLength={FIELD_LIMITS.email}
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@college.edu"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone & City */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="intern-phone" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="intern-phone"
                          maxLength={FIELD_LIMITS.phone}
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="intern-city" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                          City *
                        </label>
                        <input
                          id="intern-city"
                          maxLength={FIELD_LIMITS.city}
                          required
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g. Delhi / Bengaluru / Ahmedabad"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    {/* Row 3: College & Year */}
                    <div>
                      <label htmlFor="intern-college" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                        College / School &amp; Current Year *
                      </label>
                      <input
                        id="intern-college"
                        maxLength={FIELD_LIMITS.org}
                        required
                        value={form.college}
                        onChange={(e) => setForm({ ...form, college: e.target.value })}
                        placeholder="e.g. B.Tech 2nd Year · Computer Science, XYZ University"
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>

                    {/* Row 4: Intern Role & Availability */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="intern-role" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                          Intern Track *
                        </label>
                        <select
                          id="intern-role"
                          required
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                        >
                          {INTERN_ROLES.map((r) => (
                            <option key={r.id} value={r.title} className="bg-[#111111] text-white">
                              {r.title}
                            </option>
                          ))}
                          <option value="Open / Multi-Track Intern" className="bg-[#111111] text-white">
                            Open / Multi-Track Intern
                          </option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="intern-availability" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                          Weekly Availability *
                        </label>
                        <select
                          id="intern-availability"
                          required
                          value={form.availability}
                          onChange={(e) => setForm({ ...form, availability: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                        >
                          {AVAILABILITY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#111111] text-white">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 5: Portfolio / Resume Link */}
                    <div>
                      <label htmlFor="intern-portfolio" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                        LinkedIn / GitHub / Portfolio / Resume Link
                      </label>
                      <input
                        id="intern-portfolio"
                        maxLength={FIELD_LIMITS.portfolio}
                        type="url"
                        value={form.portfolio}
                        onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                        placeholder="https://linkedin.com/in/... or Google Drive resume link"
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>

                    {/* Row 6: Short Note */}
                    <div>
                      <label htmlFor="intern-notes" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                        Why ORIGIN &amp; One Thing You’ve Built or Organised *
                      </label>
                      <textarea
                        id="intern-notes"
                        maxLength={FIELD_LIMITS.notes}
                        required
                        rows={4}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Share 3–5 sentences on why you want to join ORIGIN and a project, event, design, or initiative you're proud of..."
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>

                    <Honeypot />

                    {/* Privacy Consent */}
                    <label className="flex items-start gap-2.5 p-3.5 border border-white/10 bg-white/[0.02] text-[11px] text-white/70 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-0.5 accent-white shrink-0"
                      />
                      <span>
                        I acknowledge ORIGIN’s{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            if (onOpenPrivacy) onOpenPrivacy();
                          }}
                          className="text-white underline hover:opacity-80"
                        >
                          Data, Privacy &amp; Safeguarding Notice
                        </button>{' '}
                        and consent to ORIGIN reviewing my application details.
                      </span>
                    </label>

                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-white/45">
                      <span className="inline-flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                        <span>
                          {SITE_CONFIG.sheetsWebhookUrl
                            ? 'Logs Directly to ORIGIN Interns Sheet'
                            : `Direct Email Desk · ${SITE_CONFIG.contactEmail}`}
                        </span>
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-white text-black font-mono text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white/90 transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Submitting Application...</span>
                        </>
                      ) : (
                        <span>Submit Intern Application</span>
                      )}
                    </button>
                  </fieldset>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer Strip */}
      <footer className="py-10 bg-white text-[#0A0A0A] border-t border-black/10">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4">
            <OriginWordmark className="h-5 text-sm" color="#0A0A0A" />
            <span className="text-[#5c5c5c]">
              © {new Date().getFullYear()} ORIGIN — Youth Entrepreneurship &amp; Innovation Network
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em]">
            <button type="button" onClick={onOpenPrivacy} className="underline hover:opacity-70">
              Privacy &amp; Safeguarding
            </button>
            <button type="button" onClick={onBack} className="underline hover:opacity-70">
              ← Main Website
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
