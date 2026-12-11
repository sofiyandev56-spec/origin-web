import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Public pages, in sitemap order. A new page also needs an entry in
// vercel.json and public/_redirects (see DEPLOY.md).
const ROUTES = ['/', '/hiring'];

// VITE_SITE_URL is the public address of the site, e.g. https://example.org.
// Returns '' when unset, and stops the build on a value that would produce
// broken share links.
function parseSiteUrl(raw = '') {
  const value = raw.trim();
  if (!value) return '';

  const url = URL.canParse(value) ? new URL(value) : null;
  const isOrigin =
    url && /^https?:$/.test(url.protocol) && url.pathname === '/' && !url.search && !url.hash;
  if (!isOrigin) {
    throw new Error(
      `VITE_SITE_URL must be an origin such as https://example.org (no path), got "${value}"`
    );
  }
  return url.origin;
}

// Adds everything that depends on the public address: absolute share image,
// canonical, og:url, JSON-LD, robots.txt, sitemap.xml and hiring.html.
// Without VITE_SITE_URL the build still succeeds and leaves those URLs out.
function siteMeta() {
  let siteUrl = '';

  return {
    name: 'origin-site-meta',
    enforce: 'post',

    configResolved(config) {
      siteUrl = parseSiteUrl(config.env.VITE_SITE_URL);
      if (!siteUrl && config.command === 'build') {
        config.logger.warn(
          '\n[site-meta] VITE_SITE_URL is not set: no canonical, og:url or sitemap.xml, ' +
            'and share images stay relative. Set it before a production deploy.\n'
        );
      }
    },

    transformIndexHtml(html) {
      // States only what the site itself says. ORIGIN is not a registered
      // organisation (see the footer), so no Organization claims here.
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'ORIGIN',
        alternateName: 'ORIGIN — Youth Entrepreneurship & Innovation Network',
        description: html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1],
        inLanguage: 'en',
        ...(siteUrl && { url: `${siteUrl}/` }),
      };
      const tags = [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd),
          injectTo: 'head',
        },
      ];
      if (!siteUrl) return { html, tags };

      tags.push(
        { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' }
      );
      return {
        html: html.replaceAll('content="/og-card.png"', `content="${siteUrl}/og-card.png"`),
        tags,
      };
    },

    generateBundle(_options, bundle) {
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
      const robots = ['User-agent: *', 'Allow: /'];

      // /hiring gets its own copy of the page so its canonical and og:url do
      // not point search engines and share cards back at the home page.
      let hiring = String(bundle['index.html'].source);
      // Its own title and description, in the page's own words (HiringPage.jsx)
      const hiringTitle = 'Internships at ORIGIN: build ORIGIN from the ground up';
      const hiringText =
        'Four open roles for college students and young builders. Part-time and flexible around exams, remote or hybrid in India.';
      const setMeta = (src, attr, key, value) =>
        src.replace(new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`), `$1${value}$2`);
      hiring = hiring.replace(/<title>[^<]*<\/title>/, `<title>${hiringTitle}</title>`);
      for (const [attr, key, value] of [
        ['name', 'description', hiringText],
        ['property', 'og:title', hiringTitle],
        ['property', 'og:description', hiringText],
        ['name', 'twitter:title', hiringTitle],
        ['name', 'twitter:description', hiringText],
      ]) {
        hiring = setMeta(hiring, attr, key, value);
      }
      if (siteUrl) {
        hiring = hiring
          .replace(`rel="canonical" href="${siteUrl}/"`, `rel="canonical" href="${siteUrl}/hiring"`)
          .replace(
            `property="og:url" content="${siteUrl}/"`,
            `property="og:url" content="${siteUrl}/hiring"`
          );

        const entries = ROUTES.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`);
        emit(
          'sitemap.xml',
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...entries,
            '</urlset>',
            '',
          ].join('\n')
        );
        robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
      }

      emit('hiring.html', hiring);
      emit('robots.txt', `${robots.join('\n')}\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMeta()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
