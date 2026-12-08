export const THEMES = [
  {
    id: 'atelier-noir',
    num: '01',
    label: 'Atelier Noir',
    swatch: '#080808',
    accent: '#C43124',
    desc: 'Pitch Ink · Gallery Bone · Editorial Vermilion',
  },
  {
    id: 'solar-chrome',
    num: '02',
    label: 'Solar Chrome',
    swatch: '#030303',
    accent: '#D4FF00',
    desc: 'Pure Pitch · Swiss Paper · Acid Chartreuse',
  },
  {
    id: 'corso-film',
    num: '03',
    label: 'Corso Film',
    swatch: '#EFECE6',
    accent: '#2F5241',
    desc: 'Warm Alabaster · Deep Espresso · Moss',
  },
];

// Color-blocked studio frames inspired directly by Gobo's editorial cards!
export const HERO_CARDS = [
  {
    id: 'ecells',
    title: 'ORIGIN E-CELLS',
    tag: 'SCHOOL UNIT',
    code: 'ECL // 01',
    accent: '#2563EB',
    frameBg: '#1D4ED8',
    image: '/images/ecell-workshop.png',
    summary:
      'Permanent school-based Entrepreneurship & Innovation Cells supervised by a Teacher Coordinator — turning entrepreneurship into a year-round studio discipline.',
    bullets: [
      'Hybrid general & student leadership model (Class 9+)',
      'Structured 6-month leadership terms & formal handovers',
      'Weekly builder challenges & fortnightly team reviews',
    ],
  },
  {
    id: 'sprint',
    title: 'VENTURE SPRINT',
    tag: '12-WEEK PILOT',
    code: 'SPR // 12W',
    accent: '#C43124',
    frameBg: '#991B1B',
    image: '/images/venture-sprint.png',
    summary:
      'A disciplined 90-day sprint guiding student squads from campus problem discovery and 10+ user interviews to tested prototypes.',
    bullets: [
      'Evidence from 10+ structured user conversations',
      'Working prototype & documented test iteration log',
      'Evaluated on user understanding, not pitch theatre',
    ],
  },
  {
    id: 'builders',
    title: 'STUDENTS × BUILDERS',
    tag: 'MANIFESTO',
    code: 'BLD // 03',
    accent: '#D4FF00',
    frameBg: '#18181B',
    image: '/images/hero-builders.png',
    summary:
      'Connecting high-school founders directly with builders, technical contributors, and real innovation ecosystems.',
    bullets: [
      'Execution over appearance',
      'Continuity over isolated one-day seminars',
      'Accessible core learning for every student',
    ],
  },
  {
    id: 'delhi',
    title: 'DELHI PILOT',
    tag: 'YEAR 1 COHORT',
    code: 'DEL // 05',
    accent: '#15803D',
    frameBg: '#14532D',
    image: '/images/delhi-pilot.png',
    summary:
      'Proving our school E-Cell operating model rigorously across a proposed 5–10 school Delhi pilot before scaling into new cities.',
    bullets: [
      '90-day structured activation & evaluation gate',
      'Expansion triggered strictly by evidence & capacity',
      'School-first written approval & monthly reporting',
    ],
  },
  {
    id: 'fund',
    title: 'PRE-STARTUP FUND',
    tag: 'MICRO-SEED',
    code: 'FND // 5K',
    accent: '#D97706',
    frameBg: '#78350F',
    image: '/images/prestartup-fund.png',
    summary:
      'Proposed INR 4,000–5,000 school-custodian micro-fund per E-Cell for early prototyping materials and validation research.',
    bullets: [
      'Teacher Coordinator custodian oversight',
      'Joint review with complete receipt transparency',
      '100% student-retained intellectual property',
    ],
  },
  {
    id: 'safeguarding',
    title: 'SAFEGUARDING & IP',
    tag: 'CHARTER',
    code: 'IP // 100%',
    accent: '#E5E7EB',
    frameBg: '#27272A',
    image: '/images/safeguarding-ip.png',
    summary:
      'Designed for minors from day one: school-approved channels, role-based data protection, and ironclad 100% student IP ownership.',
    bullets: [
      'Students retain 100% ownership of original creations',
      'Zero private unmonitored mentor communication',
      'Minimum data collection & parent/guardian consent',
    ],
  },
];

