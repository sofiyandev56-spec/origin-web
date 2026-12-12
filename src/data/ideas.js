// Idea Box content (December 2026).
//
// Two kinds of entry per category:
// - `starters`: idea starters written for Classes IX–XII. Each names a problem, who has it,
//   a low-cost first step a student can test at school, and the ORIGIN pathway stage it
//   starts at (an id from BUILDER_CYCLE in originData.js). `care` says when an adult must be
//   involved. No starter asks students to give medical or financial advice or to collect
//   personal data.
// - `funded`: real companies that raised funding, Indian ones first. Each was confirmed on
//   the company's own site or a reputable news source on `checked`, and `funding` states
//   only what that source says. They are examples, not endorsements or ORIGIN partners.
//   Source list: docs/IDEA_BOX_SOURCES.md. Add a company only after reading its source.

export const IDEAS_CHECKED = '2026-12-12';

export const IDEA_CATEGORIES = [
  {
    id: 'fintech',
    label: 'Fintech',
    blurb: 'Money tools that are simpler, safer and fairer.',
    starters: [
      {
        id: 'pocket-money-planner',
        title: 'Pocket money planner on paper',
        problem: 'Students run out of pocket money before the month ends and cannot say where it went.',
        who: 'Classmates who get a weekly or monthly allowance',
        firstStep:
          'Design a one-page weekly planner with three jars (spend, save, share). Ask five friends to use it for two weeks and note what they changed.',
        stage: 'problem',
        tags: ['budgeting', 'saving', 'paper prototype'],
      },
      {
        id: 'scam-explainer',
        title: 'UPI scam explainer for grandparents',
        problem: 'Older family members are targeted by fake payment requests and "refund" calls.',
        who: 'Grandparents and older neighbours who have started using UPI',
        firstStep:
          'Collect three common scam patterns from news reports, draw a one-page comic for each, and show it to two older relatives. Note which one they found clearest.',
        stage: 'idea',
        tags: ['digital safety', 'UPI', 'elders', 'awareness'],
      },
      {
        id: 'fair-checkout',
        title: 'Faster checkout for the school fair',
        problem: 'Queues at school fair stalls are long because counting change and checking payments is slow.',
        who: 'Student stall teams and visitors at school events',
        firstStep:
          'Time ten purchases at a stall during a practice event, then try a printed price card with fixed combo prices and time ten more.',
        stage: 'test',
        tags: ['events', 'payments', 'operations'],
        care: 'Run it at a teacher-approved school event. Do not handle anyone else’s payment details.',
      },
      {
        id: 'class-trip-fund',
        title: 'Clear tracker for class trip money',
        problem: 'When a class collects money for a trip, nobody can easily see what has been paid and spent.',
        who: 'Class representatives and the teacher in charge',
        firstStep:
          'Make a shared chart that shows totals only (no names) for one class event, and ask the teacher whether it saved time.',
        stage: 'build',
        tags: ['transparency', 'school', 'spreadsheet'],
        care: 'The teacher keeps the money and the records. Show totals, never who paid.',
      },
    ],
    funded: [
      {
        id: 'fampay',
        name: 'FamPay',
        country: 'India',
        what: 'A payments app for teenagers, with parents able to add money and see spending.',
        funding: 'Series A, $38 million, led by Elevation Capital (2021)',
        source: 'https://techcrunch.com/2021/06/15/fampay-a-fintech-aimed-at-teens-in-india-raises-38-million',
        sourceName: 'TechCrunch',
        checked: '2026-12-12',
      },
      {
        id: 'razorpay',
        name: 'Razorpay',
        country: 'India',
        what: 'Payments and banking tools for Indian businesses.',
        funding: 'Series F, about $375 million, co-led by Lone Pine Capital, Alkeon Capital and TCV (2021)',
        source:
          'https://razorpay.com/newsroom/razorpay-raises-375-mn-led-by-lone-pine-capital-alkeon-capital-and-tcv-valuation-increases-to-7-5-bn/',
        sourceName: 'Razorpay newsroom',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'education',
    label: 'Education',
    blurb: 'Better ways to learn, revise and teach.',
    starters: [
      {
        id: 'peer-doubt-board',
        title: 'Peer doubt board',
        problem: 'Students hesitate to ask doubts in class, so small gaps grow before exams.',
        who: 'Students in Classes IX and X preparing for board exams',
        firstStep:
          'Put up a box or a chart paper where anyone can post a doubt without a name. Senior volunteers answer three a week. Count how many doubts come in.',
        stage: 'problem',
        tags: ['peer learning', 'exams', 'anonymous'],
        care: 'Agree the rules with a teacher first, and keep it anonymous.',
      },
      {
        id: 'local-language-notes',
        title: 'Science notes in the home language',
        problem: 'Students who think in their home language struggle with textbook English terms.',
        who: 'Students who study in English but speak another language at home',
        firstStep:
          'Make a two-language glossary for one chapter (English term, home-language explanation, a sketch) and test it with three juniors.',
        stage: 'build',
        tags: ['languages', 'inclusion', 'revision'],
      },
      {
        id: 'library-finder',
        title: 'School library finder',
        problem: 'Good books sit unused because students do not know they exist or where to find them.',
        who: 'Students and the school librarian',
        firstStep:
          'With the librarian, list 30 popular books by shelf and theme on one poster, and count how many are borrowed in the following two weeks.',
        stage: 'idea',
        tags: ['reading', 'library', 'discovery'],
      },
      {
        id: 'revision-cards',
        title: 'Five-minute revision cards',
        problem: 'Revising a full chapter feels too big, so students put it off.',
        who: 'Any student revising for unit tests',
        firstStep:
          'Write ten question-and-answer cards for one chapter. Ask five classmates to use them for a week and note whether their quiz score changed.',
        stage: 'test',
        tags: ['revision', 'habits', 'study tools'],
      },
    ],
    funded: [
      {
        id: 'physicswallah',
        name: 'PhysicsWallah (PW)',
        country: 'India',
        what: 'Low-cost online and offline exam coaching, popular in smaller cities and towns.',
        funding: 'Series A, $100 million, from WestBridge and GSV Ventures (2022)',
        source:
          'https://techcrunch.com/2022/06/07/indian-edtech-physicswallah-becomes-unicorn-with-100-million-series-a-funding',
        sourceName: 'TechCrunch',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    blurb: 'Everyday wellbeing and access to care, without diagnosing anyone.',
    starters: [
      {
        id: 'water-refill-map',
        title: 'Water refill reminders',
        problem: 'Students forget to drink water during long school days, especially in summer.',
        who: 'Students and sports teams',
        firstStep:
          'Map every drinking water point in school, put up simple reminder posters near classrooms, and ask the class whether they noticed a difference.',
        stage: 'problem',
        tags: ['wellbeing', 'school campus', 'habits'],
      },
      {
        id: 'first-aid-map',
        title: 'Where is the first aid kit?',
        problem: 'In a minor accident, students and staff lose time looking for the first aid kit.',
        who: 'Everyone on the school campus',
        firstStep:
          'With the school nurse or a teacher, mark every first aid kit on a campus map and ask ten people to find the nearest one. Time them before and after.',
        stage: 'build',
        tags: ['safety', 'campus', 'maps'],
        care: 'The school nurse or a teacher checks the map. Students do not give first aid advice.',
      },
      {
        id: 'canteen-labels',
        title: 'Clear canteen food labels',
        problem: 'Students cannot easily tell which canteen items are fried, sugary or contain common allergens.',
        who: 'Students who buy food at the canteen',
        firstStep:
          'With the canteen manager, make simple picture labels for five items using the ingredients the canteen already lists. Ask students if they chose differently.',
        stage: 'idea',
        tags: ['nutrition', 'canteen', 'allergens'],
        care: 'Use only the canteen’s own ingredient information. Do not give diet or medical advice.',
      },
      {
        id: 'warm-up-routine',
        title: 'Warm-up before PE',
        problem: 'Students skip warming up before games and get small strains.',
        who: 'Students in PE periods and school teams',
        firstStep:
          'Ask the PE teacher for a five-minute warm-up, turn it into a picture poster, and see how many students follow it for two weeks.',
        stage: 'test',
        tags: ['sport', 'injury prevention', 'posters'],
        care: 'The PE teacher chooses and approves the exercises.',
      },
    ],
    funded: [
      {
        id: 'niramai',
        name: 'NIRAMAI Health Analytix',
        country: 'India',
        what: 'AI-assisted, radiation-free breast cancer screening using thermal images.',
        funding: 'Series A, $6 million, led by Dream Incubator (2019)',
        source: 'https://inc42.com/buzz/ai-driven-cancer-detection-startup-niramai-raises-6-mn-in-series-a-round',
        sourceName: 'Inc42',
        checked: '2026-12-12',
      },
      {
        id: 'tricog',
        name: 'Tricog',
        country: 'India',
        what: 'Heart-health AI that helps clinics get ECGs read quickly.',
        funding: 'Series B2, $8.5 million, from OMRON Healthcare and Sony Innovation Fund (2023)',
        source: 'https://india.entrepreneur.com/news-and-trends/tricog-raises-85-million-in-series-b2-funding/450115',
        sourceName: 'Entrepreneur India',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'climate',
    label: 'Climate and sustainability',
    blurb: 'Less waste, cleaner energy, cooler cities.',
    starters: [
      {
        id: 'waste-audit',
        title: 'One-day waste audit',
        problem: 'Schools do not know how much of their waste could be recycled or composted.',
        who: 'The school, its housekeeping staff and students',
        firstStep:
          'With housekeeping staff, sort one day’s waste from one floor into dry, wet and recyclable, weigh each, and share the numbers with the class.',
        stage: 'problem',
        tags: ['waste', 'recycling', 'data'],
        care: 'Wear gloves and do it with staff supervision.',
      },
      {
        id: 'lights-off',
        title: 'Lights-off reminder',
        problem: 'Fans and lights stay on in empty classrooms during breaks and after school.',
        who: 'Every classroom',
        firstStep:
          'Count rooms left on during lunch for one week, then add a door-handle tag and a class monitor rota, and count again.',
        stage: 'test',
        tags: ['energy', 'behaviour', 'school'],
      },
      {
        id: 'uniform-swap',
        title: 'Uniform and book swap',
        problem: 'Outgrown uniforms and old textbooks are thrown away while juniors buy new ones.',
        who: 'Families of students moving up a class',
        firstStep:
          'Run a one-afternoon swap table at a parent–teacher meeting and count how many items find a new owner.',
        stage: 'build',
        tags: ['reuse', 'circular economy', 'community'],
        care: 'Ask the school for permission and a space.',
      },
      {
        id: 'shade-map',
        title: 'Heat and shade map',
        problem: 'Some parts of the campus become too hot to use in summer.',
        who: 'Students during breaks and assemblies',
        firstStep:
          'Use a thermometer to record temperatures at six campus spots at noon for a week, mark them on a map, and suggest where shade or plants would help.',
        stage: 'problem',
        tags: ['heat', 'trees', 'mapping'],
      },
    ],
    funded: [
      {
        id: 'recykal',
        name: 'Recykal',
        country: 'India',
        what: 'A business-to-business marketplace for waste management and recycling.',
        funding: 'Raised $22 million from Morgan Stanley India and others (2022)',
        source: 'https://entrackr.com/2022/01/recykal-raises-22-mn-in-a-new-round/',
        sourceName: 'Entrackr',
        checked: '2026-12-12',
      },
      {
        id: 'log9',
        name: 'Log 9 Materials',
        country: 'India',
        what: 'Advanced battery and fuel cell technology.',
        funding: 'Series A+, $8.5 million, led by Amara Raja Batteries (2021)',
        source: 'https://mercomindia.com/log-9-materials-raises-funding',
        sourceName: 'Mercom India',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'agriculture',
    label: 'Agriculture',
    blurb: 'Help for farmers, from seed to market.',
    starters: [
      {
        id: 'school-garden-log',
        title: 'School garden growth log',
        problem: 'School gardens are started with energy but plants die when nobody tracks watering.',
        who: 'Eco clubs and the school gardener',
        firstStep:
          'Set up a simple watering and growth chart for one garden bed and photograph it weekly for a month.',
        stage: 'build',
        tags: ['gardening', 'tracking', 'eco club'],
      },
      {
        id: 'mandi-price-board',
        title: 'Vegetable price board',
        problem: 'Small sellers near school do not know whether they are charging fair prices compared with nearby markets.',
        who: 'Local vegetable vendors',
        firstStep:
          'Note the price of five vegetables at two nearby markets for a week (with an adult), and show the comparison to one vendor. Ask whether it is useful.',
        stage: 'problem',
        tags: ['markets', 'prices', 'interviews'],
        care: 'Go with an adult. Do not record vendors’ names or numbers.',
      },
      {
        id: 'seed-saving',
        title: 'Seed saving library',
        problem: 'Families who grow vegetables at home buy new seeds every season.',
        who: 'Families with kitchen gardens',
        firstStep:
          'Collect seeds from one season’s school garden, label them in envelopes, and lend them to ten families. Count how many sprout.',
        stage: 'idea',
        tags: ['seeds', 'sharing', 'kitchen garden'],
      },
      {
        id: 'compost-pit',
        title: 'Canteen compost pit',
        problem: 'Food waste from the canteen goes to landfill while the school garden needs manure.',
        who: 'The canteen and the school garden',
        firstStep:
          'With a teacher, start a small compost bin for vegetable peels from the canteen and track how long it takes to make compost.',
        stage: 'test',
        tags: ['compost', 'food waste', 'soil'],
        care: 'Do it with a teacher and keep it away from classrooms.',
      },
    ],
    funded: [
      {
        id: 'dehaat',
        name: 'DeHaat',
        country: 'India',
        what: 'Agricultural services for farmers in India, from inputs to selling produce.',
        funding: 'Series E, $60 million, co-led by Sofina Ventures and Temasek (2022)',
        source: 'https://techcrunch.com/2022/11/30/indian-agritech-dehaat-tops-700-million-valuation-in-60-million-funding',
        sourceName: 'TechCrunch',
        checked: '2026-12-12',
      },
      {
        id: 'fasal',
        name: 'Fasal',
        country: 'India',
        what: 'Technology and services for horticulture farmers.',
        funding: 'Series A, ₹100 crore (about $12 million), led by TDK Ventures and British International Investment (2023)',
        source: 'https://entrackr.com/2023/12/fasal-raises-rs-100-cr-series-a-round-led-by-tdk-ventures/',
        sourceName: 'Entrackr',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'accessibility',
    label: 'Accessibility',
    blurb: 'Make school and daily life work for everyone.',
    starters: [
      {
        id: 'ramp-audit',
        title: 'Wheelchair route check',
        problem: 'Steps, narrow doors and blocked corridors make parts of the school hard to reach.',
        who: 'Students, staff and visitors who use wheelchairs or crutches',
        firstStep:
          'With a teacher, walk the route from the gate to the library and note every step, ramp and blocked spot. Share a marked map with the school.',
        stage: 'problem',
        tags: ['mobility', 'campus', 'audit'],
      },
      {
        id: 'large-print-notices',
        title: 'Readable notice board',
        problem: 'Small print and crowded notice boards are hard to read for students with low vision.',
        who: 'Students with low vision, and everyone else',
        firstStep:
          'Redesign one notice in large, high-contrast print and ask ten people which version they could read from two metres away.',
        stage: 'test',
        tags: ['low vision', 'design', 'contrast'],
      },
      {
        id: 'sign-language-basics',
        title: 'Ten signs for every classroom',
        problem: 'Hearing students cannot greet or help classmates who use sign language.',
        who: 'Schools with deaf or hard-of-hearing students',
        firstStep:
          'Learn ten everyday signs from Indian Sign Language resources, make a poster, and teach them in one class period.',
        stage: 'idea',
        tags: ['sign language', 'inclusion', 'teaching'],
      },
      {
        id: 'audio-notes',
        title: 'Audio version of class notes',
        problem: 'Students with dyslexia or low vision find long printed notes tiring.',
        who: 'Students who learn better by listening',
        firstStep:
          'Record one chapter summary as a short audio clip and ask three classmates whether it helped them revise.',
        stage: 'build',
        tags: ['audio', 'dyslexia', 'learning'],
      },
    ],
    funded: [
      {
        id: 'thinkerbell',
        name: 'Thinkerbell Labs',
        country: 'India',
        what: 'Braille literacy devices for people who are visually impaired.',
        funding: 'Angel investment of 1.3 crore from Indian Angel Network and Anand Mahindra (2017)',
        source: 'https://www.dnaindia.com/business/report-thinkerbell-labs-raises-13-cr-from-ian-anand-mahindra-2514917',
        sourceName: 'DNA India',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'local-commerce',
    label: 'Local commerce',
    blurb: 'Help the shops and sellers around you grow.',
    starters: [
      {
        id: 'shop-menu-card',
        title: 'Menu card for the corner shop',
        problem: 'Customers do not know what a small shop sells beyond what they can see at the counter.',
        who: 'Small shops near school',
        firstStep:
          'Interview one shopkeeper, design a one-page product card with them, and count how many customers ask about something new in a week.',
        stage: 'problem',
        tags: ['small business', 'design', 'interviews'],
        care: 'Go with an adult or a friend, and only with the shopkeeper’s agreement.',
      },
      {
        id: 'student-craft-stall',
        title: 'Student craft stall',
        problem: 'Students make good crafts but have nowhere to show or sell them.',
        who: 'Student makers and visitors at school events',
        firstStep:
          'Run one stall at a school event with price tags and a feedback sheet, and record which items people liked most.',
        stage: 'test',
        tags: ['crafts', 'selling', 'events'],
        care: 'Only at a teacher-approved school event.',
      },
      {
        id: 'shop-photos',
        title: 'Better photos for local sellers',
        problem: 'Local sellers who post on messaging apps use dark, blurry photos that do not show the product.',
        who: 'Home bakers and small sellers in your neighbourhood',
        firstStep:
          'Make a one-page guide to taking product photos with a phone and natural light, and try it with one seller you know.',
        stage: 'build',
        tags: ['photography', 'marketing', 'phones'],
      },
      {
        id: 'repair-directory',
        title: 'Neighbourhood repair directory',
        problem: 'People throw things away because they do not know a nearby tailor, cobbler or repair shop.',
        who: 'Families in your area',
        firstStep:
          'List ten repair shops near school (business names and addresses only, with their permission) on one poster for the school notice board.',
        stage: 'idea',
        tags: ['repair', 'directory', 'reuse'],
      },
    ],
    funded: [
      {
        id: 'khatabook',
        name: 'Khatabook',
        country: 'India',
        what: 'A digital bookkeeping app for merchants, who can also accept online payments.',
        funding: 'Series C, $100 million, led by Tribe Capital and Moore Strategic Ventures (2021)',
        source: 'https://techcrunch.com/2021/08/23/indias-khatabook-raises-100-million-for-its-bookkeeping-platform-for-merchants/',
        sourceName: 'TechCrunch',
        checked: '2026-12-12',
      },
      {
        id: 'dukaan',
        name: 'Dukaan',
        country: 'India',
        what: 'Lets merchants set up an online store and sell digitally.',
        funding: 'Pre-Series A, $11 million, led by 640 Oxford Ventures (2021)',
        source: 'https://techcrunch.com/2021/09/05/dukaan-raises-11-million-to-help-merchants-in-india-set-up-online-stores',
        sourceName: 'TechCrunch',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'mobility',
    label: 'Mobility',
    blurb: 'Getting to school and around town, safely.',
    starters: [
      {
        id: 'school-gate-traffic',
        title: 'Calmer school gate',
        problem: 'The school gate is jammed with vehicles at dismissal, which is slow and unsafe.',
        who: 'Students, parents and the security staff',
        firstStep:
          'With a teacher, count vehicles and waiting time at the gate on three days, and suggest one change, such as staggered dismissal by class.',
        stage: 'problem',
        tags: ['traffic', 'safety', 'counting'],
        care: 'Count from inside the gate with a teacher present.',
      },
      {
        id: 'cycle-buddy',
        title: 'Cycle buddy groups',
        problem: 'Parents do not let students cycle to school alone.',
        who: 'Students who live within a few kilometres of school',
        firstStep:
          'Map where interested classmates live (area names only), suggest groups that ride together, and ask parents what would make them agree.',
        stage: 'idea',
        tags: ['cycling', 'safety', 'community'],
        care: 'Use area names only, and get parents’ and the school’s agreement.',
      },
      {
        id: 'bus-stop-info',
        title: 'Clear bus route card',
        problem: 'New students do not know which school bus or route to take.',
        who: 'New students and their families',
        firstStep:
          'With the transport office, turn the bus list into a simple route card with stop names and times, and test it with three new students.',
        stage: 'build',
        tags: ['school bus', 'information design', 'onboarding'],
      },
      {
        id: 'reflective-bags',
        title: 'Seen in the dark',
        problem: 'Students walking home in winter evenings are hard for drivers to see.',
        who: 'Students who walk or cycle home',
        firstStep:
          'Add reflective tape to five school bags and ask an adult to check from a distance how visible they are at dusk compared with plain bags.',
        stage: 'test',
        tags: ['road safety', 'visibility', 'low cost'],
        care: 'Test only in a safe place with an adult, away from traffic.',
      },
    ],
    funded: [
      {
        id: 'yulu',
        name: 'Yulu',
        country: 'India',
        what: 'Shared electric two-wheelers and battery swapping in Indian cities.',
        funding: 'Series B, $82 million, led by Magna International (2022)',
        source:
          'https://www.businesstoday.in/latest/deals/story/yulu-wants-to-get-1-lakh-e-bikes-on-the-road-with-magnas-rs-653-cr-funding-346947-2022-09-12',
        sourceName: 'Business Today',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'social-impact',
    label: 'Social impact',
    blurb: 'Problems in your community that deserve a fix.',
    starters: [
      {
        id: 'scheme-explainer',
        title: 'Scholarship explainer',
        problem: 'Students miss scholarships they qualify for because the forms and rules are confusing.',
        who: 'Students and families in your school',
        firstStep:
          'Pick one government scholarship, turn its official eligibility rules into a one-page plain-language guide, and check it with a teacher.',
        stage: 'idea',
        tags: ['scholarships', 'access', 'plain language'],
        care: 'Use only the official rules and link to the official site. Do not fill in forms for anyone.',
      },
      {
        id: 'staff-thank-you',
        title: 'Know the people who run the school',
        problem: 'Students rarely know or thank the support staff who keep the school running.',
        who: 'Housekeeping, security and office staff',
        firstStep:
          'With their agreement, make a "meet the team" board with first names and roles, and ask staff afterwards how it felt.',
        stage: 'build',
        tags: ['community', 'respect', 'school culture'],
        care: 'Ask each person first. First names and roles only, no photos without consent.',
      },
      {
        id: 'book-donation',
        title: 'Book donation drive that works',
        problem: 'Donated books pile up unsorted and never reach the children who need them.',
        who: 'Nearby government schools or community libraries',
        firstStep:
          'Ask one community library what books they actually need, collect only those for two weeks, and deliver them with a teacher.',
        stage: 'problem',
        tags: ['donations', 'reading', 'partnerships'],
        care: 'A teacher makes the contact and goes with you.',
      },
      {
        id: 'clean-corner',
        title: 'Adopt a corner',
        problem: 'One corner near school is always littered and nobody takes charge.',
        who: 'Students, neighbours and the local municipal office',
        firstStep:
          'Photograph the spot, add one bin and a sign with your eco club, and photograph it again each week for a month.',
        stage: 'test',
        tags: ['cleanliness', 'civic', 'before and after'],
        care: 'Ask the school and, if needed, the local office first. Wear gloves.',
      },
    ],
    funded: [
      {
        id: 'haqdarshak',
        name: 'Haqdarshak',
        country: 'India',
        what: 'Helps people at the last mile get government and private welfare schemes and services.',
        funding: 'Pre-Series A, ₹6.65 crore (2021)',
        source: 'https://india.entrepreneur.com/en-in/finance/haqdarshak-raises-inr-665-cr-in-pre-series-a-round/371592',
        sourceName: 'Entrepreneur India',
        checked: '2026-12-12',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI and responsible tech',
    blurb: 'Useful technology that is fair and honest about its limits.',
    starters: [
      {
        id: 'ai-fact-check',
        title: 'Check what the chatbot said',
        problem: 'Students copy chatbot answers for homework without checking whether they are right.',
        who: 'Students using AI tools for study',
        firstStep:
          'Ask a chatbot ten questions from your textbook, check each answer against the book, and make a poster of what it got wrong.',
        stage: 'problem',
        tags: ['AI literacy', 'fact-checking', 'study'],
      },
      {
        id: 'deepfake-awareness',
        title: 'Spot the fake image',
        problem: 'Edited and AI-made images spread on family groups and are believed.',
        who: 'Students and their families',
        firstStep:
          'Collect five public examples of debunked fake images from fact-checking sites, make a quiz, and try it with one class.',
        stage: 'idea',
        tags: ['misinformation', 'media literacy', 'quiz'],
      },
      {
        id: 'local-language-voice',
        title: 'Voice help in the home language',
        problem: 'Many apps only work well in English, which shuts out older relatives.',
        who: 'Family members who prefer an Indian language',
        firstStep:
          'Test three apps’ voice features in your home language with one relative, note where each fails, and share the results.',
        stage: 'test',
        tags: ['Indian languages', 'voice', 'inclusion'],
      },
      {
        id: 'screen-time',
        title: 'Screen-time agreement',
        problem: 'Students and parents argue about phone use with no shared rules.',
        who: 'Students and their parents',
        firstStep:
          'Draft a one-page family screen-time agreement template with your class, try it at home for two weeks, and write down what changed.',
        stage: 'build',
        tags: ['digital wellbeing', 'family', 'habits'],
      },
    ],
    funded: [
      {
        id: 'sarvam',
        name: 'Sarvam AI',
        country: 'India',
        what: 'Builds large language models that support Indian languages.',
        funding: '$41 million across seed and Series A; Lightspeed led the Series A (2023)',
        source: 'https://techcrunch.com/2023/12/06/indias-sarvam-ai-raises-41-million-from-lightspeed-khosla-peak-xv',
        sourceName: 'TechCrunch',
        checked: '2026-12-12',
      },
    ],
  },
];

/** Every starter with its category attached, for search and "Surprise me" */
export const ALL_STARTERS = IDEA_CATEGORIES.flatMap((cat) =>
  cat.starters.map((s) => ({ ...s, categoryId: cat.id, categoryLabel: cat.label }))
);
