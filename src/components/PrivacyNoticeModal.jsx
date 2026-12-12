import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import Sheet from './Sheet';

const PRINCIPLES = [
  {
    title: 'Minor-safe default',
    desc: 'Zero private 1-on-1 adult–minor messaging; all school activity runs under a named Faculty Coordinator.',
  },
  {
    title: 'Minimum data only',
    desc: 'We collect only what you enter in our forms, to answer enquiries and review intern applications.',
  },
  {
    title: '100% student IP',
    desc: 'Students retain full ownership of original ideas, prototypes, code, designs, and research.',
  },
];

function Part({ title, children }) {
  return (
    <section>
      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-white mb-2">{title}</h3>
      {children}
    </section>
  );
}

export default function PrivacyNoticeModal({ isOpen, onClose }) {
  return (
    <Sheet
      open={isOpen}
      onClose={onClose}
      title="Data, privacy and safeguarding notice"
      kicker="Safeguarding and privacy charter"
      closeLabel="Close privacy notice"
      footer={
        <>
          <p className="text-[13px] text-white/55 mr-auto">
            Responsible contact: {SITE_CONFIG.founder.name} ({SITE_CONFIG.founder.role})
          </p>
          <button type="button" onClick={onClose} className="btn btn-white">
            Close notice
          </button>
        </>
      }
    >
      <div className="space-y-7 text-[15px] leading-relaxed text-white/75">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRINCIPLES.map(({ title, desc }) => (
            <li key={title} className="well rounded-[18px] p-4">
              <div className="text-[15px] font-semibold text-white">{title}</div>
              <p className="mt-1 text-[13px] leading-relaxed text-white/65">{desc}</p>
            </li>
          ))}
        </ul>

        <Part title="What information we collect">
          <p>We collect only what you enter in the form you submit:</p>
          <ul className="list-disc pl-5 my-2 space-y-1.5">
            <li>
              <span className="text-white">Enquiry (ORIGIN Club, Student, Mentor / Partner):</span> name,
              email address, school or organisation (students: school and class), city, and optional
              notes.
            </li>
            <li>
              <span className="text-white">Intern application:</span> name, email address, phone /
              WhatsApp number, college or school and current year, city, intern track, weekly
              availability, an optional LinkedIn, GitHub, portfolio or resume link, and your answer on
              why ORIGIN and what you have built or organised.
            </li>
          </ul>
          <p>
            Each entry is saved with the date and time it was sent and your acknowledgement of this
            notice. This site does not run third-party ad trackers, behavioral profiling pixels, or
            data brokers. It counts page visits and measures loading speed with Vercel Web Analytics
            and Speed Insights, which set no cookies and do not identify you.
          </p>
        </Part>

        <Part title="How submissions are stored and used">
          <p>
            Submitted enquiries and applications are logged into ORIGIN’s restricted pilot
            coordination register (Google Sheets) accessible solely to the Founder & Pilot
            Coordination desk. Data is used strictly to respond to your enquiry or review your
            application, and never sold, rented, or shared with third parties.
          </p>
          <p className="mt-3">
            A form you have not sent is kept as a draft in this browser tab only, and the draft is
            not sent anywhere.
          </p>
        </Part>

        <Part title="Student and minor participation rules">
          <p>
            School students under 18 do not enter independent legal agreements with ORIGIN. Campus
            clubs operate strictly with written school leadership approval, named Faculty Coordinator
            supervision, and parent/guardian consent in accordance with school policy. Student names,
            photographs, or project artefacts are never published without explicit documented
            consent.
          </p>
        </Part>

        <Part title="Deletion and access requests">
          <p>
            You (or a parent, guardian, or school administrator) may request correction or complete
            deletion of any submitted enquiry or application record at any time by writing to{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                'ORIGIN Data Access / Deletion Request'
              )}`}
              className="text-white underline underline-offset-2"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        </Part>
      </div>
    </Sheet>
  );
}
