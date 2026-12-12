# ORIGIN website: production plan

Written Friday 11 December 2026. Target: production-ready by Monday 14 December.

## Ground rules for every part

- **Keep:** black and white with the vermilion accent, section order, copy, and the signature pieces (particle logo, story scroll, pathway wheel, footer slash).
- **Replace (owner, 11 December):** the Instrument Serif headlines, in parts 6 and 7, including `public/404.html` and the font request in `index.html`. Proposed: the system font (SF Pro on Apple devices, Inter elsewhere) in heavy weights.
- **Apple design (`apple-design` skill):** applied on top of that. Glass for navigation, menus and pop-ups only; capsule buttons; concentric corners; spring motion; system font for body text.
- **No invented content:** no fake stats, testimonials, partners or schools.
- **Done means checked:** `npm run build` passes and the change is looked at in the browser at 375, 1024 and 1440 px wide.

## 1. Needed from the organisation (blocks launch)

| Item | Why |
|---|---|
| A working contact email | **Done (Dec 2026):** the CTO gave `contact.originclub@gmail.com`; the site now uses it. The Principal PDF was remade on 12 December with the same address (source in `docs/principal-summary/`); no other use of the old `contact@originnetwork.in` remains in the repo or the built site. |
| Google Sheet and Apps Script web app URL | The Sheet and script go in **[REDACTED_EMAIL]** (CTO's choice, Dec 2026); steps in `GOOGLE_SHEETS_SETUP.md`. Until its URL is set as `VITE_SHEETS_WEBHOOK_URL` on Vercel, forms only offer an email draft. |
| Domain and hosting (Vercel, Netlify, other) | Hosting: **Vercel**, from the GitHub repo in the intern's account (CTO's choice, Dec 2026). Domain not decided yet; set `VITE_SITE_URL` once it is. |
| Founder full name, social links | Optional. Empty social links stay hidden. |
| Review of privacy and consent wording | **Decided (Dec 2026):** the CTO said students under 18 may fill the form without asking a parent, so there is no guardian step. Flag for the CTO: India's DPDP Act 2023 asks for verifiable parental consent before processing a child's (under-18) personal data, with duties phasing in under the 2025 rules. Worth a legal check; the form already collects only name, email, school, city and notes. |

## 2. Bugs

Seen in the browser:

1. Phone: the top menu overflows. "Explore" and "Hiring" are off screen and the page widens from 375 to about 451 px, which cuts off pop-ups.
2. Phone: the bottom menu panel is pushed off the right edge.
3. Desktop: the pathway "Stage Monograph" cannot be scrolled with wheel or trackpad; the page behind scrolls instead.
4. Pop-ups: Escape does not close them, focus is not moved into them, no dialog role, background scrolls.
5. Opening `#/hiring` by link keeps the old scroll position.
6. Phone: pillar tiles show no titles (hover only) and leave a black strip under the photo.
7. 1024 px laptop: story callouts are clipped and the centre card is squeezed.
8. Registration form: 5 of 6 labels are not linked to their inputs.

Found in the code:

9. Forms report success even when the script fails (`mode: 'no-cors'` hides the reply).
10. Apps Script writes raw input to the sheet (formula injection) and has no spam protection.
11. Privacy notice omits phone and portfolio link, which the intern form collects.
12. "Back to ORIGIN" from `/hiring` leaves the URL unchanged; `/hiring` also needs a hosting rewrite.
13. Pillar and join cards cannot be used with a keyboard. Screen readers read the logo as "RIGIN".
14. No reduced-motion support; the hero animation keeps running off screen.
15. Deadlines are hard-coded and will still show as upcoming after they pass.

Status, 11 December: items 1 to 8, 12 and 13 are fixed (`58fe763`) and the launch files are added (`3059f9a`, `95cb620`). Not tested on a real iPhone or in Safari.

Items 9 to 11 are fixed (`342eec0`), checked against a local mock only. Recheck once the real Apps Script is deployed.

