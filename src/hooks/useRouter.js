import { useCallback, useEffect, useState } from 'react';
import { LEGACY_HASHES, findRoute, normalisePath } from '../routes';

// A small router for real paths (/about, /schools …), with no dependency.
// Plain <a href="/about"> links are caught here, so components need no Link.
// Returns [loc, navigate]. loc is { path, hash, arrival, id }: `arrival` says
// how we got here, 'load' (first visit or reload), 'push' (a link) or 'pop'
// (Back or Forward to another page); `id` changes on every arrival.

const here = () => window.location.pathname + window.location.search + window.location.hash;

// Where an old one-page link (/#models, #/hiring …) now lives, or null
function legacyTarget(url) {
  return normalisePath(url.pathname) === '/' ? LEGACY_HASHES[url.hash] || null : null;
}

function read(arrival, id) {
  return { path: normalisePath(window.location.pathname), hash: window.location.hash, arrival, id };
}

let nextId = 1;

export default function useRouter() {
  const [loc, setLoc] = useState(() => {
    // Rewrite an old link before the first render, without adding history
    const to = legacyTarget(window.location);
    if (to) window.history.replaceState(window.history.state, '', to);
    return read('load', 0);
  });

  const navigate = useCallback((to, { replace = false } = {}) => {
    const url = new URL(to, window.location.href);
    const legacy = legacyTarget(url);
    const target = legacy ? new URL(legacy, url) : url;
    const href = target.pathname + target.search + target.hash;
    // Leaving a chosen pathway stage: drop it from the entry left behind, so
    // Back returns to that place without its pop-up opening by itself
    if (target.pathname !== window.location.pathname && window.location.hash.startsWith('#stage-')) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
    if (href !== here()) window.history[replace ? 'replaceState' : 'pushState'](null, '', href);
    setLoc(read('push', nextId++));
  }, []);

  useEffect(() => {
    // Back and Forward. A change of hash alone is the browser's to handle.
    const onPop = () =>
      setLoc((prev) =>
        normalisePath(window.location.pathname) === prev.path ? prev : read('pop', nextId++)
      );

    // An old link typed or pasted while the site is open
    const onHash = () => {
      const to = legacyTarget(window.location);
      if (to) navigate(to, { replace: true });
    };

    // Same-origin links to one of our pages, unless the visitor asked for a
    // new tab or window, or the link is a download
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !findRoute(url.pathname)) return;
      // A section of the page already open: the browser jumps to it
      const samePage = normalisePath(url.pathname) === normalisePath(window.location.pathname);
      if (samePage && url.hash && !legacyTarget(url)) return;
      e.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };

    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
    };
  }, [navigate]);

  return [loc, navigate];
}

// Title, description, canonical and og:url for the page now shown. The HTML
// file served for a direct visit already has them; this keeps them right
// after moving between pages in the browser.
export function applyPageMeta(route) {
  if (!route?.title) return;
  document.title = route.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    const href = new URL(route.path, canonical.href).href;
    canonical.setAttribute('href', href);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', href);
  }
}
