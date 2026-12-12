// Content from the ORIGIN December 2026 institutional package.
// Titles are sentence case; the section components decide what shows on the
// surface and what waits behind a "details" button.

// Six pillars (Pillars section)
export const HERO_CARDS = [
  {
    id: 'clubs',
    title: 'ORIGIN Clubs',
    tag: 'The school unit',
    image: '/images/photos/clubs.webp',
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
    title: 'Project sprints',
    tag: 'Themed challenges',
    image: '/images/photos/sprints.webp',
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
    title: 'Continuity network',
    tag: 'Between schools',
    image: '/images/photos/network.webp',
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
    title: 'First 90-day pilot',
    tag: '13 weeks to test the model',
    image: '/images/photos/pilot.webp',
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
    title: 'Institutional fit',
    tag: 'What schools get',
    image: '/images/photos/fit.webp',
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
    title: 'Safeguarding and IP',
    tag: 'Student protection',
    image: '/images/photos/safeguarding.webp',
    summary:
      'Safeguarding is a core operating requirement, not an appendix. Students retain full ownership of their ideas, prototypes, code, designs, and research.',
    bullets: [
      'Official, transparent channels—no private 1-on-1 adult-minor contact',
      'Risk screening before testing; parent consent & minimum data collection',
      'Plain-language terms; zero requirement to disclose confidential IP publicly',
    ],
  },
];