Status, 12 December (final checks, branch `production-ready`):

- **Deadlines and claims (item 15):** every opportunity was checked against the organiser's own site on 11 December 2026 and `OpportunityBoard.jsx` was corrected. The four dates stand: Conrad 7 Jan 2027, Diamond 14 Jan, Blue Ocean 21 Feb, Technovation 11 Mar. Changes: Conrad is closed to new teams (entry ended 29 Oct), costs \$499 per team and its link moved to `conrad.spacecenter.org`; IRIS costs ₹5,000 plus tax per project, not free; Technovation now has a co-ed track; the ATL Marathon shows no open cycle; Smart India Hackathon Junior was removed (its official site still shows 2023); "Not stated" replaces cost or age claims the organisers do not publish. Sources are listed in `side-session-notes/.../qa-report.md`.
- **Principal PDF:** remade, words identical to the old file except the email (checked by text extraction).
- **Tested:** every page, button, pop-up, link and form track at 375, 1024 and 1440 px on the live site and a local build; keyboard; 404; PDF download; Web Vitals and an accessibility pass (no serious problems). One TEST application was sent through the live intern form: the reply was not seen before the test closed, so check the Sheet for it.
- **Not tested:** Safari and a real iPhone (this Mac has no Xcode or WebKit); the Sheet row from the live test; Lighthouse itself (not installed).

Item 19 (from part 3): at 375 px the "Mentor / Partner" tab overflows the registration pop-up. Passed to the redesign.

Left over from part 1, for part 4:

16. Pathway wheel buttons show no keyboard focus.
17. The hero highlight card cannot be reached by keyboard.
18. Copy says "hover" and "move cursor" on touch screens.

Launch gaps: share image URL is relative; no robots.txt, sitemap, canonical, touch icon or 404 page; four photos of 1.4 to 1.7 MB; one 442 KB script bundle; very small text (9 to 10 px) in many places.

Already fine: build passes, `npm audit` reports 0 vulnerabilities, 8 of 9 external links respond. The Conrad Challenge site did not respond to two requests. 

## 3. New features

For Monday:

- Opportunity board: search, "days left", passed deadlines marked, add to calendar.
- Navigation: current-section highlight and scroll progress.
- Privacy notice with its own URL, and a proper 404 page.
- Forms: keep a draft if closed, inline errors, clear confirmation.
- Shareable links to each pathway stage.

Status, 12 December: **pushed to `main` and live** at `441ee3d` (branch `production-ready`).

| Feature | Status |
|---|---|
| Opportunity search | Done. Filters by name, organiser and eligibility, together with the group buttons. Listing data unchanged. |
| Add to calendar | Done. In each listing's pop-up, only while its date is ahead (Conrad, Diamond, Blue Ocean, Technovation). One-day all-day `.ics` (`src/lib/calendarFile.js`). |
| Form drafts | Done for both forms (`src/hooks/useDraft.js`): `sessionStorage` only, never the tick, cleared on a confirmed save, "Clear form", "Done" or "Submit another". One sentence added to the privacy notice. |
| Pathway stage links | Done. `/#stage-problem` to `/#stage-venture` open that stage; choosing a stage updates the address without adding history; "Copy link to this stage" in the pop-up. |
| Nav highlight and progress | Done (`src/hooks/useScrollSpy.js`). Sections with no nav link (manifesto, 90-day pilot) mark nothing. |

Each feature is its own commit, so `git revert` removes one without touching the others.

Checked: `npm run build`; 453 automated checks in Chromium at 375, 1024 and 1440 px (375 and 1440 also with reduced motion), including keyboard use, no overflow, and both forms' success and failure paths against a local mock of `Code.gs` (nothing was sent to the live Sheet). The only console errors were the mock dropping a connection on purpose. After the push, 23 checks on the live site at 375 and 1440 px passed with no console errors (search, `.ics` download, drafts, stage links, nav mark; no form was sent). **Not checked:** Safari, a real iPhone, and opening the `.ics` file in Google, Apple or Outlook calendar.