export const HERO_SPOTLIGHT_TICKS = [
  {
    num: '01/04',
    title: 'School E-Cells',
    copy: 'We build permanent, teacher-supervised entrepreneurship cells — not one-off pitch weekends.',
  },
  {
    num: '02/04',
    title: '12-Week Sprint',
    copy: 'From 10+ real user interviews to working prototypes and documented iteration logs.',
  },
  {
    num: '03/04',
    title: '100% Student IP',
    copy: 'Student builders keep full ownership of every line of code, design, and prototype they ship.',
  },
  {
    num: '04/04',
    title: 'Delhi Pilot First',
    copy: 'Proving consistent outcomes across 5–10 Delhi schools before unlocking national expansion.',
  },
];

export const BUILDER_CYCLE = [
  {
    id: 'discover',
    num: '01',
    title: 'Discover',
    subtitle: 'Spot real friction inside your campus and neighbourhood.',
    detail:
      'Students stop inventing artificial startup jargon and start observing real operational problems around their school, community, and daily life.',
    essay: [
      'Most youth entrepreneurship programmes start with a slide template and a buzzword. ORIGIN starts with quiet observation. During the first two weeks inside a school E-Cell, student teams document everyday inefficiencies across classrooms, transport, local commerce, and sustainability.',
      'No idea is pitched until the problem itself can be stated clearly in two sentences without jargon. Teams learn that sharp problem discovery is already half the venture.',
    ],
    artifact: 'Written Problem Brief',
    cadence: 'Weeks 1–2',
    supervision: 'Teacher Coordinator & School Leader',
    image: '/images/ecell-workshop.png',
    secondaryImage: '/images/hero-builders.png',
    tint: 'rgba(10, 10, 10, 0.56)',
  },
  {
    id: 'learn',
    num: '02',
    title: 'Learn',
    subtitle: 'Interview real users before writing a single line of code.',
    detail:
      'Teams conduct at least 10 structured, consent-aware user interviews, map existing workarounds, and check whether the pain is recurring.',
    essay: [
      'Assumptions fail fast when exposed to honest users. In the Learn phase, student squads step outside their friend circle to speak with at least ten real stakeholders experiencing the problem.',
      'Each conversation is logged with dates, recurring pain patterns, and existing alternatives—giving students concrete evidence to proceed, narrow scope, or pivot early.',
    ],
    artifact: 'User Interview Log (10+)',
    cadence: 'Weeks 3–4',
    supervision: 'E-Cell Innovation Lead',
    image: '/images/hero-builders.png',
    secondaryImage: '/images/venture-sprint.png',
    tint: 'rgba(14, 12, 11, 0.58)',
  },
  {
    id: 'collaborate',
    num: '03',
    title: 'Collaborate',
    subtitle: 'Assemble multidisciplinary squads inside your school E-Cell.',
    detail:
      'Builders, designers, researchers, and communicators team up across grades under structured roles and fortnightly E-Cell accountability.',
    essay: [
      'Great ventures rarely come from isolated solo work. ORIGIN E-Cells match complementary skills—pairing a coder with a researcher, a designer, and a storyteller.',
      'Every squad defines clear responsibilities and meets fortnightly inside school-approved sessions so progress never stalls between exams.',
    ],
    artifact: 'Squad Charter & Milestones',
    cadence: 'Fortnightly Cadence',
    supervision: 'E-Cell President & Teacher Coordinator',
    image: '/images/ecell-workshop.png',
    secondaryImage: '/images/delhi-pilot.png',
    tint: 'rgba(12, 14, 13, 0.58)',
  },
  {
    id: 'build',
    num: '04',
    title: 'Build',
    subtitle: 'Turn validated insights into a working early prototype.',
    detail:
      'Using lean digital stacks, low-cost materials, or service walkthroughs, teams build a functional demonstration backed by a practical model.',
    essay: [
      'Theory ends where prototyping begins. Between Weeks 7 and 9, squads translate their validated solution into something a user can actually click, hold, or walk through.',
      'Where schools opt into the proposed INR 4,000–5,000 Pre-Startup Support Fund, teams can request transparent micro-grants for essential prototype components under Teacher Coordinator custody.',
    ],
    artifact: 'Working Prototype v1',
    cadence: 'Weeks 7–9',
    supervision: 'Technical Mentors & E-Cell Lead',
    image: '/images/venture-sprint.png',
    secondaryImage: '/images/hero-builders.png',
    tint: 'rgba(10, 12, 16, 0.6)',
  },
  {
    id: 'test',
    num: '05',
    title: 'Test',
    subtitle: 'Put the prototype in real hands and log every flaw.',
    detail:
      'Every hypothesis gets tested with target users. Squads record where users hesitate, what breaks, and what genuinely saves them time.',
    essay: [
      'A prototype sitting on a laptop teaches nothing. Teams run structured user tests, capture unfiltered feedback themes, and document exact before-and-after changes.',
      'Failure in testing is celebrated as high-value evidence—proving the team actually engaged with reality instead of rehearsing a fictional pitch.',
    ],
    artifact: 'Usability & Iteration Log',
    cadence: 'Weeks 10–11',
    supervision: 'E-Cell Mentors',
    image: '/images/hero-builders.png',
    secondaryImage: '/images/ecell-workshop.png',
    tint: 'rgba(16, 12, 10, 0.58)',
  },
  {
    id: 'present',
    num: '06',
    title: 'Present',
    subtitle: 'Showcase evidence-backed work to mentors and peers.',
    detail:
      'At school showcases and inter-school demo days, squads are judged on evidence depth, iteration quality, and execution—never slide gloss alone.',
    essay: [
      'Week 12 culminates in an honest Demo Day. Instead of flashy claims, student teams walk teachers, peers, and visiting builders through their original problem brief, interview evidence, prototype demo, and test log.',
      'Assessment rubrics explicitly weight user understanding, iteration speed, and teamwork over theatrical presentation polish.',
    ],
    artifact: 'Demo Day Showcase Pack',
    cadence: 'Week 12',
    supervision: 'School Administration & Mentors',
    image: '/images/delhi-pilot.png',
    secondaryImage: '/images/ecell-workshop.png',
    tint: 'rgba(10, 11, 14, 0.62)',
  },
  {
    id: 'improve',
    num: '07',
    title: 'Improve',
    subtitle: 'Loop back, sharpen the model, and ship version two.',
    detail:
      'The ORIGIN cycle is intentionally iterative. Teams return to discovery or prototyping whenever user evidence uncovers a sharper insight.',
    essay: [
      'Real builders do not stop after one demo day. Following structured reflection and mentor critique, squads decide deliberately whether to refine their product, pivot to an adjacent problem, or archive what they learned.',
      'Outgoing student leaders complete formal 6-month handovers so institutional knowledge compounds across cohorts.',
    ],
    artifact: 'Iteration & Pivot Record',
    cadence: 'Post-Sprint Review',
    supervision: 'School Leader & E-Cell Core',
    image: '/images/venture-sprint.png',
    secondaryImage: '/images/delhi-pilot.png',
    tint: 'rgba(13, 14, 12, 0.6)',
  },
  {
    id: 'scale',
    num: '08',
    title: 'Scale',
    subtitle: 'Connect standout student ventures to wider ecosystems.',
    detail:
      'Promising student teams gain warm introductions to university incubators, founders, and technical specialists — while keeping 100% of their IP.',
    essay: [
      'When a student project shows sustained real-world traction, ORIGIN opens doors to technical networks, university innovation ecosystems, and experienced founders.',
      'Crucially, ORIGIN never claims automatic equity or IP over student work. Every creator keeps complete ownership unless they independently choose a separate, parent-reviewed written agreement.',
    ],
    artifact: 'Ecosystem Readiness Pack',
    cadence: 'Post-Pilot Track',
    supervision: 'Central ORIGIN Leadership',
    image: '/images/delhi-pilot.png',
    secondaryImage: '/images/hero-builders.png',
    tint: 'rgba(9, 10, 12, 0.62)',
  },
];

