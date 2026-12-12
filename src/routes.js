// Every public page, in nav and sitemap order. Plain data, so vite.config.js
// can read it too (per-page HTML, sitemap). A new page is one line here, one
// line in PAGE_COMPONENTS (App.jsx), and a rewrite in vercel.json and
// public/_redirects. Pages with `nav` get a link in the top bar and footer.
//
// Titles and descriptions use the pages' own wording. The home entry must
// match index.html (the build stops if it does not).
export const ROUTES = [
  {
    path: '/',
    page: 'home',
    title: 'ORIGIN — Youth Entrepreneurship & Innovation Network',
    description:
      'ORIGIN helps school students turn real-world problems into tested projects through approved ORIGIN Clubs, an 8-stage pathway, milestone reviews, showcases, and curated opportunity pathways.',
  },
  {
    path: '/about',
    page: 'about',
    nav: 'About',
    title: 'About ORIGIN — manifesto, six pillars and the 13-week pilot',
    description:
      'ORIGIN is a youth entrepreneurship and innovation network helping school students turn real-world problems into tested projects, not isolated one-day talks.',
  },
  {
    path: '/about-us',
    page: 'about-us',
    nav: 'About Us',
    title: 'About Us — The team behind ORIGIN',
    description:
      'Meet the founder, CTO, and executive team building ORIGIN.',
  },
  {
    path: '/schools',
    page: 'schools',
    nav: 'Schools',
    title: 'ORIGIN for schools — clear terms, rubric and principal brief',
    description:
      'Clear terms for every school. Schools keep full authority over permissions, safety and the timetable.',
  },
  {
    path: '/opportunities',
    page: 'opportunities',
    nav: 'Opportunities',
    title: 'Verified opportunities for students — ORIGIN',
    description:
      'Opportunity should not depend on who you know. Every listing links to its official source.',
  },
  {
    path: '/ideas',
    page: 'ideas',
    nav: 'Idea Box',
    title: 'Idea Box — starters, funded examples and AI helper — ORIGIN',
    description:
      'Project starters across ten categories for Classes IX to XII, real Indian companies that raised funding, and an AI helper for out-of-the-box ideas.',
  },
  {
    path: '/credits',
    page: 'credits',
    title: 'Photo credits — ORIGIN',
    description: 'Source and photographer for every stock photo used on the ORIGIN website.',
  },
  {
    path: '/hiring',
    page: 'hiring',
    nav: 'Hiring',
    title: 'Internships at ORIGIN: build ORIGIN from the ground up',
    description:
      'Four open roles for college students and young builders. Part-time and flexible around exams, remote or hybrid in India.',
  },
];

export const NAV_ROUTES = ROUTES.filter((r) => r.nav);

// Old one-page links, from when every section lived on the home page.
// Hash on "/" → where that section lives now. Hashes not listed here
// (#story, #cycle, #join, #stage-…) stay on the home page.
export const LEGACY_HASHES = {
  '#manifesto': '/about#manifesto',
  '#models': '/about#models',
  '#sprint': '/about#sprint',
  '#faq': '/about#faq',
  '#schools': '/schools',
  '#opportunities': '/opportunities',
  '#/hiring': '/hiring',
  '#hiring': '/hiring',
};

// "/about/", "/about.html" and "/index.html" name the same pages
export function normalisePath(pathname) {
  const path = pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/+$/, '$1');
  return path || '/';
}

export function findRoute(pathname) {
  const path = normalisePath(pathname);
  return ROUTES.find((r) => r.path === path) || null;
}