Not built (outside this round): a separate URL for the privacy notice, and inline form errors.

**Separate pages, 12 December** (owner: the home page was too long): **committed on `production-ready`, not pushed or deployed.**

| Page | Holds |
|---|---|
| `/` | Hero, story scroll, pathway wheel, the three join cards, footer |
| `/about` | Manifesto, six pillars, 13-week pilot, FAQ |
| `/schools` | School terms, rubric, principal brief |
| `/opportunities` | Opportunity board |
| `/hiring` | Unchanged |

The top bar and footer link to the pages (`aria-current="page"`); this replaces the home-section highlight, and the scroll-progress line stays. Old links (`/#models`, `/#sprint`, `/#manifesto`, `/#schools`, `/#opportunities`, `#/hiring`) move to the new page. Pages are listed in `src/routes.js`; no router library was added. Also fixed: two pillar titles ran under their + button on narrow phones.

Checked: `npm run build`; per-page title, description, canonical and sitemap in `dist/`; in Chrome at 375, 1024 and 1440 px, with and without reduced motion: direct loads, nav, Back/Forward, old links, pop-ups, keyboard, no overflow, no console errors (442 checks on the dev server). A second run against the built `dist/` was stopped part-way to save usage. **Not checked:** Safari, a real iPhone, and Vercel's own rewrites (only after a deploy).

Later: editing opportunities without code, student portfolio accounts, analytics, Hindi version.

## 4. Parts (one session each)

Order set by the owner on 11 December: fix everything broken first, UI/UX design last. No visual redesign before part 6.

| # | Part | Starts after | Day |
|---|---|---|---|
| 1 | Critical bugs: items 1 to 8, 12, 13 | nothing | Fri |
| 2 | Launch files: meta tags, robots, sitemap, icons, 404, hosting rewrites and headers | nothing | Fri |
| 3 | Forms, data and privacy: items 9 to 11 | 1 | Sat |
| 4 | Everything else broken: items 14 to 18 (deadlines checked against official sites), heavy photos and script bundle, then a sweep of every page, button, link and form for errors | 2 and 3 | Sat |
| 5 | New features | 4 | Sun |
| 6 | UI/UX design, shared pieces: tokens, fonts, navigation, pop-ups, buttons, motion | 5 and the reference videos | Sun |
| 7 | UI/UX design, page sections and hiring page, readable text sizes | 6 | Mon |
| 8 | Final QA, accessibility and deploy checklist | 7 | Mon |

Parts 1 and 2 touch different files, so they run together. The rest edit the same components and run one at a time.

**Change, 11 December:** the owner asked to start the redesign now, as one session covering parts 6 and 7, while part 3 finishes. It takes over items 14 to 18 from part 4. It stays out of part 3's files until part 3 has committed. Photo and bundle weight, the error sweep (rest of part 4), new features (part 5) and final QA (part 8) follow the redesign.

Owner's redesign brief: "the website is full of small stuff and a lot of details. I want you to reduce it or make another section after clicking the button to view those details. We fully need to renovate the entire website."

## 5. Design references (for parts 6 and 7)

Component and motion sources from the owner. Not yet reviewed.

- https://uiverse.io/
- https://60fps.design/
- https://ui.watermelon.sh/home

The owner's three videos were reviewed on 11 December. Their rules are now in the `apple-design` skill: `references/premium-web.md` (AI-built tells and six hero moves) and `references/web.md` (`.glass-prism`, a colour split at the glass rim, off by default).

Tells present on this site today, counted in the code (approximate): 101 tracked-caps labels, 70 dot separators, 43 arrows, 24 serif headline uses (Instrument Serif), 19 uses of "real", one italic headline phrase, 2 sparkle icons, numbered section labels. Parts 6 and 7 should thin these out. The owner decided to replace the Instrument Serif headlines (see Ground rules).

Before copying anything: check its licence, adapt it to the ORIGIN theme, and avoid adding heavy dependencies.
