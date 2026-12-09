export const THEMES = [
  {
    id: 'atelier-noir',
    num: '01',
    label: 'Atelier Noir',
    swatch: '#080808',
    accent: '#D94826',
    desc: 'Pitch Ink · Gallery Bone · Origin Vermilion',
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

// 6 Core Pillars for the Spector 2x3 Expanding Hover Photo Grid (aligned with ORIGIN Dec 2026 Package)
export const HERO_CARDS = [
  {
    id: 'clubs',
    title: 'ORIGIN CLUBS',
    tag: 'SCHOOL UNIT',
    code: 'CLB // 01',
    accent: '#2563EB',
    frameBg: '#1D4ED8',
    image: '/images/ecell-workshop.png',
    summary:
      'Approved school-level units (~10–15 founding students in 3–5 person project squads) operating under a named Faculty Coordinator and School Ambassador.',
    bullets: [
      'Functional roles: Ambassador, Project Lead, Research, Build & Pitch',
      'One regular session every 1–2 weeks adapted to the school timetable',
      'Open access—no prior business idea or expensive equipment required',
    ],
  },
  {
    id: 'sprints',
    title: 'PROJECT SPRINTS',
    tag: 'THEMED CHALLENGES',
    code: 'SPR // 02',
    accent: '#D94826',
    frameBg: '#991B1B',
    image: '/images/venture-sprint.png',
    summary:
      'Short, time-bound work cycles around sustainability, accessibility, education, public services, local commerce, health awareness, mobility, and responsible tech.',
    bullets: [
      'Every sprint has a defined question, deliverable, and review point',
      'Low-cost prototypes, mock-ups, software demos, or service simulations',
      'Evaluated on learning, usefulness, ethics, and iteration—not just polish',
    ],
  },
  {
    id: 'pathway',
    title: 'CONTINUITY NETWORK',
    tag: 'INTER-SCHOOL',
    code: 'NET // 03',
    accent: '#E59A1A',
    frameBg: '#18181B',
    image: '/images/pathway-blueprint.png',
    summary:
      'More than a club or isolated event: ORIGIN links campus projects with inter-school peer reviews, bounded mentor feedback, and verified opportunity pathways.',
    bullets: [
      'Shared project portfolio tracking progress across school terms',
      'Curated noticeboard of verified competitions, scholarships & showcases',
      'Not every student project needs to become a startup to be valuable',
    ],
  },
  {
    id: 'pilot',
    title: 'FIRST 90-DAY PILOT',
    tag: '13-WEEK VALIDATION',
    code: 'PLT // 90D',
    accent: '#32C77A',
    frameBg: '#14532D',
    image: '/images/delhi-pilot.png',
    summary:
      'A deliberately focused institutional pilot proving club rhythm, safeguarding, faculty workload, and measurable student outcomes before expanding.',
    bullets: [
      'Weeks 1–4: Institutional alignment & supervised club formation',
      'Weeks 5–12: Problem discovery, feasibility, build & user testing',
      'Week 13: Showcase review, pilot evaluation & continuation decision',
    ],
  },
  {
    id: 'schools',
    title: 'INSTITUTIONAL FIT',
    tag: 'WHAT SCHOOLS GET',
    code: 'SCH // 05',
    accent: '#D97706',
    frameBg: '#78350F',
    image: '/images/prestartup-fund.png',
    summary:
      'Built to support schools without replacing their authority. Zero specialist equipment required; modest local resources and full school schedule control.',
    bullets: [
      'Structured club handbook, challenge briefs, and review rubrics',
      'Zero informal money collection or unverified funding promises',
      'Schools retain full authority over permissions, consent & campus access',
    ],
  },
  {
    id: 'safeguarding',
    title: 'SAFEGUARDING & IP',
    tag: 'STUDENT PROTECTION',
    code: 'IP // 100%',
    accent: '#E5E7EB',
    frameBg: '#27272A',
    image: '/images/safeguarding-charter.png',
    summary:
      'Safeguarding is a core operating requirement, not an appendix. Students retain full ownership of their ideas, prototypes, code, designs, and research.',
    bullets: [
      'Official, transparent channels—no private 1-on-1 adult-minor contact',
      'Risk screening before testing; parent consent & minimum data collection',
      'Plain-language terms; zero requirement to disclose confidential IP publicly',
    ],
  },
];

// Aldena Hero 01/04 Cycling Highlights
export const HERO_SPOTLIGHT_TICKS = [
  {
    num: '01/04',
    title: 'Youth Innovation Network',
    copy: 'Turning real-world problems into tested projects through ORIGIN Clubs, structured challenges, and showcases.',
  },
  {
    num: '02/04',
    title: '8-Stage ORIGIN Pathway',
    copy: 'Problem → Idea → Build → Test → Pitch → Connect → Opportunity → Venture. Continuity beyond one-off events.',
  },
  {
    num: '03/04',
    title: 'First 90-Day School Pilot',
    copy: 'A disciplined 13-week school pilot testing club rhythm, safeguards, and real student portfolios before scaling.',
  },
  {
    num: '04/04',
    title: 'Safeguards & Student IP',
    copy: 'Faculty-coordinated campus clubs with minimum data collection and 100% student-owned original work.',
  },
];

// Official 8-Stage ORIGIN Pathway (Page 3 & Page 5 of Dec 2026 Package)
export const BUILDER_CYCLE = [
  {
    id: 'problem',
    num: '01',
    title: 'Problem',
    subtitle: 'Observe a setting, speak to users, and define one specific problem.',
    detail:
      'Projects begin with an identifiable user need or real-world challenge—distinguishing symptoms from root causes before brainstorming solutions.',
    essay: [
      'Every ORIGIN Club journey starts with problem-first thinking. Rather than forcing students to pitch buzzword startups, teams run structured observation exercises, permission-based interviews, and desk research inside their school and community.',
      'A team moves forward only when they can articulate a specific, understandable problem backed by real stakeholder observations.',
    ],
    artifact: 'Problem Brief & Observations',
    cadence: 'Weeks 5–6',
    supervision: 'Faculty Coordinator & School Ambassador',
    image: '/images/ecell-workshop.png',
    secondaryImage: '/images/pathway-blueprint.png',
    tint: 'rgba(10, 10, 10, 0.56)',
  },
  {
    id: 'idea',
    num: '02',
    title: 'Idea',
    subtitle: 'Generate multiple options and select a feasible, ethical response.',
    detail:
      'Teams compare candidate approaches against user needs, resource constraints, safety risks, and realistic next steps.',
    essay: [
      'Good ideas survive scrutiny. During the Idea stage, student squads generate several distinct solution directions rather than falling in love with their first guess.',
      'Each candidate is filtered through an Idea Feasibility Checklist covering target users, low-cost buildability, ethical safety, and scope boundaries.',
    ],
    artifact: 'Idea Note & Feasibility Check',
    cadence: 'Weeks 7–8',
    supervision: 'Project Lead & Faculty Coordinator',
    image: '/images/pathway-blueprint.png',
    secondaryImage: '/images/venture-sprint.png',
    tint: 'rgba(14, 12, 11, 0.58)',
  },
  {
    id: 'build',
    num: '03',
    title: 'Build',
    subtitle: 'Plan tasks and create a basic model, service flow, or prototype.',
    detail:
      'Students build tangible low-cost outputs—paper prototypes, mock-ups, software demos, or service simulations—using accessible tools.',
    essay: [
      'ORIGIN is built around learning by doing. Students never need expensive lab hardware or prior coding backgrounds to build.',
      'Working in 3–5 student squads, teams turn their validated idea into a working prototype, mock-up, or process map while maintaining a clear shared task record.',
    ],
    artifact: 'Prototype v1 & Task Record',
    cadence: 'Weeks 9–10',
    supervision: 'Build & Design Lead · Mentors',
    image: '/images/venture-sprint.png',
    secondaryImage: '/images/prestartup-fund.png',
    tint: 'rgba(10, 12, 16, 0.6)',
  },
  {
    id: 'test',
    num: '04',
    title: 'Test',
    subtitle: 'Seek feedback, test assumptions safely, and document iterations.',
    detail:
      'Testing is safe, lawful, and supervised. Teams log candid user feedback, screen risks, and revise from prototype v1 to v2.',
    essay: [
      'Every project undergoes risk screening before testing—prohibiting unsafe experiments, unapproved medical or financial advice, unlawful data collection, or unpermitted public deployment.',
      'Feedback leads to documented revisions in an Iteration Log, proving how evidence reshaped the team’s solution.',
    ],
    artifact: 'Test Plan & Iteration Log',
    cadence: 'Weeks 11–12',
    supervision: 'Faculty Coordinator & Reviewers',
    image: '/images/prestartup-fund.png',
    secondaryImage: '/images/pathway-blueprint.png',
    tint: 'rgba(16, 12, 10, 0.58)',
  },
  {
    id: 'pitch',
    num: '05',
    title: 'Pitch',
    subtitle: 'Explain the problem, solution, evidence, limitations, and next steps.',
    detail:
      'At internal showcases and review forums, rubrics reward evidence, feasibility, ethics, and iteration—not confidence or slide polish alone.',
    essay: [
      'In Week 13, teams present their complete Project Portfolio to educators, peers, and invited practitioners. Honest discussion of limitations and unknowns is treated as a strength.',
      'Reviewers score projects across 8 transparent rubric criteria and provide written next-step recommendations—never reducing a student’s worth to a single score.',
    ],
    artifact: 'Short Pitch & Project Portfolio',
    cadence: 'Week 13 Showcase',
    supervision: 'School Administration & Reviewers',
    image: '/images/delhi-pilot.png',
    secondaryImage: '/images/ecell-workshop.png',
    tint: 'rgba(10, 11, 14, 0.62)',
  },
  {
    id: 'connect',
    num: '06',
    title: 'Connect',
    subtitle: 'Present work to peers across schools, educators, and mentors.',
    detail:
      'Where schools opt in, teams join inter-school peer reviews, collaborative challenges, and bounded practitioner feedback sessions.',
    essay: [
      'Campus clubs often operate in isolation. ORIGIN’s school-to-network architecture enables inter-school collaboration without removing institutional oversight.',
      'Mentors provide structured domain insights through official, transparent channels—with all external introductions strictly consented and school-approved.',
    ],
    artifact: 'Review Notes & Consented Intros',
    cadence: 'Inter-School Network',
    supervision: 'School & ORIGIN Coordination',
    image: '/images/ecell-workshop.png',
    secondaryImage: '/images/safeguarding-charter.png',
    tint: 'rgba(12, 14, 13, 0.58)',
  },
  {
    id: 'opportunity',
    num: '07',
    title: 'Opportunity',
    subtitle: 'Navigate verified competitions, showcases, and learning programmes.',
    detail:
      'A curated noticeboard lists eligibility, deadlines, costs, organisers, and official sources so access never depends on personal connections.',
    essay: [
      'Many capable students miss competitions, scholarships, and showcases simply because they lack an insider network. ORIGIN bridges that gap through transparent Opportunity Navigation.',
      'Every listing includes verified eligibility and official sources—with zero implied guarantees of selection or funding.',
    ],
    artifact: 'Opportunity Plan & Submissions',
    cadence: 'Ongoing Pathway',
    supervision: 'Mentor & Opportunity Coordination',
    image: '/images/safeguarding-charter.png',
    secondaryImage: '/images/delhi-pilot.png',
    tint: 'rgba(13, 14, 12, 0.6)',
  },
  {
    id: 'venture',
    num: '08',
    title: 'Venture',
    subtitle: 'Explore sustained development, pilots, or responsible venture formation.',
    detail:
      'Not every student project needs to become a business—but where teams show sustained promise, ORIGIN maps responsible next-stage roadmaps.',
    essay: [
      'ORIGIN’s progression ladder directs different student projects to the right next step: a stronger portfolio, an external showcase, an academic deep dive, or responsible early venture formation.',
      'Students retain ownership of their original IP, and any future commercialisation or legal decision is guided with parents, guardians, and independent professionals.',
    ],
    artifact: 'Development & Governance Roadmap',
    cadence: 'Post-Pilot Progression',
    supervision: 'Students, Guardians & Advisors',
    image: '/images/delhi-pilot.png',
    secondaryImage: '/images/venture-sprint.png',
    tint: 'rgba(9, 10, 12, 0.62)',
  },
];

export const MARQUEE_SHOWCASES = [
  {
    id: 'origin-club',
    marquee: 'ORIGIN CLUBS   ·   SCHOOL-TO-NETWORK   ·   ',
    label: 'SECTION 06 · CAMPUS UNIT',
    year: '10–15 STUDENTS',
    title: 'The ORIGIN Club Model',
    subtitle:
      'Established only with school permission under a named Faculty Coordinator. Founding cohorts of 10–15 students collaborate in 3–5 person project squads with functional roles—not status hierarchies.',
    image: '/images/ecell-workshop.png',
    stats: [
      { k: 'Founding Cohort', v: '10–15 Students · 3–5 / Squad' },
      { k: 'Schedule', v: '1 Session Every 1–2 Weeks' },
      { k: 'Oversight', v: 'Named Faculty Coordinator' },
    ],
  },
  {
    id: 'school-engagement',
    marquee: 'INSTITUTIONAL RESPECT   ·   MODEST RESOURCES   ·   ',
    label: 'SECTION 19 · FOR SCHOOLS',
    year: 'ZERO HYPE',
    title: 'What ORIGIN Asks — And Provides',
    subtitle:
      'Schools provide a faculty point of contact, approved space, timetable alignment, and safeguarding guidance. ORIGIN provides the club framework, challenge briefs, project templates, review rubrics, and pilot evaluation report.',
    image: '/images/prestartup-fund.png',
    stats: [
      { k: 'Equipment', v: 'Classrooms & Low-Cost Tools' },
      { k: 'Authority', v: 'School Policies Take Precedence' },
      { k: 'Commitment', v: 'No Unverified Funding Claims' },
    ],
  },
  {
    id: 'expansion-phases',
    marquee: 'VALIDATE   ·   STANDARDISE   ·   NETWORK   ·   SCALE   ·   ',
    label: 'SECTION 18 · 5-PHASE STRATEGY',
    year: 'EVIDENCE-GATED',
    title: 'Five-Phase Responsible Growth',
    subtitle:
      'Phase 1: Validate in willing pilot schools → Phase 2: Standardise handbooks & rubrics → Phase 3: Build the Inter-School Network → Phase 4: Opportunity Pathways → Phase 5: Responsible Regional Scale.',
    image: '/images/delhi-pilot.png',
    stats: [
      { k: 'Phase 1–2', v: 'Validate Pilot & Standardise' },
      { k: 'Phase 3–4', v: 'Inter-School & Opportunities' },
      { k: 'Phase 5', v: 'Scale Only on Documented Proof' },
    ],
  },
];

// Official First 90-Day Pilot Design (Section 10, Page 8 — Exact Weeks 1–13 Table!)
export const SPRINT_PHASES = [
  {
    num: '001',
    title: 'Institutional Alignment',
    duration: 'WEEKS 1–2',
    desc: 'Meet school leadership, explain pilot scope, appoint the Faculty Coordinator, and confirm permissions, schedule, and safeguarding protocols.',
    deliverable: 'School feedback, approved pilot scope & named coordinator',
  },
  {
    num: '002',
    title: 'Club Formation',
    duration: 'WEEKS 3–4',
    desc: 'Invite or select the founding student cohort (10–15 students), introduce the 8-stage ORIGIN pathway, form 3–5 student squads, and establish team charters.',
    deliverable: 'School-held cohort list, team charters & baseline survey',
  },
  {
    num: '003',
    title: 'Problem Discovery',
    duration: 'WEEKS 5–6',
    desc: 'Run structured problem-framing exercises around age-appropriate themes (sustainability, accessibility, education, public services, local commerce, health, or responsible tech).',
    deliverable: 'Written problem briefs & prioritised challenge selection',
  },
  {
    num: '004',
    title: 'Idea & Feasibility',
    duration: 'WEEKS 7–8',
    desc: 'Generate multiple solution options and evaluate target users, practical feasibility, safety risks, and low-cost resource requirements.',
    deliverable: 'Idea notes & completed feasibility checklist',
  },
  {
    num: '005',
    title: 'Build',
    duration: 'WEEKS 9–10',
    desc: 'Create low-cost physical prototypes, mock-ups, simple software demonstrations, or service walkthroughs while maintaining a shared project log.',
    deliverable: 'Working prototype v1 & documented task record',
  },
  {
    num: '006',
    title: 'Test & Iterate',
    duration: 'WEEKS 11–12',
    desc: 'Gather permitted user feedback under safe supervision, revise prototypes cleanly, and document honest limitations and trade-offs.',
    deliverable: 'Test notes & prototype v2 (or justified revised concept)',
  },
  {
    num: '007',
    title: 'Review & Next Steps',
    duration: 'WEEK 13',
    desc: 'Host an internal showcase and rubric-based review, compile the full pilot evaluation report with school feedback, and jointly decide to continue, revise, or pause.',
    deliverable: 'Student project portfolios, pilot evaluation & next-phase plan',
  },
];

// Official 7 Pilot Functions + 8 Project Review Rubric Criteria (Section 17 & Appendix B)
export const NINE_DEPARTMENTS = [
  'Problem → Idea → Build → Test',
  'Pitch → Connect → Opportunity → Venture',
  'Founder & CEO',
  'Programme Operations',
  'School Relations',
  'Project & Challenge Design',
  'Technology & Digital Systems',
  'Communications & Creative',
  'Mentor & Opportunity Coordination',
];

export const STACKING_CARDS = [
  {
    id: 'governance',
    index: '01 / OPERATING MODEL & DECISION RIGHTS',
    title: 'Clear Boundaries. Schools Keep Authority.',
    quote:
      'ORIGIN supports schools rather than replacing their authority. School policies take precedence on campus, and student leaders coordinate peers strictly under adult supervision.',
    author: 'ORIGIN Governance Model',
    role: 'Section 8 & 17 — Proposed Pilot Responsibilities',
    monogram: 'O',
    tag: 'DECISION RIGHTS MATRIX',
    items: [
      {
        label: 'Participating School',
        role: 'Controls student selection, campus access, faculty coordination, safeguarding & parent consent.',
      },
      {
        label: 'ORIGIN Central Team',
        role: 'Maintains framework, challenge briefs, templates, rubric standards & verified opportunity listings.',
      },
      {
        label: 'Student Squads',
        role: 'Own project direction and builds within school-approved boundaries—never signing contracts or holding money.',
      },
    ],
  },
  {
    id: 'rubric',
    index: '02 / MEASUREMENT & REVIEW RUBRIC',
    title: 'Evidence Over Vanity Reach. 8 Review Criteria.',
    quote:
      'Participation counts and certificates never prove students built or learned anything. Every review gives written feedback and a next-step path—never using a score as a proxy for a student’s worth.',
    author: 'Appendix B — Review Standard',
    role: 'Section 11 — Meaningful Progression Indicators',
    monogram: '08',
    tag: '8 PROJECT REVIEW CRITERIA',
    departments: [
      'Problem Definition',
      'User Understanding',
      'Solution Relevance',
      'Feasibility',
      'Prototype & Evidence',
      'Iteration Quality',
      'Ethics & Safety',
      'Clear Communication',
    ],
  },
  {
    id: 'safeguarding',
    index: '03 / SAFEGUARDING, ETHICS & STUDENT IP',
    title: 'Minor-Safe Operations. 100% Student Ownership.',
    quote:
      'Safeguarding is a core operating requirement, not a policy appendix. Students retain ownership of their original ideas, prototypes, code, and designs—with zero pressure to disclose confidential details publicly.',
    author: 'Sections 9 & 15 — Protection Charter',
    role: 'Safeguarding, Privacy & Intellectual Property',
    monogram: 'IP',
    tag: 'CORE PROTECTION STANDARD',
    items: [
      {
        label: 'Safe Supervision',
        role: 'Written school approval, named faculty contact, parent consent & zero private 1-on-1 adult-minor DMs.',
      },
      {
        label: 'Risk & Privacy Controls',
        role: 'Project risk screening before testing, minimum data collection, restricted access & clear incident escalation.',
      },
      {
        label: 'Zero Overpromising',
        role: 'No unconfirmed partnerships, no informal fee collection, and no guaranteed funding or competition promises.',
      },
    ],
  },
];

export const JOIN_TRACKS = [
  {
    id: 'school',
    category: 'SCHOOLS & PRINCIPALS',
    meta: 'FIRST 90-DAY PILOT',
    title: 'Explore an ORIGIN Club pilot at your school',
    hoverText:
      'Start with an exploratory conversation—one faculty coordinator, a 10–15 student founding cohort, modest classroom tools, and full school control.',
    image: '/images/ecell-workshop.png',
    cta: 'Start School Conversation',
  },
  {
    id: 'student',
    category: 'SCHOOL STUDENTS',
    meta: '3–5 PERSON SQUADS',
    title: 'Move from curiosity to tested projects',
    hoverText:
      'No existing startup idea or expensive kit needed. Bring curiosity in research, design, tech, or communication and ship real evidence-backed prototypes.',
    image: '/images/pathway-blueprint.png',
    cta: 'Express Student Interest',
  },
  {
    id: 'contributor',
    category: 'MENTORS & COLLABORATORS',
    meta: 'BOUNDED · VERIFIED',
    title: 'Support student builders through approved channels',
    hoverText:
      'Join as a domain practitioner, college ecosystem partner, or technical builder helping students test ideas responsibly with clear written scope.',
    image: '/images/prestartup-fund.png',
    cta: 'Collaborate with ORIGIN',
  },
];

// Official FAQ directly from Section 20 (Pages 12–13 of Dec 2026 Package)
export const FAQS = [
  {
    q: 'Is ORIGIN just another school E-Cell?',
    a: 'No. The ORIGIN Club is the school-level entry point, but the model is built around continuity: a shared 8-stage progression pathway (Problem → Venture), project portfolios, milestone reviews, inter-school connectivity, and verified opportunity navigation.',
  },
  {
    q: 'Does every student need a startup idea to join?',
    a: 'No. Students can join to explore problems, learn teamwork, research, design, build, communicate, or test ideas. A project does not need to become a company to be deeply valuable.',
  },
  {
    q: 'How much time will the ORIGIN Club require?',
    a: 'A practical starting point is one regular session every one or two weeks, adjusted cleanly to the school’s timetable. The final schedule is always agreed with the participating school.',
  },
  {
    q: 'Who supervises students?',
    a: 'Each participating school appoints or approves a Faculty Coordinator and retains authority over supervision, school policies, scheduling, and parent/guardian consent requirements.',
  },
  {
    q: 'Who owns the projects and prototypes students create?',
    a: 'Students retain 100% ownership of their original ideas, prototypes, code, designs, and research. ORIGIN never claims ownership merely because work was developed through a club or challenge.',
  },
  {
    q: 'Will ORIGIN provide funding or certificates?',
    a: 'No funding commitment is established in our current proposal—ORIGIN helps students navigate verified external opportunities without promising investment. Any certificate policy is defined jointly with the school and never replaces real project evidence.',
  },
  {
    q: 'Can students from different schools collaborate?',
    a: 'Yes, inter-school challenges, peer reviews, and showcases are a core network feature—strictly subject to each school’s opt-in approval, parental consent where required, and appropriate supervision.',
  },
  {
    q: 'Is ORIGIN currently registered or government-recognised?',
    a: 'No. In keeping with our transparency charter, ORIGIN is currently presented as a working institutional concept and pilot proposal—not a registered company, government programme, or confirmed partner network until formally documented.',
  },
];
