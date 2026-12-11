import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Lock, FileCheck2, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import useDialog from '../hooks/useDialog';

export default function PrivacyNoticeModal({ isOpen, onClose }) {
  const dialogRef = useDialog(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            tabIndex={-1}
            data-lenis-prevent
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[86vh] overflow-y-auto overscroll-contain focus:outline-none border bg-[#0a0a0a] text-[#f3efea] shadow-2xl"
            style={{ borderColor: 'rgba(255,255,255,0.16)' }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 px-6 sm:px-8 py-5 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur flex items-start justify-between gap-4">
              <div>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.22em] mb-1"
                  style={{ color: 'var(--accent)' }}
                >
                  SAFEGUARDING &amp; PRIVACY CHARTER
                </div>
                <h3 id="privacy-title" className="font-serif text-3xl text-white">
                  Data, Privacy & Minor Safeguarding Notice
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors shrink-0"
                aria-label="Close privacy notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-white/75">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Minor-Safe Default',
                    desc: 'Zero private 1-on-1 adult–minor messaging; all school activity runs under a named Faculty Coordinator.',
                  },
                  {
                    icon: Lock,
                    title: 'Minimum Data Only',
                    desc: 'We collect only what you enter in our forms, to answer enquiries and review intern applications.',
                  },
                  {
                    icon: FileCheck2,
                    title: '100% Student IP',
                    desc: 'Students retain full ownership of original ideas, prototypes, code, designs, and research.',
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="p-4 border border-white/10 bg-white/[0.02] space-y-1.5"
                  >
                    <Icon className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <div className="font-sans font-semibold text-xs text-white">{title}</div>
                    <p className="text-[11px] leading-relaxed text-white/60">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-white mb-1.5">
                    01 · What Information We Collect
                  </h4>
                  <p>We collect only what you enter in the form you submit:</p>
                  <ul className="list-disc pl-5 my-2 space-y-1.5">
                    <li>
                      <span className="text-white">Enquiry (ORIGIN Club, Student, Mentor / Partner):</span>{' '}
                      name, email address, school or organisation (students: school and class),
                      city, and optional notes.
                    </li>
                    <li>
                      <span className="text-white">Intern application:</span> name, email address,
                      phone / WhatsApp number, college or school and current year, city, intern
                      track, weekly availability, an optional LinkedIn, GitHub, portfolio or resume
                      link, and your answer on why ORIGIN and what you have built or organised.
                    </li>
                  </ul>
                  <p>
                    Each entry is saved with the date and time it was sent and your acknowledgement
                    of this notice. This site does not run third-party ad trackers, behavioral
                    profiling pixels, or data brokers.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-white mb-1.5">
                    02 · How Submissions Are Stored & Used
                  </h4>
                  <p>
                    Submitted enquiries and applications are logged into ORIGIN’s restricted pilot
                    coordination register (Google Sheets) accessible solely to the Founder & Pilot
                    Coordination desk. Data is used strictly to respond to your enquiry or review
                    your application, and never sold, rented, or shared with third parties.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-white mb-1.5">
                    03 · Student & Minor Participation Rules
                  </h4>
                  <p>
                    School students under 18 do not enter independent legal agreements with ORIGIN.
                    Campus clubs operate strictly with written school leadership approval, named
                    Faculty Coordinator supervision, and parent/guardian consent in accordance with
                    school policy. Student names, photographs, or project artefacts are never
                    published without explicit documented consent.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-white mb-1.5">
                    04 · Deletion & Access Requests
                  </h4>
                  <p>
                    You (or a parent, guardian, or school administrator) may request correction or
                    complete deletion of any submitted enquiry or application record at any time by writing to{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                        'ORIGIN Data Access / Deletion Request'
                      )}`}
                      className="text-white underline"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-white/55">
                  <Mail className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                  <span>
                    Responsible Contact: {SITE_CONFIG.founder.name} ({SITE_CONFIG.founder.role})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 bg-white text-black font-mono text-[10px] font-semibold uppercase tracking-[0.16em] hover:bg-white/90 transition-colors self-start sm:self-auto"
                >
                  Close Notice
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