// The 8-stage ORIGIN pathway (pages 3 and 5 of the December 2026 package)
export const BUILDER_CYCLE = [
  {
    id: 'problem',
    title: 'Problem',
    subtitle: 'Observe a setting, speak to users, and define one specific problem.',
    detail:
      'Projects begin with an identifiable user need or real-world challenge—distinguishing symptoms from root causes before brainstorming solutions.',
    essay: [
      'Every ORIGIN Club journey starts with problem-first thinking. Rather than forcing students to pitch buzzword startups, teams run structured observation exercises, permission-based interviews, and desk research inside their school and community.',
      'A team moves forward only when they can articulate a specific, understandable problem backed by real stakeholder observations.',
    ],
    artifact: 'Problem brief and observations',
    cadence: 'Weeks 5–6',
    supervision: 'Faculty Coordinator and School Ambassador',
    image: '/images/photos/problem.webp',
  },
  {
    id: 'idea',
    title: 'Idea',
    subtitle: 'Generate multiple options and select a feasible, ethical response.',
    detail:
      'Teams compare candidate approaches against user needs, resource constraints, safety risks, and realistic next steps.',
    essay: [
      'Good ideas survive scrutiny. During the Idea stage, student squads generate several distinct solution directions rather than falling in love with their first guess.',
      'Each candidate is filtered through an Idea Feasibility Checklist covering target users, low-cost buildability, ethical safety, and scope boundaries.',
    ],
    artifact: 'Idea note and feasibility check',
    cadence: 'Weeks 7–8',
    supervision: 'Project Lead and Faculty Coordinator',
    image: '/images/photos/idea.webp',
  },
  {
    id: 'build',
    title: 'Build',
    subtitle: 'Plan tasks and create a basic model, service flow, or prototype.',
    detail:
      'Students build tangible low-cost outputs—paper prototypes, mock-ups, software demos, or service simulations—using accessible tools.',
    essay: [
      'ORIGIN is built around learning by doing. Students never need expensive lab hardware or prior coding backgrounds to build.',
      'Working in 3–5 student squads, teams turn their validated idea into a working prototype, mock-up, or process map while maintaining a clear shared task record.',
    ],
    artifact: 'Prototype v1 and task record',
    cadence: 'Weeks 9–10',
    supervision: 'Build and Design Lead, with mentors',
    image: '/images/photos/build.webp',
  },
  {
    id: 'test',
    title: 'Test',
    subtitle: 'Seek feedback, test assumptions safely, and document iterations.',
    detail:
      'Testing is safe, lawful, and supervised. Teams log candid user feedback, screen risks, and revise from prototype v1 to v2.',
    essay: [
      'Every project undergoes risk screening before testing—prohibiting unsafe experiments, unapproved medical or financial advice, unlawful data collection, or unpermitted public deployment.',
      'Feedback leads to documented revisions in an Iteration Log, proving how evidence reshaped the team’s solution.',
    ],
    artifact: 'Test plan and iteration log',
    cadence: 'Weeks 11–12',
    supervision: 'Faculty Coordinator and reviewers',
    image: '/images/photos/test.webp',
  },
  {
    id: 'pitch',
    title: 'Pitch',
    subtitle: 'Explain the problem, solution, evidence, limitations, and next steps.',
    detail:
      'At internal showcases and review forums, rubrics reward evidence, feasibility, ethics, and iteration—not confidence or slide polish alone.',
    essay: [
      'In Week 13, teams present their complete Project Portfolio to educators, peers, and invited practitioners. Honest discussion of limitations and unknowns is treated as a strength.',
      'Reviewers score projects across 8 transparent rubric criteria and provide written next-step recommendations—never reducing a student’s worth to a single score.',
    ],
    artifact: 'Short pitch and project portfolio',
    cadence: 'Week 13 showcase',
    supervision: 'School administration and reviewers',
    image: '/images/photos/pitch.webp',
  },
  {
    id: 'connect',
    title: 'Connect',
    subtitle: 'Present work to peers across schools, educators, and mentors.',
    detail:
      'Where schools opt in, teams join inter-school peer reviews, collaborative challenges, and bounded practitioner feedback sessions.',
    essay: [
      'Campus clubs often operate in isolation. ORIGIN’s school-to-network architecture enables inter-school collaboration without removing institutional oversight.',
      'Mentors provide structured domain insights through official, transparent channels—with all external introductions strictly consented and school-approved.',
    ],
    artifact: 'Review notes and consented introductions',
    cadence: 'Inter-school network',
    supervision: 'School and ORIGIN coordination',
    image: '/images/photos/connect.webp',
  },
  {
    id: 'opportunity',
    title: 'Opportunity',
    subtitle: 'Navigate verified competitions, showcases, and learning programmes.',
    detail:
      'A curated noticeboard lists eligibility, deadlines, costs, organisers, and official sources so access never depends on personal connections.',
    essay: [
      'Many capable students miss competitions, scholarships, and showcases simply because they lack an insider network. ORIGIN bridges that gap through transparent Opportunity Navigation.',
      'Every listing includes verified eligibility and official sources—with zero implied guarantees of selection or funding.',
    ],
    artifact: 'Opportunity plan and submissions',
    cadence: 'Ongoing',
    supervision: 'Mentor and opportunity coordination',
    image: '/images/photos/opportunity.webp',
  },
  {
    id: 'venture',
    title: 'Venture',
    subtitle: 'Explore sustained development, pilots, or responsible venture formation.',
    detail:
      'Not every student project needs to become a business—but where teams show sustained promise, ORIGIN maps responsible next-stage roadmaps.',
    essay: [
      'ORIGIN’s progression ladder directs different student projects to the right next step: a stronger portfolio, an external showcase, an academic deep dive, or responsible early venture formation.',
      'Students retain ownership of their original IP, and any future commercialisation or legal decision is guided with parents, guardians, and independent professionals.',
    ],
    artifact: 'Development and governance roadmap',
    cadence: 'After the pilot',
    supervision: 'Students, guardians and advisors',
    image: '/images/photos/venture.webp',
  },
];

