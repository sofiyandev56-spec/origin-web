export const THEMES = [
  {
    id: 'navy-gold',
    label: 'Navy & Gold',
    swatch: '#0B1324',
    accent: '#F5A623',
    desc: 'Institutional Framework palette',
  },
  {
    id: 'obsidian',
    label: 'Obsidian Studio',
    swatch: '#050505',
    accent: '#FF4D2D',
    desc: 'Gobo & Aldena dark studio',
  },
  {
    id: 'editorial',
    label: 'Warm Editorial',
    swatch: '#F4EFE6',
    accent: '#C85A32',
    desc: 'Corso print gallery aesthetic',
  },
];

export const HERO_CARDS = [
  {
    id: 'ecells',
    title: 'ORIGIN E-CELLS',
    tag: 'SCHOOL MODEL',
    code: 'ECL // 01',
    accent: '#F5A623',
    bg: 'linear-gradient(145deg, #10203D 0%, #091122 100%)',
    image: '/images/ecell-workshop.png',
    summary:
      'School-based Entrepreneurship & Innovation Cells supervised by a Teacher Coordinator — turning entrepreneurship into a year-round discipline.',
    bullets: [
      'Hybrid general & student leadership model',
      'Formal 6-month leadership terms & handovers',
      'Weekly challenges & fortnightly team reviews',
    ],
  },
  {
    id: 'sprint',
    title: 'VENTURE SPRINT',
    tag: '12-WEEK PILOT',
    code: 'SPR // 12W',
    accent: '#38BDF8',
    bg: 'linear-gradient(145deg, #0D253F 0%, #071321 100%)',
    image: '/images/venture-sprint.png',
    summary:
      'A structured 90-day journey moving student teams from real-world problem discovery to user-tested prototypes and live mentor pitches.',
    bullets: [
      'Evidence from 10+ real user conversations',
      'Working prototype & documented test log',
      'Assessed on user learning, not just pitch polish',
    ],
  },
  {
    id: 'builders',
    title: 'STUDENTS × BUILDERS',
    tag: 'CORE MISSION',
    code: 'BLD // 03',
    accent: '#FF5E3A',
    bg: 'linear-gradient(145deg, #2D1214 0%, #110809 100%)',
    image: '/images/hero-builders.png',
    summary:
      'Connecting school students directly with builders, mentors, technical contributors, and real innovation ecosystems.',
    bullets: [
      'Execution over appearance',
      'Continuity over one-time competitions',
      'Accessible core learning for every student',
    ],
  },
  {
    id: 'delhi',
    title: 'DELHI PILOT',
    tag: 'YEAR 1 FOCUS',
    code: 'DEL // 05',
    accent: '#34D399',
    bg: 'linear-gradient(145deg, #0B2A24 0%, #061513 100%)',
    image: '/images/delhi-pilot.png',
    summary:
      'Proving the E-Cell operating model rigorously across an initial proposed cohort of 5–10 Delhi schools before national expansion.',
    bullets: [
      '90-day structured activation & review',
      'Evidence-gated city expansion criteria',
      'School-first approval & reporting discipline',
    ],
  },
  {
    id: 'fund',
    title: 'PRE-STARTUP FUND',
    tag: 'SEED SUPPORT',
    code: 'FND // 5K',
    accent: '#A78BFA',
    bg: 'linear-gradient(145deg, #1E1538 0%, #0D091A 100%)',
    image: '/images/venture-sprint.png',
    summary:
      'Proposed school-custodian micro-fund (INR 4,000–5,000 per E-Cell) for early prototyping, materials, and validation research.',
    bullets: [
      'Teacher Coordinator custodian oversight',
      'Joint review with full receipt trail',
      '100% student-owned intellectual property',
    ],
  },
  {
    id: 'safeguarding',
    title: 'SAFEGUARDING & IP',
    tag: 'GOVERNANCE',
    code: 'IP // 100%',
    accent: '#FBBF24',
    bg: 'linear-gradient(145deg, #2B210B 0%, #120E05 100%)',
    image: '/images/ecell-workshop.png',
    summary:
      'Built for minors from day one: school-approved channels, role-based data protection, and ironclad student creator IP ownership.',
    bullets: [
      'Students retain 100% ownership of original work',
      'Zero private unmonitored mentor contact',
      'Minimum data collection & parent consent',
    ],
  },
];

