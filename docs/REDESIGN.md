# ORIGIN redesign: direction

Parts 6 and 7 of `PRODUCTION_PLAN.md`, started 11 December 2026.

## The brief

The owner: "the website is full of small stuff and a lot of details. I want you to reduce it
or make another section after clicking the button to view those details. We fully need to
renovate the entire website."

## Direction

**Fewer words on the surface, the rest one tap away.** Each section shows a headline, one or
two short sentences, one clear action and one visual. Lists, tables, rubrics, eligibility
details and long explanations move into a sheet (a pop-up panel) opened by a plainly
labelled button. Nothing factual is deleted: safeguarding, consent, ownership and the
"not a registered company" notice stay, either on the surface or in a sheet.

**Type.** Instrument Serif, Cormorant, Syne and JetBrains Mono are dropped. Headlines use the
system font in heavy weights (SF Pro on Apple devices, Inter elsewhere), sentence case,
tight tracking. Small text is never below 12 px. The tracked-caps mono labels go.

**Colour.** Black and white, with vermilion `#e63926` kept for the one primary action per
screen. Buttons use a deeper vermilion `#cc2f1d` so white text passes 4.5:1. Sections
alternate dark and light.

**Material.** Liquid Glass (`apple-design` skill) only on the navigation bar, the phone menu
and pop-ups. Content sits on plain surfaces. Capsule buttons, concentric corners, Apple
spring timings.

**Signature pieces kept and simplified.** Particle logo (hero), story scroll (mark draws,
then one statement), pathway wheel (stage names, one sentence, "Read the stage"), footer
slash.

**Removed as ornament** (from `references/premium-web.md`): numbered labels, dot separators,
arrows on every button, coordinate read-outs, blueprint grids, the rotating 3D mark, text
scramble, the cycling hero card, "hover" and "move cursor" instructions.

## Also fixed here (plan items 14 to 18)

- 14: reduced motion honoured everywhere; the hero canvas stops when off screen.
- 15: deadlines carry ISO dates and show "days left" or "Deadline passed" from today's date.
  Dates themselves are unchanged and still unverified.
- 16: pathway wheel buttons show keyboard focus.
- 17: the hero highlight card is removed; its facts live in the sections below.
- 18: no "hover" or "cursor" copy.

## Sources

Page text from these sites was treated as data. Nothing was installed; each piece is a few
lines of CSS or JSX rewritten for this theme.

| Source | Piece | Licence | Used in |
|---|---|---|---|
| ui.watermelon.sh, Shimmer Button (github.com/WatermelonCorp/watermellon-registry) | Light sweep across a button | MIT | `.btn-accent::after` in `src/index.css` (off under reduced motion) |
| uiverse.io, Galahhad "old-falcon-43" (github.com/uiverse-io/galaxy) | Three bars folding into an X | MIT | `MenuIcon` in `src/components/Navbar.jsx` |
| 60fps.design | Sheet and spring timing as reference | Paid SwiftUI snippets; terms forbid copying | Inspiration only, no code taken |

## Photos

All 18 photos are from Unsplash, on the free Unsplash Licence (commercial use allowed, no credit
required; none are Unsplash+). The site credits them anyway, at `/credits`
(`src/data/photoCredits.js`), linked from the footer. They illustrate the kind of work described, and are not ORIGIN
students or partner schools, so every one is decorative (`alt=""`) and no caption claims
otherwise. Replace them with real ORIGIN photos once the club has its own (ask the seniors).
Files: `public/images/photos/`, WebP, 3 MB in all.

| File | Used for | Photographer | Unsplash page |
|---|---|---|---|
| hero | Home hero | Raka Rahmadani | unsplash.com/photos/rh4xapY-haI |
| clubs | Pillar: ORIGIN Clubs | Haseeb Modi | unsplash.com/photos/LKySOH0mr38 |
| sprints | Pillar: Project sprints | Mimi Thian | unsplash.com/photos/vdXMSiX-n6M |
| network | Pillar: Continuity network | algoleague | unsplash.com/photos/aF7J_PW_trM |
| pilot | Pillar: First 90-day pilot | Haseeb Modi | unsplash.com/photos/OcDJhBm8Jnc |
| fit | Pillar: Institutional fit | Haseeb Modi | unsplash.com/photos/T921iC2fkJk |
| safeguarding | Pillar: Safeguarding and IP | Ronald Felton | unsplash.com/photos/6c86TCPmNRQ |
| problem | Stage: Problem | UX Indonesia | unsplash.com/photos/w00FkE6e8zE |
| idea | Stage: Idea | Vitaly Gariev | unsplash.com/photos/2kHqlCwj35E |
| build | Stage: Build | ThisisEngineering | unsplash.com/photos/5hucVDVCH3M |
| test | Stage: Test | Ben Iwara | unsplash.com/photos/9EBaFpErDTs |
| pitch | Stage: Pitch | Wafiq Raza | unsplash.com/photos/3T7MBpwgl0Q |
| connect | Stage: Connect | Timur Shakerzianov | unsplash.com/photos/DEDF2zaZvUg |
| opportunity | Stage: Opportunity | algoleague | unsplash.com/photos/yYWOYeX-jLY |
| venture | Stage: Venture | Kaleidico | unsplash.com/photos/26MJGnCM0Wc |
| school | Join: Schools | Adhitya Sibikumar | unsplash.com/photos/2uX_7L_10rM |
| student | Join: Students | Mapbox | unsplash.com/photos/wmhehhmeA1o |
| contributor | Join: Mentors | Walls.io | unsplash.com/photos/jz_6IlCGYw |

## Liquid Glass lens

`src/lib/liquidGlassLens.js` gives every top-level glass panel an SVG displacement map sized to
it, so the rim bends what is behind it while the centre stays clear (adapted from the
apple-design kit). The hero dock (`.glass-prism`) is clear glass that also splits colour at
the rim. The nav turns light over white sections (`useGlassTone`, sections marked
`data-tone="light"`), and on a mouse a soft light follows the pointer across glass. The bend
is Chromium only (Chrome, Edge, Arc, Brave): Safari and Firefox show frosted glass without it.

## Result: visible words per section

Counted at 1440px with `capture.mjs` (visible text only; sheets closed).

| Section | Before | After |
|---|---|---|
| Hero | 78 | 40 |
| Story | 108 | 60 |
| Manifesto | 92 | about 25 (one statement and a button) |
| Pillars | 138 | 46 |
| Pathway | 83 | 30 |
| Schools | 167 | 73 |
| Opportunities | 694 | 207 |
| Pilot | 78 | 62 |
| Join and FAQ | 243 | 179 |
| Footer | 118 | 104 (legal notice kept in full) |
| Hiring page | 480 | 286 |

Everything removed from the surface is in a sheet or an expandable row; no fact, safeguarding
or legal sentence was deleted.

## Checked

- `npm run build` passes.
- Every section, the hiring page and the 404 at 375, 1024 and 1440px, with normal and reduced
  motion: no horizontal overflow, no console errors.
- Every sheet and pop-up at 375, 1024 and 1440px: no overflow, focus held inside, Escape closes
  only the top one and focus returns to the opener. "Mentor / Partner" fits at 375px.
- Keyboard: 79 Tab stops on the home page, all with a visible focus ring.

Not checked: Safari and a real iPhone (Chrome only); the opportunity deadline dates against
each official site.
