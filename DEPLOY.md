# Deploying the ORIGIN website

A static Vite build: `npm run build` writes everything to `dist/`. Config for
Vercel and Netlify is included; use whichever host you have. Needs Node 20 or newer.

## Environment variables

Set these in the host's project settings (or in `.env` for a local build).
They are read **at build time**, so redeploy after changing one. All of them end
up in the public page: never put a password or secret in a `VITE_` variable.

| Variable | Needed | What it does |
|---|---|---|
| `VITE_SITE_URL` | Yes, for production | Public address, e.g. `https://example.org`. No path. Drives share-image URLs, canonical, `og:url` and `sitemap.xml`. |
| `VITE_SHEETS_WEBHOOK_URL` | Yes, for forms | Apps Script web app URL, see `GOOGLE_SHEETS_SETUP.md`. |
| `VITE_CONTACT_EMAIL` | Yes | A mailbox that actually receives mail. |
| `VITE_FOUNDER_NAME` | No | Name shown in the footer. |
| `VITE_SOCIAL_LINKEDIN`, `VITE_SOCIAL_INSTAGRAM`, `VITE_SOCIAL_GITHUB` | No | Empty links stay hidden. |

Without `VITE_SITE_URL` the build still works but warns: there is no sitemap or
canonical, and share previews (WhatsApp, LinkedIn) may show no image. A value
that is not a plain `http(s)` origin stops the build.

## Deploy

**Vercel:** import the Git repository. `vercel.json` already sets the build
command and output folder. Add the variables, then deploy.

**Netlify:** import the Git repository with build command `npm run build` and
publish directory `dist`. Add the variables, then deploy. `_redirects` and
`_headers` are copied from `public/` by the build.

Then point the domain at the host, set `VITE_SITE_URL` to the final address
(the one the other addresses redirect to) and redeploy.

## Check after deploying

1. `/`, `/about`, `/schools`, `/opportunities` and `/hiring` load, and reloading each keeps that page.
2. A made-up path such as `/nothing-here` shows the 404 page **with status 404**.
3. `/robots.txt` and `/sitemap.xml` show the real domain.
4. The browser console has no "Content Security Policy" errors.
5. Send one test entry through each form and find it in the Google Sheet.
6. Paste the address into WhatsApp or LinkedIn and check the preview card.
7. The Principal Summary PDF downloads, and opens when its address is visited directly.

## When changing the site

- **New page:** add one entry to `src/routes.js` (path, nav label, title,
  description), one line to `PAGE_COMPONENTS` in `src/App.jsx`, and a rewrite in
  both `vercel.json` and `public/_redirects`. The top bar,
  sitemap and the page's own HTML file follow from `src/routes.js`; add a footer
  link in `ClosingCtaFooter.jsx`.
- **New outside service** (analytics, embeds, a different form backend, another
  font or image host): add it to the Content-Security-Policy in **both**
  `vercel.json` and `public/_headers`, or the browser will block it.
- **New icon:** `apple-touch-icon.png` and `icon-*.png` in `public/` are PNG
  renders of `favicon.svg`; re-export them if the mark changes.
