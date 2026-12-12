import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Sheet from './Sheet';

const STATEMENT =
  'ORIGIN is a youth entrepreneurship and innovation network helping school students turn real-world problems into tested projects, not isolated one-day talks.';

const PROPOSITION =
  'Its defining proposition is continuity: connecting school-level ORIGIN Clubs with inter-school collaboration, milestone reviews, mentors, and verified opportunity pathways.';

// Six operating principles (section 2, pages 3–4 of the December 2026 package)
const PRINCIPLES = [
  ['Learning by doing', 'Students create and test work rather than only attend sessions.'],
  ['Problem-first thinking', 'Every project begins with an identifiable real-world user need.'],
  ['Open access with safeguards', 'Transparent, age-appropriate, inclusive campus participation.'],
  ['Evidence over claims', 'Progress recorded via project artefacts, feedback & milestones.'],
  ['Continuity', 'Every activity connects to a next step, never just a certificate.'],
  ['Institutional respect', 'Schools retain full authority over permissions, schedules & safety.'],
];

function ScrubWord({ word, progress, range }) {
  // Unlit words start at 0.38: white on black at 3.3:1, readable before the scroll lights them
  const opacity = useTransform(progress, range, [0.38, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  );
}

export default function ManifestoScrub() {
  const sectionRef = useRef(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 0.8', 'end 0.6'] });
  const words = STATEMENT.split(' ');

  return (
    <section id="manifesto" ref={sectionRef} className="relative scroll-mt-20 bg-black text-white pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-20 md:pb-36">
      <div className="max-w-[1180px] mx-auto px-5 md:px-10">
        <p className="font-display font-semibold text-[26px] sm:text-[44px] md:text-[58px] leading-[1.12] sm:leading-[1.1] tracking-[-0.035em]">
          {reduce
            ? STATEMENT
            : words.map((word, i) => (
                <ScrubWord
                  key={i}
                  word={word}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                />
              ))}
        </p>

        <button type="button" onClick={() => setOpen(true)} className="btn btn-ghost-dark mt-12">
          Our six principles
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Six operating principles" kicker="Manifesto">
        <p className="text-[17px] leading-relaxed text-white/85">{PROPOSITION}</p>
        <dl className="mt-7 grid sm:grid-cols-2 gap-3">
          {PRINCIPLES.map(([title, desc]) => (
            <div key={title} className="well rounded-[18px] p-4">
              <dt className="text-[16px] font-semibold text-white">{title}</dt>
              <dd className="mt-1 text-[14px] leading-relaxed text-white/70">{desc}</dd>
            </div>
          ))}
        </dl>
      </Sheet>
    </section>
  );
}
