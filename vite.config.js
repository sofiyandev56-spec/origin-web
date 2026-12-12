import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Public pages, in sitemap order, with each page's title and description.
// A new page also needs an entry in vercel.json and public/_redirects
// (see DEPLOY.md).
import { ROUTES } from './src/routes.js';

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
// canonical, og:url, JSON-LD, robots.txt, sitemap.xml and one HTML file per
// page (about.html, hiring.html …).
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

      const home = String(bundle['index.html'].source);
      const unescape = (text) => text.replaceAll('&amp;', '&');
      const setMeta = (src, attr, key, value) =>
        src.replace(
          new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`),
          (_, open, close) => `${open}${value}${close}`
        );
      const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

      // The router sets the home title from routes.js after visiting another
      // page, so it must say what index.html says
      const homeRoute = ROUTES.find((r) => r.path === '/');
      const homeTitle = unescape(home.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
      const homeText = unescape(home.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? '');
      if (homeTitle !== homeRoute.title || homeText !== homeRoute.description) {
        this.error('The home title or description in src/routes.js differs from index.html');
      }

      // Every other page gets its own copy of the HTML, so its title,
      // description, canonical and og:url do not point search engines and
      // share cards back at the home page
      for (const route of ROUTES.filter((r) => r.path !== '/')) {
        const title = escape(route.title);
        const text = escape(route.description);
        let page = home.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
        for (const [attr, key, value] of [
          ['name', 'description', text],
          ['property', 'og:title', title],
          ['property', 'og:description', text],
          ['name', 'twitter:title', title],
          ['name', 'twitter:description', text],
        ]) {
          page = setMeta(page, attr, key, value);
        }
        if (siteUrl) {
          page = page
            .replace(`rel="canonical" href="${siteUrl}/"`, `rel="canonical" href="${siteUrl}${route.path}"`)
            .replace(
              `property="og:url" content="${siteUrl}/"`,
              `property="og:url" content="${siteUrl}${route.path}"`
            );
        }
        emit(`${route.path.slice(1)}.html`, page);
      }

      if (siteUrl) {
        const entries = ROUTES.map(({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`);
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
