# Prompt for Antigravity

Copy everything below the line into Antigravity.

---

This is ORIGIN, a React 18 + Vite + Tailwind site for a school-student entrepreneurship network
in India. Read `PRODUCTION_PLAN.md` and `docs/REDESIGN.md` first for the house style and rules.
Work on branch `production-ready`. Build passes now (`npm run build`); keep it passing.

## 1. Wire the Idea Box into its own page

`src/components/IdeaBox.jsx` and `src/data/ideas.js` are built and committed but not on any
page yet. `src/hooks/useRouter.js` and `src/routes.js` (from an earlier session) make adding a
page a few lines. Add it as `/ideas`:

```jsx
import askAI from '../lib/askAI';
<IdeaBox onAskAI={askAI} id="ideas" />
```

- Give the page a short header in the site's style, like `/about`, `/schools` and
  `/opportunities` already have.
- Add "Idea Box" to the top nav (`src/components/Navbar.jsx`) and the footer link list
  (`src/components/ClosingCtaFooter.jsx`), next to the other page links.
- The AI backend is already deployed and wired (`src/lib/askAI.js` calls a Neon function). If
  `VITE_NEON_IDEAS_URL` is unset in `.env.local`, the box correctly shows "coming soon" — that's
  expected until the owner adds the Gemini key.

## 2. Check the About / Team page

The About Us commit added a team page for photos and bios. Check that:
- It matches the redesign's visual style (glass nav, system font, vermilion accent, Apple
  spring motion) rather than default styling.
- It's reachable from the nav and works at 375, 1024 and 1440px with no overflow.
- No placeholder photos or made-up bios are left in — only what the owner actually provided.

## 3. Full QA pass, every page

Test at 375, 1024 and 1440px, keyboard-only and with reduced motion, on: `/`, `/about`,
`/schools`, `/opportunities`, `/ideas`, the About/Team page, `/hiring`, and the 404. For each:
- No horizontal overflow, no console errors.
- Every pop-up (registration, privacy notice, Idea Box sheets) opens, traps focus, closes on
  Escape, and returns focus to what opened it.
- Internal links and the top-bar nav go to the right page from every other page.
- The Idea Box: category chips, search, "Surprise me", a funded-startup card's source link, and
  the AI box's loading/error/empty states (fake a slow or failing `onAskAI` to see them).

## 4. Forms: one real end-to-end test only

The forms now save to Neon Postgres via `functions/forms/index.ts` (Google Sheets is removed).
Send **exactly one** test entry through the live site, name it `TEST` with an `example.com`
email, and tell the owner the row's id so they can delete it. Do not send more than one — it
hits the real database.

## 5. Performance and polish

- Check bundle size and image weight; the photos the redesign used should already be under
  200 KB each as WebP — flag any that aren't.
- Run an accessibility check (axe or equivalent) and fix anything serious.
- Leave `.playwright-mcp/` alone.

## Rules

- No invented content: no fake stats, testimonials, team members, or partners.
- Don't change the black/white/vermilion theme, the signature pieces (particle logo hero, story
  scroll, pathway wheel, footer slash), or copy, beyond what each task above asks.
- Commit in logical steps. **Do not push to `origin` (the CTO's repo) or to `main` on the
  owner's own repo without asking first** — confirm with the owner before any push or deploy.
- End with a plain report: what you tested, what you fixed, and what is still not verified
  (e.g. Safari, a real iPhone).