export const BUILDER_CYCLE = [
  {
    id: 'discover',
    num: '01',
    title: 'Discover',
    subtitle: 'Spot real problems around your campus and community.',
    detail:
      'Instead of inventing artificial startup buzzwords, student teams observe everyday friction in their schools, homes, and neighbourhoods to write crisp problem statements.',
    artifact: 'Written Problem Brief',
    image: '/images/ecell-workshop.png',
    tint: 'rgba(11, 19, 36, 0.62)',
  },
  {
    id: 'learn',
    num: '02',
    title: 'Learn',
    subtitle: 'Talk to real users before writing a single line of code.',
    detail:
      'Teams conduct at least 10 structured user conversations, map existing workarounds, and validate whether the pain is recurring and worth solving.',
    artifact: 'User Interview Log (10+)',
    image: '/images/hero-builders.png',
    tint: 'rgba(16, 26, 46, 0.64)',
  },
  {
    id: 'collaborate',
    num: '03',
    title: 'Collaborate',
    subtitle: 'Form multidisciplinary squads inside your school E-Cell.',
    detail:
      'Builders, designers, researchers, and communicators team up across classes under Teacher Coordinator supervision and School Leader mentorship.',
    artifact: 'Squad Charter & Roles',
    image: '/images/ecell-workshop.png',
    tint: 'rgba(20, 18, 30, 0.64)',
  },
  {
    id: 'build',
    num: '04',
    title: 'Build',
    subtitle: 'Turn validated hypotheses into tangible early prototypes.',
    detail:
      'Using lean tools, low-cost materials, or web/hardware stacks, teams ship an early functional demonstration backed by a practical value & sustainability model.',
    artifact: 'Working Prototype v1',
    image: '/images/venture-sprint.png',
    tint: 'rgba(12, 24, 34, 0.65)',
  },
  {
    id: 'test',
    num: '05',
    title: 'Test',
    subtitle: 'Put the prototype in real hands and log honest feedback.',
    detail:
      'Every assumption gets stress-tested with target users. Teams document what broke, what confused people, and what actually delivered value.',
    artifact: 'Usability & Test Log',
    image: '/images/hero-builders.png',
    tint: 'rgba(22, 16, 14, 0.64)',
  },
  {
    id: 'present',
    num: '06',
    title: 'Present',
    subtitle: 'Showcase evidence-backed work to mentors and peers.',
    detail:
      'At inter-school demo days and E-Cell showcases, teams are evaluated on evidence quality, iteration depth, and teamwork—never pitch theatre alone.',
    artifact: 'Demo Day Showcase',
    image: '/images/delhi-pilot.png',
    tint: 'rgba(10, 16, 30, 0.66)',
  },
  {
    id: 'improve',
    num: '07',
    title: 'Improve',
    subtitle: 'Iterate ruthlessly—pivot, refine, or return to discovery.',
    detail:
      'The ORIGIN cycle is intentionally non-linear. Students loop back to earlier stages whenever real-world feedback exposes a deeper insight.',
    artifact: 'Iteration & Pivot Record',
    image: '/images/venture-sprint.png',
    tint: 'rgba(18, 22, 18, 0.65)',
  },
  {
    id: 'scale',
    num: '08',
    title: 'Scale',
    subtitle: 'Bridge promising student ventures to real ecosystems.',
    detail:
      'Standout teams gain introductions to university incubators, industry builders, technical mentors, and transparent micro-support—while keeping 100% of their IP.',
    artifact: 'Incubation Readiness Pack',
    image: '/images/delhi-pilot.png',
    tint: 'rgba(9, 14, 26, 0.66)',
  },
];