export const MARQUEE_SHOWCASES = [
  {
    id: 'ecell-model',
    marquee: 'Origin E-Cells   ·   School Innovation Units   ·   ',
    label: 'OPERATING MODEL',
    year: 'YEAR-ROUND',
    title: 'Origin E-Cells',
    subtitle:
      'A permanent, teacher-supervised school unit replacing one-day motivational talks with weekly challenges, fortnightly sprint meetings, and real student ownership.',
    image: '/images/ecell-workshop.png',
    stats: [
      { k: 'Cadence', v: 'Weekly · Fortnightly · Monthly' },
      { k: 'Leadership', v: 'President, VP & 3 Leads' },
      { k: 'Oversight', v: 'Teacher Coordinator' },
    ],
  },
  {
    id: 'pre-startup-fund',
    marquee: 'Pre-Startup Fund   ·   100% Student IP   ·   ',
    label: 'VENTURE SUPPORT',
    year: 'PROPOSED',
    title: 'Pre-Startup Micro-Fund',
    subtitle:
      'A proposed INR 4,000–5,000 school-custodian micro-fund per E-Cell dedicated to early prototypes and validation — with complete receipts and 100% student IP retention.',
    image: '/images/venture-sprint.png',
    stats: [
      { k: 'Proposed Pool', v: 'INR 4,000–5,000 / E-Cell' },
      { k: 'Custodian', v: 'School-Approved Admin' },
      { k: 'Creator IP', v: '100% Student-Owned' },
    ],
  },
  {
    id: 'delhi-pilot',
    marquee: 'Delhi Pilot   ·   Prove It First   ·   ',
    label: 'YEAR 1 DIRECTION',
    year: '90-DAY PILOT',
    title: 'Delhi Pilot Cohort',
    subtitle:
      'Before expanding to new cities, our Year 1 focus is proving repeatable execution across an initial proposed cohort of 5–10 functioning Delhi schools.',
    image: '/images/delhi-pilot.png',
    stats: [
      { k: 'Initial Pilot', v: '5 Proposed Delhi Schools' },
      { k: 'Year 1 Goal', v: '5–10 Active E-Cells' },
      { k: 'Scale Gate', v: 'Evidence & Capacity Only' },
    ],
  },
];

