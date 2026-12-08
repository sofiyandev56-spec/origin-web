import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Shield } from 'lucide-react';

const TABS = [
  { id: 'school', label: 'ORIGIN Club' },
  { id: 'student', label: 'Student' },
  { id: 'contributor', label: 'Mentor / Partner' },
];

export default function RegistrationModal({ isOpen, initialTab = 'school', onClose }) {
  const [tab, setTab] = useState(initialTab);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    org: '',
    city: 'Delhi',
    notes: '',
  });

  useEffect(() => {
    setTab(initialTab || 'school');
    setSubmitted(false);
  }, [initialTab, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border shadow-2xl overflow-hidden bg-[#0a0a0a] text-[#f3efea]"
            style={{ borderColor: 'rgba(255,255,255,0.16)' }}
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.22em] mb-1"
                  style={{ color: 'var(--accent)' }}
                >
                  ORIGIN · ONBOARDING DESK
                </div>
                <h3 className="font-serif text-3xl">Connect with Origin</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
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
                  onClick={() => {
                    setTab(t.id);
                    setSubmitted(false);
                  }}
                  className="py-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors whitespace-nowrap"
                  style={{
                    backgroundColor: tab === t.id ? 'var(--accent)' : 'transparent',
                    color: tab === t.id ? 'var(--accent-ink)' : 'rgba(255,255,255,0.72)',
                    borderColor: tab === t.id ? 'var(--accent)' : 'rgba(255,255,255,0.12)',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div
                    className="w-12 h-12 mx-auto border flex items-center justify-center"
                    style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                  >
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-3xl">Expression of Interest Logged</h4>
                  <p className="text-sm text-white/70 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong>{form.name || 'Builder'}</strong>. Your{' '}
                    {tab === 'school'
                      ? 'ORIGIN Club pilot enquiry'
                      : tab === 'student'
                      ? 'Student interest note'
                      : 'Mentor / Collaborator enquiry'}{' '}
                    is ready to send directly to the ORIGIN team.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <a
                      href={`mailto:hello@originnetwork.in?subject=${encodeURIComponent(
                        `ORIGIN ${tab.toUpperCase()} Enquiry — ${form.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name}\nEmail: ${form.email}\nOrganisation/School: ${form.org}\nCity: ${form.city}\nNotes: ${form.notes}`
                      )}`}
                      className="px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      Open in Email App →
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 border border-white/20 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                        Email Address *
                      </label>
                      <input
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
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                        {tab === 'school'
                          ? 'School Name *'
                          : tab === 'student'
                          ? 'School & Class *'
                          : 'Organisation / Skill *'}
                      </label>
                      <input
                        required
                        value={form.org}
                        onChange={(e) => setForm({ ...form, org: e.target.value })}
                        placeholder={
                          tab === 'school'
                            ? 'School name'
                            : tab === 'student'
                            ? 'Class 11 · School'
                            : 'Frontend / Design / Mentor'
                        }
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                        City *
                      </label>
                      <input
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                      Notes
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder={
                        tab === 'school'
                          ? 'Preferred pilot window or Teacher Coordinator contact...'
                          : tab === 'student'
                          ? 'A campus problem you want to investigate or build...'
                          : 'Portfolio / GitHub link or mentorship availability...'
                      }
                      className="w-full px-3.5 py-2.5 bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 p-3 border border-white/10 bg-white/[0.02] text-[11px] text-white/65">
                    <Shield
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    />
                    <span>
                      Safeguarding standard: ORIGIN Clubs open strictly with written school
                      permission, a named Faculty Coordinator, and parent/guardian consent where
                      required.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    Submit to ORIGIN Team
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
