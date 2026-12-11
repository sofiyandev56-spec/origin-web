import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Shield, Loader2, Mail, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import useDialog from '../hooks/useDialog';
import useFormSubmit, { FIELD_LIMITS, focusOnMount } from '../hooks/useFormSubmit';
import Honeypot, { HONEYPOT_NAME } from './Honeypot';

const TABS = [
  { id: 'school', label: 'ORIGIN Club' },
  { id: 'student', label: 'Student' },
  { id: 'contributor', label: 'Mentor / Partner' },
];

export default function RegistrationModal({
  isOpen,
  initialTab = 'school',
  onClose,
  onOpenPrivacy,
}) {
  const [tab, setTab] = useState(initialTab);
  const { status, errorMsg, submit, reset } = useFormSubmit();
  const sending = status === 'submitting';
  const [form, setForm] = useState({
    name: '',
    email: '',
    org: '',
    city: '',
    notes: '',
    consent: false,
  });

  // A send can finish while the pop-up is shut, so reopening keeps its result
  useEffect(() => {
    if (!isOpen || status === 'submitting' || status === 'synced') return;
    setTab(initialTab || 'school');
    if (status === 'mailto_ready') reset();
  }, [initialTab, isOpen]);

  const resetAndClose = () => {
    setForm({ name: '', email: '', org: '', city: '', notes: '', consent: false });
    reset();
    onClose();
  };

  // Once saved, any way of closing clears the form; otherwise what was typed stays
  const handleClose = status === 'synced' ? resetAndClose : onClose;

  const dialogRef = useDialog(isOpen, handleClose);

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `ORIGIN ${tab.toUpperCase()} Enquiry — ${form.name}`
  )}&body=${encodeURIComponent(
    [
      `Track: ${tab.toUpperCase()}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `School / Organisation: ${form.org}`,
      `City: ${form.city}`,
      `Notes: ${form.notes || '(none)'}`,
      `Privacy & Safeguarding Acknowledged: Yes`,
    ].join('\n')
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    submit({
      track: tab,
      name: form.name.trim(),
      email: form.email.trim(),
      org: form.org.trim(),
      city: form.city.trim(),
      notes: form.notes.trim(),
      consent: form.consent,
      hp: new FormData(e.currentTarget).get(HONEYPOT_NAME),
      submittedAt: new Date().toISOString(),
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-title"
            tabIndex={-1}
            data-lenis-prevent
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[92vh] overflow-y-auto overscroll-contain focus:outline-none border shadow-2xl bg-[#0a0a0a] text-[#f3efea]"
            style={{ borderColor: 'rgba(255,255,255,0.16)' }}
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.22em] mb-1"
                  style={{ color: 'var(--accent)' }}
                >
                  ORIGIN · PILOT COORDINATION DESK
                </div>
                <h3 id="registration-title" className="font-serif text-3xl text-white">Connect with Origin</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                aria-label="Close registration modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Role Tabs */}
            <div className="px-6 pt-4 grid grid-cols-3 gap-2">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  disabled={sending}
                  onClick={() => {
                    setTab(t.id);
                    reset();
                  }}
                  className="py-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors whitespace-nowrap"
                  style={{
                    backgroundColor: tab === t.id ? '#ffffff' : 'transparent',
                    color: tab === t.id ? '#080808' : 'rgba(255,255,255,0.72)',
                    borderColor: tab === t.id ? '#ffffff' : 'rgba(255,255,255,0.12)',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {status === 'synced' || status === 'mailto_ready' ? (
                <div className="py-7 text-center space-y-4">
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

                  <h4 ref={focusOnMount} tabIndex={-1} className="font-serif text-3xl text-white focus:outline-none">
                    {status === 'synced'
                      ? 'Enquiry Recorded'
                      : 'Enquiry Draft Ready to Send'}
                  </h4>

                  <p className="text-sm text-white/70 max-w-sm mx-auto leading-relaxed">
                    {status === 'synced' ? (
                      <>
                        Thank you, <strong>{form.name}</strong>. Your{' '}
                        {tab === 'school'
                          ? 'ORIGIN Club pilot enquiry'
                          : tab === 'student'
                          ? 'Student interest note'
                          : 'Mentor / Collaborator enquiry'}{' '}
                        has been logged directly into ORIGIN’s coordination register for{' '}
                        {SITE_CONFIG.founder.name} &amp; team to review.
                      </>
                    ) : (
                      <>
                        Thank you, <strong>{form.name}</strong>. Click below to send your
                        pre-filled enquiry directly to{' '}
                        <span className="text-white">{SITE_CONFIG.contactEmail}</span>.
                      </>
                    )}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <a
                      href={mailtoHref}
                      className="px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2"
                      style={{
                        backgroundColor: status === 'synced' ? 'transparent' : '#ffffff',
                        color: status === 'synced' ? '#ffffff' : '#080808',
                        border:
                          status === 'synced' ? '1px solid rgba(255,255,255,0.22)' : 'none',
                      }}
                    >
                      <span>
                        {status === 'synced' ? 'Also Send Email Copy' : 'Send via Email App →'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-5 py-2.5 bg-white text-black font-mono text-[10px] font-semibold uppercase tracking-[0.16em] hover:bg-white/90 transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <fieldset disabled={sending} className="min-w-0 space-y-3.5">
                    {status === 'error' && errorMsg && (
                      <div
                        ref={focusOnMount}
                        role="alert"
                        tabIndex={-1}
                        className="p-3 border border-[#e63926]/50 bg-[#e63926]/10 text-xs text-white/85 flex items-start gap-2.5 focus:outline-none"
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="reg-name" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                          Full Name *
                        </label>
                        <input
                          id="reg-name"
                          maxLength={FIELD_LIMITS.name}
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-email" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                          Email Address *
                        </label>
                        <input
                          id="reg-email"
                          maxLength={FIELD_LIMITS.email}
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@school.edu.in"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="reg-org" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                          {tab === 'school'
                            ? 'School Name *'
                            : tab === 'student'
                            ? 'School & Class *'
                            : 'Organisation / Domain *'}
                        </label>
                        <input
                          id="reg-org"
                          maxLength={FIELD_LIMITS.org}
                          required
                          value={form.org}
                          onChange={(e) => setForm({ ...form, org: e.target.value })}
                          placeholder={
                            tab === 'school'
                              ? 'School name'
                              : tab === 'student'
                              ? 'Class & School name'
                              : 'Domain / Organisation'
                          }
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-city" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                          City *
                        </label>
                        <input
                          id="reg-city"
                          maxLength={FIELD_LIMITS.city}
                          required
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g. New Delhi"
                          className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="reg-notes" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                        Notes
                      </label>
                      <textarea
                        id="reg-notes"
                        maxLength={FIELD_LIMITS.notes}
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder={
                          tab === 'school'
                            ? 'Preferred pilot window or Faculty Coordinator contact...'
                            : tab === 'student'
                            ? 'A campus/community problem you want to explore or build...'
                            : 'Mentorship domain, opportunity tip, or collaboration notes...'
                        }
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>

                    <Honeypot />

                    {/* Required Safeguarding & Privacy Acknowledgement */}
                    <label className="flex items-start gap-2.5 p-3 border border-white/10 bg-white/[0.02] text-[11px] text-white/70 cursor-pointer">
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
                        (written school approval, named Faculty Coordinator, minimum data collection,
                        and 100% student-owned IP).
                      </span>
                    </label>

                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-white/45 pt-0.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                        <span>
                          {SITE_CONFIG.sheetsWebhookUrl
                            ? 'Direct Google Sheets Logging Active'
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
                          <span>Logging Enquiry...</span>
                        </>
                      ) : (
                        <span>Submit to ORIGIN Team</span>
                      )}
                    </button>
                  </fieldset>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