export const SPRINT_PHASES = [
  {
    num: '001',
    title: 'Orientation & Problem Discovery',
    duration: 'WEEKS 1–2',
    desc: 'Students form E-Cell squads, learn grounded problem framing, and identify recurring real-world friction across their campus and city.',
    deliverable: 'Written problem brief & initial stakeholder list',
  },
  {
    num: '002',
    title: 'User Interviews & Problem Validation',
    duration: 'WEEKS 3–4',
    desc: 'Squads interview at least 10 relevant users, map existing alternatives, and record an evidence-backed decision to proceed or pivot.',
    deliverable: 'Dated user interview log & recurring pain synthesis',
  },
  {
    num: '003',
    title: 'Solution Architecture & Business Model',
    duration: 'WEEKS 5–6',
    desc: 'Teams compare candidate approaches, define value creation and delivery, and map a simple, realistic sustainability model.',
    deliverable: 'Solution concept & one-page venture model',
  },
  {
    num: '004',
    title: 'Prototype & Demonstration Build',
    duration: 'WEEKS 7–9',
    desc: 'Builders ship a clickable, physical, or service prototype with fortnightly E-Cell milestone reviews and technical mentor guidance.',
    deliverable: 'Demonstrable prototype / interactive walkthrough',
  },
  {
    num: '005',
    title: 'User Testing & Documented Iteration',
    duration: 'WEEKS 10–11',
    desc: 'Squads run real usability tests, code candid feedback themes, and document concrete revisions between version one and version two.',
    deliverable: 'User test log & documented iteration changes',
  },
  {
    num: '006',
    title: 'Final Pitch, Reflection & Pilot Review',
    duration: 'WEEK 12',
    desc: 'Teams present evidence-backed outcomes to teachers, mentors, and peers — evaluated on learning depth and execution alongside full E-Cell review.',
    deliverable: 'Final showcase pitch & rubric-scored evidence pack',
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
      'Execution over appearance. Every school E-Cell, city cluster, and virtual department has one named accountable owner — backed by fortnightly reviews and structured handovers.',
    author: 'Gurkeerat & Somesh',
    role: 'Co-Founder & CEO  ·  Co-Founder & CFO',
    monogram: 'G×S',
    tag: 'TWO-ARM ORGANISATIONAL MODEL',
    items: [
      { label: 'Gurkeerat', role: 'Co-Founder & CEO — Strategy, Programmes & Major Approvals' },
      { label: 'Somesh', role: 'Co-Founder & CFO — Financial Oversight & Accountability' },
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
      'We never invent nominal titles just to fill an org chart. Related workstreams combine leanly until genuine school demand and verified capacity justify scaling.',
    author: 'ORIGIN Operations',
    role: 'Lean Departmental Execution Model',
    monogram: '09',
    tag: '9 DEFINED CAPABILITY ARMS',
    departments: NINE_DEPARTMENTS,
  },
  {
    id: 'safeguarding',
    index: '03 / SAFEGUARDING & IP',
    title: 'Built for Minors. 100% Student-Owned IP.',
    quote:
      'No E-Cell launches without written school approval and a school-appointed Teacher Coordinator. Student creators retain 100% ownership of their original ideas, designs, and prototypes.',
    author: 'ORIGIN Charter',
    role: 'Safeguarding, Privacy & Creator Rights',
    monogram: 'IP',
    tag: 'RESPONSIBLE OPERATIONS',
    items: [
      {
        label: 'School Supervision',
        role: 'Written administration approval + Teacher Coordinator on every activity.',
      },
      {
        label: 'Approved Channels Only',
        role: 'Documented mentor interaction — zero private unmonitored contact.',
      },
      {
        label: 'Privacy-by-Design',
        role: 'Minimum data collection, RBAC access controls, and parent consent.',
      },
    ],
  },
];

export const JOIN_TRACKS = [
  {
    id: 'school',
    category: 'SCHOOLS',
    meta: 'DELHI PILOT · 2026',
    title: 'Activate an ORIGIN E-Cell on your campus',
    hoverText:
      'Launch a structured, teacher-supervised 12-week Student Venture Sprint and year-round builder unit at your school.',
    image: '/images/ecell-workshop.png',
    cta: 'Register School Interest',
  },
  {
    id: 'student',
    category: 'STUDENTS',
    meta: 'CLASS 9+ LEADERS',
    title: 'Build real prototypes instead of slide decks',
    hoverText:
      'Discover campus problems, run 10+ user interviews, ship working prototypes, and lead your school entrepreneurship cell.',
    image: '/images/hero-builders.png',
    cta: 'Apply as Student',
  },
  {
    id: 'contributor',
    category: 'BUILDERS & PARTNERS',
    meta: 'TECH · MENTORS',
    title: 'Engineer the platform or mentor young founders',
    hoverText:
      'Contribute frontend, backend, UI/UX, or security review (4–8 hrs/wk) or mentor high-school teams through approved channels.',
    image: '/images/venture-sprint.png',
    cta: 'Partner / Contribute',
  },
];

export const FAQS = [
  {
    q: 'What is ORIGIN’s current legal and operational status?',
    a: 'Transparency is built into our charter. ORIGIN (formerly Project FLINT) currently operates as an independent, unregistered, student-led initiative preparing its initial Delhi school pilot. Proposed targets and exploratory discussions are never presented as confirmed commitments.',
  },
  {
    q: 'How is student safety and data privacy protected inside schools?',
    a: 'Every school E-Cell requires written school administration approval and a school-appointed Teacher Coordinator. Mentors interact strictly through approved, documented programme channels, and platform data follows strict minimum-collection and role-based access rules.',
  },
  {
    q: 'Who owns the ideas and prototypes students build in ORIGIN?',
    a: 'Students retain 100% ownership of their original ideas, designs, code, and prototypes. Participating in an ORIGIN E-Cell or receiving mentorship never transfers intellectual property.',
  },
  {
    q: 'Do students have to pay to join an ORIGIN E-Cell?',
    a: 'No. Core student access to E-Cells, weekly challenges, and practical entrepreneurship learning is kept accessible and never gated by a student’s ability to pay.',
  },
  {
    q: 'How does the proposed School Pre-Startup Support Fund work?',
    a: 'Participating schools may optionally consider an INR 4,000–5,000 micro-fund for the whole E-Cell, administered under Teacher Coordinator custody with joint approvals and full receipt documentation for prototype materials.',
  },
  {
    q: 'How can technical contributors or mentors participate?',
    a: 'We welcome student developers, UI/UX designers, architects, QA engineers, and experienced founders across our 9 departments with clear written scopes and documented handover standards.',
  },
];