// First 90-day pilot (weeks 1–13)
export const SPRINT_PHASES = [
  {
    title: 'Institutional alignment',
    duration: 'Weeks 1–2',
    weeks: 2,
    desc: 'Meet school leadership, explain pilot scope, appoint the Faculty Coordinator, and confirm permissions, schedule, and safeguarding protocols.',
    deliverable: 'School feedback, approved pilot scope & named coordinator',
  },
  {
    title: 'Club formation',
    duration: 'Weeks 3–4',
    weeks: 2,
    desc: 'Invite or select the founding student cohort (10–15 students), introduce the 8-stage ORIGIN pathway, form 3–5 student squads, and establish team charters.',
    deliverable: 'School-held cohort list, team charters & baseline survey',
  },
  {
    title: 'Problem discovery',
    duration: 'Weeks 5–6',
    weeks: 2,
    desc: 'Run structured problem-framing exercises around age-appropriate themes (sustainability, accessibility, education, public services, local commerce, health, or responsible tech).',
    deliverable: 'Written problem briefs & prioritised challenge selection',
  },
  {
    title: 'Idea and feasibility',
    duration: 'Weeks 7–8',
    weeks: 2,
    desc: 'Generate multiple solution options and evaluate target users, practical feasibility, safety risks, and low-cost resource requirements.',
    deliverable: 'Idea notes & completed feasibility checklist',
  },
  {
    title: 'Build',
    duration: 'Weeks 9–10',
    weeks: 2,
    desc: 'Create low-cost physical prototypes, mock-ups, simple software demonstrations, or service walkthroughs while maintaining a shared project log.',
    deliverable: 'Working prototype v1 & documented task record',
  },
  {
    title: 'Test and iterate',
    duration: 'Weeks 11–12',
    weeks: 2,
    desc: 'Gather permitted user feedback under safe supervision, revise prototypes cleanly, and document honest limitations and trade-offs.',
    deliverable: 'Test notes & prototype v2 (or justified revised concept)',
  },
  {
    title: 'Review and next steps',
    duration: 'Week 13',
    weeks: 1,
    desc: 'Host an internal showcase and rubric-based review, compile the full pilot evaluation report with school feedback, and jointly decide to continue, revise, or pause.',
    deliverable: 'Student project portfolios, pilot evaluation & next-phase plan',
  },
];

export const JOIN_TRACKS = [
  {
    id: 'school',
    category: 'Schools and principals',
    title: 'Explore an ORIGIN Club pilot at your school',
    blurb:
      'Start with a conversation: one faculty coordinator, a 10–15 student founding cohort, modest classroom tools and full school control.',
    image: '/images/photos/school.webp',
    cta: 'Start a school conversation',
  },
  {
    id: 'student',
    category: 'Students in Classes IX–XII',
    title: 'Move from curiosity to tested projects',
    blurb:
      'No startup idea or expensive kit needed. Bring curiosity in research, design, tech or communication, and build evidence-backed prototypes in 3–5 person squads.',
    image: '/images/photos/student.webp',
    cta: 'Express student interest',
  },
  {
    id: 'contributor',
    category: 'Mentors and collaborators',
    title: 'Support student builders through approved channels',
    blurb:
      'For domain practitioners, college ecosystem partners and technical builders, helping students test ideas responsibly with a clear written scope.',
    image: '/images/photos/contributor.webp',
    cta: 'Collaborate with ORIGIN',
  },
];

// Official FAQ (section 20, pages 12–13 of the December 2026 package)
export const FAQS = [
  {
    q: 'Is ORIGIN just another school E-Cell?',
    a: 'No. The ORIGIN Club is the school-level entry point, but the model is built around continuity: a shared 8-stage progression pathway (Problem → Venture), project portfolios, milestone reviews, inter-school connectivity, and verified opportunity navigation.',
  },
  {
    q: 'Who can join ORIGIN?',
    a: 'ORIGIN Clubs are designed first for students in Classes IX–XII, through a club their school has approved. The first phase is a school pilot network in Delhi. College students and young founders are part of the longer-term plan.',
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
    q: 'Does it cost students or schools anything?',
    a: 'No ORIGIN membership fee is proposed for students. A school’s first year of affiliation is proposed to be free of ORIGIN fees, and any later terms would be agreed with the school in writing.',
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
    a: 'No. In keeping with our transparency charter, ORIGIN is currently presented as a working institutional concept and pilot proposal—not a registered company, government programme, or confirmed partner network until formally documented. It is an initiative proposing incorporation as a Section 8 (not-for-profit) company.',
  },
];
