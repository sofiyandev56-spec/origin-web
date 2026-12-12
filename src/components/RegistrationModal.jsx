import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, Mail, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import useFormSubmit, { FIELD_LIMITS, focusOnMount } from '../hooks/useFormSubmit';
import Honeypot, { HONEYPOT_NAME } from './Honeypot';
import Sheet from './Sheet';
import useDraft from '../hooks/useDraft';

const TABS = [
  { id: 'school', label: 'ORIGIN Club' },
  { id: 'student', label: 'Student' },
  { id: 'contributor', label: 'Mentor / Partner' },
];

const FIELD =
  'w-full min-h-[48px] px-4 py-3 rounded-[14px] bg-white/[0.07] border border-white/15 text-[16px] text-white placeholder:text-white/35 transition-colors focus:border-white/70 focus:bg-white/[0.1]';
const LABEL = 'block text-[14px] font-medium text-white/70 mb-1.5';
const EMPTY_FORM = { name: '', email: '', org: '', city: '', notes: '', consent: false };

export default function RegistrationModal({ isOpen, initialTab = 'school', onClose, onOpenPrivacy }) {
  const [tab, setTab] = useState(initialTab);
  const { status, errorMsg, submit, reset } = useFormSubmit();
  const sending = status === 'submitting';
  const [form, setForm, clearForm, dirty] = useDraft('origin-draft-enquiry', EMPTY_FORM, {
    saved: status === 'synced',
  });

  // A send can finish while the pop-up is shut, so reopening keeps its result
  useEffect(() => {
    if (!isOpen || status === 'submitting' || status === 'synced') return;
    setTab(initialTab || 'school');
    if (status === 'mailto_ready') reset();
  }, [initialTab, isOpen]);

  const resetAndClose = () => {
    clearForm();
    reset();
    onClose();
  };

  // Once saved, any way of closing clears the form; otherwise what was typed stays
  const handleClose = status === 'synced' ? resetAndClose : onClose;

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

  const done = status === 'synced' || status === 'mailto_ready';

  return (
    <Sheet
      open={isOpen}
      onClose={handleClose}
      title="Connect with ORIGIN"
      kicker="Pilot coordination"
      size="sm"
      closeLabel="Close registration"
    >
      {/* Who is writing: a segmented control that wraps rather than overflows */}
      {!done && (
        <div role="group" aria-label="I am writing as" className="grid grid-cols-3 gap-1 p-1 rounded-[16px] bg-white/[0.07] mb-6">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                disabled={sending}
                aria-pressed={active}
                onClick={() => {
                  setTab(t.id);
                  reset();
                }}
                className={`min-h-[44px] px-2 py-1.5 rounded-[12px] text-[14px] font-semibold leading-tight transition-colors ${
                  active ? 'bg-white text-black' : 'text-white/75 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      )}

      {done ? (
        <div className="py-6 text-center space-y-4">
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
            className="font-display font-bold text-[26px] tracking-[-0.03em] text-white focus:outline-none"
          >
            {status === 'synced' ? 'Enquiry recorded' : 'Your email is ready to send'}
          </h3>

          <p className="text-[15px] text-white/70 max-w-sm mx-auto leading-relaxed">
            {status === 'synced' ? (
              <>
                Thank you, <strong className="text-white">{form.name}</strong>. Your{' '}
                {tab === 'school'
                  ? 'ORIGIN Club pilot enquiry'
                  : tab === 'student'
                  ? 'student interest note'
                  : 'mentor or collaborator enquiry'}{' '}
                has been logged in ORIGIN’s coordination register for {SITE_CONFIG.founder.name} and
                the team to review.
              </>
            ) : (
              <>
                Thank you, <strong className="text-white">{form.name}</strong>. Send the pre-filled
                enquiry to <span className="text-white">{SITE_CONFIG.contactEmail}</span> from your
                email app.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a href={mailtoHref} className={`btn ${status === 'synced' ? 'btn-ghost-dark' : 'btn-white'}`}>
              {status === 'synced' ? 'Also send an email copy' : 'Open email app'}
            </a>
            <button type="button" onClick={resetAndClose} className="btn btn-white">
              Done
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
                className="p-4 rounded-[16px] bg-accent/15 text-[14px] text-white/90 flex items-start gap-3 focus:outline-none"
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
                <label htmlFor="reg-name" className={LABEL}>
                  Full name
                </label>
                <input
                  id="reg-name"
                  maxLength={FIELD_LIMITS.name}
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={FIELD}
                />
              </div>
              <div>
                <label htmlFor="reg-email" className={LABEL}>
                  Email
                </label>
                <input
                  id="reg-email"
                  maxLength={FIELD_LIMITS.email}
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@school.edu.in"
                  className={FIELD}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-org" className={LABEL}>
                  {tab === 'school' ? 'School name' : tab === 'student' ? 'School and class' : 'Organisation or field'}
                </label>
                <input
                  id="reg-org"
                  maxLength={FIELD_LIMITS.org}
                  required
                  value={form.org}
                  onChange={(e) => setForm({ ...form, org: e.target.value })}
                  className={FIELD}
                />
              </div>
              <div>
                <label htmlFor="reg-city" className={LABEL}>
                  City
                </label>
                <input
                  id="reg-city"
                  maxLength={FIELD_LIMITS.city}
                  required
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="e.g. New Delhi"
                  className={FIELD}
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-notes" className={LABEL}>
                Notes <span className="text-white/45 font-normal">(optional)</span>
              </label>
              <textarea
                id="reg-notes"
                maxLength={FIELD_LIMITS.notes}
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder={
                  tab === 'school'
                    ? 'Preferred pilot window or Faculty Coordinator contact'
                    : tab === 'student'
                    ? 'A campus or community problem you want to explore'
                    : 'Your field, an opportunity tip, or how you would like to help'
                }
                className={FIELD}
              />
            </div>

            <Honeypot />

            {/* Required safeguarding and privacy acknowledgement */}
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
                (written school approval, named Faculty Coordinator, minimum data collection, and
                100% student-owned IP).
              </span>
            </label>

            <button type="submit" className="btn btn-lg btn-accent w-full disabled:opacity-60">
              {sending ? (
                <>
                  <Loader2 className="animate-spin" />
                  Sending
                </>
              ) : (
                'Send to the ORIGIN team'
              )}
            </button>
            <p className="text-center text-[13px] text-white/50">
              {SITE_CONFIG.sheetsWebhookUrl
                ? 'Saved straight to ORIGIN’s coordination register.'
                : `Goes to ${SITE_CONFIG.contactEmail}.`}
            </p>
            {dirty && (
              <button
                type="button"
                onClick={(e) => {
                  // The button goes once the form is empty, so move focus to the first field
                  e.currentTarget.form.querySelector('#reg-name').focus();
                  clearForm();
                  reset();
                }}
                className="mx-auto block min-h-[44px] px-4 rounded-full text-[14px] text-white/70 underline underline-offset-4 hover:text-white"
              >
                Clear form
              </button>
            )}
          </fieldset>
        </form>
      )}
    </Sheet>
  );
}
