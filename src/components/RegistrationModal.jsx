import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Shield } from 'lucide-react';

const TABS = [
  { id: 'school', label: 'School E-Cell' },
  { id: 'student', label: 'Student Builder' },
  { id: 'contributor', label: 'Partner / Tech' },
];

export default function RegistrationModal({ isOpen, initialTab = 'school', onClose }) {
  const [tab, setTab] = useState(initialTab);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    org: '',
    city: 'Delhi',
    role: '',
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
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden"
            style={{
              backgroundColor: '#0B1324',
              borderColor: 'rgba(255,255,255,0.14)',
              color: '#ffffff',
            }}
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.2em] mb-1"
                  style={{ color: 'var(--accent)' }}
                >
                  ORIGIN · ONBOARDING PORTAL
                </div>
                <h3 className="font-serif text-3xl">Connect with ORIGIN</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Close registration modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Role Tabs */}
            <div className="px-6 pt-4 flex gap-2">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id);
                    setSubmitted(false);
                  }}
                  className="flex-1 py-2 px-3 rounded-xl font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors"
                  style={{
                    backgroundColor: tab === t.id ? 'var(--accent)' : 'rgba(255,255,255,0.04)',
                    color: tab === t.id ? 'var(--accent-ink)' : 'rgba(255,255,255,0.75)',
                    borderColor: tab === t.id ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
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
                    className="w-14 h-14 mx-auto rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-3xl">Expression of Interest Recorded</h4>
                  <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong>{form.name || 'Builder'}</strong>. Your{' '}
                    {tab === 'school'
                      ? 'School E-Cell registration'
                      : tab === 'student'
                      ? 'Student Builder application'
                      : 'Contributor / Partner enquiry'}{' '}
                    has been captured for review by the ORIGIN Delhi Pilot team.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em]"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@school.edu.in"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1">
                        {tab === 'school'
                          ? 'School Name *'
                          : tab === 'student'
                          ? 'School & Class *'
                          : 'Organisation / Skill Area *'}
                      </label>
                      <input
                        required
                        value={form.org}
                        onChange={(e) => setForm({ ...form, org: e.target.value })}
                        placeholder={
                          tab === 'school'
                            ? 'Delhi Public School...'
                            : tab === 'student'
                            ? 'Class 11 · School Name'
                            : 'Frontend / Backend / Mentor'
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1">
                        City *
                      </label>
                      <input
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1">
                      How would you like to collaborate?
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder={
                        tab === 'school'
                          ? 'Share preferred pilot timeline or Teacher Coordinator contact...'
                          : tab === 'student'
                          ? 'Tell us a problem you want to solve or build...'
                          : 'Share GitHub/portfolio link or mentorship availability...'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 text-[11px] text-slate-300">
                    <Shield
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    />
                    <span>
                      Minimum data collection & safeguarding: School E-Cells activate only after
                      formal written school approval and Teacher Coordinator appointment.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-transform hover:scale-[1.01]"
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