export const MARQUEE_SHOWCASES = [
  {
    id: 'ecell-model',
    marquee: 'ORIGIN E-CELLS  ·  SCHOOL INNOVATION UNITS  ·  ',
    label: 'OPERATING MODEL',
    year: 'YEAR-ROUND',
    title: 'ORIGIN Innovation & Entrepreneurship Cells',
    subtitle:
      'Not another one-day seminar. A permanent, teacher-supervised school unit with weekly challenges, fortnightly sprint reviews, and formal 6-month student leadership transitions.',
    image: '/images/ecell-workshop.png',
    stats: [
      { k: 'Cadence', v: 'Weekly · Fortnightly · Monthly' },
      { k: 'Leadership', v: 'President, VP & 3 Functional Leads' },
      { k: 'Oversight', v: 'Dedicated Teacher Coordinator' },
    ],
  },
  {
    id: 'pre-startup-fund',
    marquee: 'PRE-STARTUP FUND  ·  100% STUDENT IP  ·  ',
    label: 'VENTURE SUPPORT',
    year: 'PROPOSED MODEL',
    title: 'Transparent School Pre-Startup Support Fund',
    subtitle:
      'A proposed INR 4,000–5,000 school-custodian micro-fund per E-Cell for materials, user research, and prototypes—paired with full receipt transparency and 100% student IP retention.',
    image: '/images/venture-sprint.png',
    stats: [
      { k: 'Proposed Pool', v: 'INR 4,000 – 5,000 / E-Cell' },
      { k: 'Custodian', v: 'School-Approved Teacher Admin' },
      { k: 'Creator IP', v: '100% Retained by Students' },
    ],
  },
  {
    id: 'delhi-pilot',
    marquee: 'DELHI PILOT  ·  PROVE IT FIRST  ·  ',
    label: 'FIRST-YEAR DIRECTION',
    year: '90-DAY PILOT',
    title: 'Evidence-First Delhi Pilot Before Scale',
    subtitle:
      'Our Year 1 priority is proving repeatable student outcomes across a focused proposed pilot of 5–10 Delhi schools before unlocking expansion into new cities.',
    image: '/images/delhi-pilot.png',
    stats: [
      { k: 'Initial Pilot', v: '5 Proposed Delhi Schools' },
      { k: 'Year 1 Goal', v: '5–10 Functioning E-Cells' },
      { k: 'Expansion Gate', v: 'Evidence & Capacity Verified' },
    ],
  },
];

export const SPRINT_PHASES = [
  {
    num: '001',
    title: 'Orientation & Problem Discovery',
    duration: 'WEEKS 1–2',
    desc: 'Students form E-Cell squads, learn problem-framing methods, and identify grounded, real-world challenges inside their campus and city.',
    deliverable: 'Written problem statement & initial user target list',
  },
  {
    num: '002',
    title: 'User Interviews & Problem Validation',
    duration: 'WEEKS 3–4',
    desc: 'Teams conduct structured interviews with at least 10 relevant users, code recurring pain points, and make an evidence-based proceed-or-pivot decision.',
    deliverable: 'Dated interview research log & recurring pain summary',
  },
  {
    num: '003',
    title: 'Solution Architecture & Business Model',
    duration: 'WEEKS 5–6',
    desc: 'Squads compare alternative solutions, map value creation and delivery channels, and outline sustainable unit economics.',
    deliverable: 'Solution concept & one-page venture canvas',
  },
  {
    num: '004',
    title: 'Prototype & Demonstration Build',
    duration: 'WEEKS 7–9',
    desc: 'Builders create tangible digital, physical, or service prototypes with guided technical mentorship and fortnightly E-Cell milestone reviews.',
    deliverable: 'Working prototype / interactive service walkthrough',
  },
  {
    num: '005',
    title: 'Real-World User Testing & Iteration',
    duration: 'WEEKS 10–11',
    desc: 'Teams run structured usability tests, capture candid user feedback themes, and ship documented prototype improvements.',
    deliverable: 'User test log & before/after iteration evidence',
  },
  {
    num: '006',
    title: 'Final Pitch, Reflection & Review',
    duration: 'WEEK 12',
    desc: 'Squads present evidence-backed journeys to teachers, mentors, and peers—evaluated on rigor, iteration, and teamwork alongside a full pilot review.',
    deliverable: 'Final showcase pitch & rubric-scored outcome pack',
  },
];

export const NINE_DEPARTMENTS = [
  'Partnerships & Institutional Relations',
  'Entrepreneurship & Innovation',
  'Research & Development',
  'Marketing & Branding',
  'Communications & Public Relations',
  'Operations & Administration',
  'Human Resources & Recruitment',
  'Technology & Digital Development',
  'Design & Creative Development',
];

