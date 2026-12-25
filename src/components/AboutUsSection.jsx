import React from 'react';

const DEFAULT_BG = '/images/team/bg-default.webp';

const LEADERSHIP = [
  {
    name: 'Gurkeerat Singh',
    role: 'Founder',
    photo: '/images/team/gurkeerat-singh.webp',
    initials: 'GS',
  },
  {
    name: 'Priya Patel',
    role: 'CTO',
    photo: '/images/team/priya.webp',
    initials: 'PP',
  },
  {
    name: 'Shriya Banerjee',
    role: 'Chief Human Resource Officer',
    photo: '/images/team/shriya-banerjee.webp',
    initials: 'SB',
  },
];

const EXECUTIVES = [
  {
    name: 'Tanishka Sah',
    role: 'Executive, Events & Resource Planning',
    photo: '/images/team/tanishka.webp',
    initials: 'TS',
  },
  {
    name: 'Sofiyan Shaikh',
    role: 'Executive, Technology & Media',
    photo: '/images/team/sofiyan-shaikh.webp',
    initials: 'SS',
  },
  {
    name: 'Yachna Kamaliya',
    role: 'Executive, Digital Media & Content Creation',
    photo: '/images/team/yachna-kamaliya.webp',
    initials: 'YK',
  },
  {
    name: 'Anushka Sharma',
    role: 'Executive, Partnerships & Outreach',
    photo: '/images/team/anushka-sharma.webp',
    initials: 'AS',
  },
  {
    name: 'Archi Chovatiya',
    role: 'Executive, Human Resources (HR)',
    photo: '/images/team/archi-chovatiya.webp',
    initials: 'AC',
  },
  {
    name: 'Shriya Mishra',
    role: 'Executive, Technology & Business',
    photo: '/images/team/shriya-mishra.webp',
    initials: 'SM',
  },
];

function MemberCard({ member }) {
  return (
    <article className="group rounded-card bg-white border border-black/[0.08] overflow-hidden flex flex-col">
      <div className="relative w-full aspect-[4/4.5] overflow-hidden bg-[#1a3a42]">
        <img
          src={DEFAULT_BG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            className="relative z-10 w-full h-full object-cover object-center transition-transform duration-700 ease-apple-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="relative z-10 w-full h-full flex items-center justify-center text-white/90"
            aria-label={`${member.name}, ${member.role}`}
          >
            <span className="font-display font-bold text-[56px] tracking-[-0.04em] select-none drop-shadow-sm">
              {member.initials}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-2">
        <div>
          <p className="text-[14px] font-medium text-accent-ink">
            {member.role}
          </p>
          <h3 className="mt-1 font-display font-bold text-[22px] sm:text-[24px] leading-[1.15] tracking-[-0.025em] text-ink">
            {member.name}
          </h3>
        </div>
      </div>
    </article>
  );
}

export default function AboutUsSection() {
  return (
    <section data-tone="light" className="relative bg-mist text-ink py-14 sm:py-20 md:py-28">
      <div className="max-w-[1240px] mx-auto px-5 md:px-10">
        {/* Leadership */}
        <div className="mb-12 sm:mb-16 md:mb-24">
          <div className="max-w-[640px] mb-6 sm:mb-8 md:mb-10">
            <h2 className="t-section">Leadership.</h2>
            <p className="t-lead mt-3 sm:mt-4 text-[#6e6e73]">
              Setting the vision, technology and direction for ORIGIN.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {LEADERSHIP.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>

        {/* Executive Team */}
        <div>
          <div className="max-w-[640px] mb-6 sm:mb-8 md:mb-10">
            <h2 className="t-section">Executive team.</h2>
            <p className="t-lead mt-3 sm:mt-4 text-[#6e6e73]">
              The people running events, technology, media, partnerships and people operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {EXECUTIVES.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>

        {/* Hiring link */}
        <div className="mt-12 sm:mt-16 md:mt-20 pt-8 sm:pt-10 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-[20px] tracking-[-0.02em] text-ink">
              Want to build ORIGIN with us?
            </p>
            <p className="text-[15px] text-[#6e6e73] mt-1">
              Part-time internships open for college students and young builders.
            </p>
          </div>
          <a href="/hiring" className="btn btn-black shrink-0 self-start sm:self-auto">
            View open roles
          </a>
        </div>
      </div>
    </section>
  );
}