export const STACKING_CARDS = [
  {
    id: 'leadership',
    index: '01 / GOVERNANCE',
    title: 'Clear Accountability From Campus to Center',
    quote:
      'Execution over appearance. Every school E-Cell, city cluster, and virtual workstream has one named accountable owner—backed by fortnightly reviews and documented handovers.',
    tag: 'TWO-ARM ORGANISATIONAL MODEL',
    items: [
      { label: 'Gurkeerat', role: 'Co-Founder & CEO — Strategy, Programmes & Major Approvals' },
      { label: 'Somesh', role: 'Co-Founder & CFO — Financial Oversight, Budgets & Accountability' },
      {
        label: 'On-Ground Chain',
        role: 'School E-Cells → School Leaders → City Leaders → State Heads → CEO',
      },
    ],
  },
  {
    id: 'departments',
    index: '02 / VIRTUAL ENGINE',
    title: 'Nine Specialised Departments — Activated by Real Workload',
    quote:
      'We do not create nominal titles just to fill an org chart. Related workstreams combine leanly until genuine school demand and verified capacity justify scaling.',
    tag: '9 DEFINED CAPABILITY ARMS',
    departments: NINE_DEPARTMENTS,
  },
  {
    id: 'safeguarding',
    index: '03 / SAFEGUARDING & IP',
    title: 'Built for Minors. 100% Student-Owned IP.',
    quote:
      'No E-Cell launches without written school approval and a school-appointed Teacher Coordinator. Student creators retain 100% ownership of their original ideas, designs, and prototypes.',
    tag: 'RESPONSIBLE OPERATIONS',
    items: [
      {
        label: 'Mandatory School Supervision',
        role: 'Written institutional approval + Teacher Coordinator oversight on every event.',
      },
      {
        label: 'Safe Communication Channels',
        role: 'Mentors interact only via approved, documented channels — zero unmonitored DMs.',
      },
      {
        label: 'Privacy-by-Design Platform',
        role: 'Minimum student data collection, RBAC access controls, and parent/guardian consent.',
      },
    ],
  },
];

export const JOIN_TRACKS = [
  {
    id: 'school',
    category: 'SCHOOLS & EDUCATORS',
    meta: 'DELHI PILOT OPEN',
    title: 'Activate an ORIGIN E-Cell at Your School',
    hoverText:
      'Bring a structured, teacher-supervised 12-week Student Venture Sprint and year-round builder cell to your campus.',
    image: '/images/ecell-workshop.png',
    cta: 'Register School Interest',
  },
  {
    id: 'student',
    category: 'SCHOOL STUDENTS',
    meta: 'CLASS 9+ LEADERS',
    title: 'Join as a Student Builder or E-Cell Leader',
    hoverText:
      'Move past theory. Discover real problems, interview users, ship prototypes, and lead your campus entrepreneurship squad.',
    image: '/images/hero-builders.png',
    cta: 'Apply as Student',
  },
  {
    id: 'contributor',
    category: 'BUILDERS & PARTNERS',
    meta: 'TECH · MENTORS · ECOSYSTEM',
    title: 'Contribute Tech, Mentorship, or Institutional Support',
    hoverText:
      'Help build our digital platform (React/Next.js, APIs, UI/UX, Security) or mentor high-school founder teams.',
    image: '/images/venture-sprint.png',
    cta: 'Partner / Contribute',
  },
];

export const FAQS = [
  {
    q: 'What is ORIGIN’s current legal and operational status?',
    a: 'Transparency is a core principle of our framework. ORIGIN (formerly Project FLINT) currently operates as an independent, unregistered, student-led initiative preparing its initial Delhi school pilot. We clearly distinguish proposed pilot targets and exploratory collaborations from completed commitments.',
  },
  {
    q: 'How is student safety and data privacy ensured inside schools?',
    a: 'Every school E-Cell requires written school administration approval and a school-appointed Teacher Coordinator. Mentors and external contributors interact strictly through approved, documented programme channels, and our digital ecosystem is designed around minimum data collection and role-based access.',
  },
  {
    q: 'Who owns the ideas and prototypes students build in ORIGIN?',
    a: 'Students retain 100% ownership of their original ideas, designs, code, and prototypes. Participation in an ORIGIN E-Cell or receiving ordinary educational mentorship never transfers student intellectual property.',
  },
  {
    q: 'Do students have to pay to join an ORIGIN E-Cell?',
    a: 'No. Core student access to E-Cells, weekly challenges, and practical entrepreneurship learning is kept accessible and inclusive—never dependent on a student’s ability to pay.',
  },
  {
    q: 'How does the proposed School Pre-Startup Support Fund work?',
    a: 'Participating schools may optionally consider an initial INR 4,000–5,000 micro-fund for the entire E-Cell (not a mandatory fee), held under school-approved Teacher Coordinator custody with joint approvals and full receipt documentation for early prototype materials.',
  },
  {
    q: 'How can technical contributors or mentors get involved?',
    a: 'We welcome student developers, UI/UX designers, architects, QA engineers, and founders across our 9 departments (4–8 hrs/week for active contributors, 2–4 hrs/month for mentors) with clear written scopes and real ownership.',
  },
];
