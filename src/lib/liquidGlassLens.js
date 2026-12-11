// Liquid Glass lens: makes the rim of each glass panel bend what is behind it,
// like the reference videos ("glass stays sharp; refraction and colour at every rim").
// Adapted from the apple-design kit (assets/liquid-glass.js) for this site's classes.
//
// How it works: every top-level .glass-bar / .glass-sheet gets an SVG displacement
// filter sized to it. The map pushes pixels inward inside a bezel at the rim, so the
// edge magnifies and curves the backdrop while the centre stays clear. CSS puts the
// filter LAST in backdrop-filter (after the blur), via var(--lg-lens).
// .glass-prism adds a colour split: red, green and blue bend by different amounts.
//
// Chromium only: Safari and Firefox ignore url() in backdrop-filter, so there the
// glass keeps its frosted look. Off for reduced transparency and increased contrast.

const SVG_NS = 'http://www.w3.org/2000/svg';
const GLASS = '.glass-bar, .glass-sheet';

export function lensSupported() {
  const brands = navigator.userAgentData && navigator.userAgentData.brands;
  return Boolean(brands && brands.some((b) => b.brand === 'Chromium'));
}

// Signed distance to a w×h rounded rectangle centred on (cx, cy), radius r
function sdBox(px, py, cx, cy, w, h, r) {
  const qx = Math.abs(px - cx) - w / 2 + r;
  const qy = Math.abs(py - cy) - h / 2 + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

// Displacement map: red and green say how far each pixel samples sideways.
// The bend lives in a bezel at the rim with a convex profile; the middle is neutral.
function lensMap(width, height, radius, bezel) {
  const q = Math.min(1, 480 / Math.max(width, height));
  const w = Math.max(2, Math.round(width * q));
  const h = Math.max(2, Math.round(height * q));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const cx = width / 2;
  const cy = height / 2;
  const eps = 0.5;
  const bend = (t) => (1 - Math.min(Math.max(t, 0), 1)) ** 2.6;
  for (let y = 0; y < h; y++) {
    const py = (y + 0.5) / q;
    for (let x = 0; x < w; x++) {
      const px = (x + 0.5) / q;
      const o = (y * w + x) * 4;
      d[o + 2] = 128;
      d[o + 3] = 255;
      const inside = -sdBox(px, py, cx, cy, width, height, radius);
      if (inside < 0 || inside >= bezel) {
        d[o] = 128;
        d[o + 1] = 128;
        continue;
      }
      let nx = sdBox(px + eps, py, cx, cy, width, height, radius) - sdBox(px - eps, py, cx, cy, width, height, radius);
      let ny = sdBox(px, py + eps, cx, cy, width, height, radius) - sdBox(px, py - eps, cx, cy, width, height, radius);
      const len = Math.hypot(nx, ny) || 1;
      nx /= len;
      ny /= len;
      const m = bend(inside / bezel); // sample inward: the rim magnifies what lies inside it
      d[o] = Math.round(128 - 127 * m * nx);
      d[o + 1] = Math.round(128 - 127 * m * ny);
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

// Thicker glass bends more: bars thin, the hero dock and sheets thicker
function lensFor(el, w, h) {
  const short = Math.min(w, h);
  if (el.classList.contains('glass-sheet')) return { bezel: Math.min(34, short / 3), strength: 26 };
  if (el.classList.contains('glass-prism')) return { bezel: Math.min(26, short / 2.4), strength: 22 };
  return { bezel: Math.min(18, short / 2.6), strength: 16 };
}

// Light: on a mouse, the highlight pools under the cursor on hovered glass.
// Works in every browser; off under reduced motion and on touch.
function pointerLight() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = null;
  let last = null;
  let frame = 0;
  const paint = () => {
    frame = 0;
    const e = last;
    const t = e && e.target instanceof Element ? e.target.closest(GLASS) : null;
    if (t !== hovered) {
      hovered?.removeAttribute('data-lg-hover');
      hovered = t;
      t?.setAttribute('data-lg-hover', '');
    }
    if (t) {
      const b = t.getBoundingClientRect();
      t.style.setProperty('--lg-x', `${Math.round(e.clientX - b.left)}px`);
      t.style.setProperty('--lg-y', `${Math.round(e.clientY - b.top)}px`);
    }
  };
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !fine.matches || still.matches) return;
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    hovered?.removeAttribute('data-lg-hover');
    hovered = null;
  });
}

export function startLens() {
  if (typeof window === 'undefined' || window.__originLens) return;
  window.__originLens = true;
  pointerLight();
  if (!lensSupported()) return;

  const blocked = window.matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)');
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  const defs = document.createElementNS(SVG_NS, 'defs');
  svg.append(defs);
  document.body.append(svg);

  const filters = new Map();
  const assigned = new Map();
  const tracked = new Set();
  const pending = new Set();
  let seq = 0;
  let timer = 0;
  let queued = false;

  const drop = (el) => {
    const key = assigned.get(el);
    if (!key) return;
    assigned.delete(el);
    el.style.removeProperty('--lg-lens');
    const f = filters.get(key);
    if (f && --f.users <= 0) {
      f.node.remove();
      filters.delete(key);
    }
  };
  // Nested glass would be glass on glass: only the outermost panel gets a lens
  const eligible = (el) => el.isConnected && el.matches(GLASS) && !blocked.matches && !el.parentElement?.closest(GLASS);

  const build = (w, h, r, bezel, strength, prism) => {
    const href = lensMap(w, h, r, bezel);
    if (!href) return null;
    const id = `lg-lens-${++seq}`;
    const node = document.createElementNS(SVG_NS, 'filter');
    const set = (n, attrs) => Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
    set(node, { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
    const add = (tag, attrs) => {
      const n = document.createElementNS(SVG_NS, tag);
      set(n, attrs);
      node.append(n);
    };
    add('feImage', { href, x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'lens' });
    const scale = strength * 2;
    const displace = (s, result) =>
      add('feDisplacementMap', { in: 'SourceGraphic', in2: 'lens', scale: s, xChannelSelector: 'R', yChannelSelector: 'G', ...(result && { result }) });
    if (prism) {
      // Dispersion: one pass per colour, keep that channel, add them back together
      [
        ['r', 1.35, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'],
        ['g', 1, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0'],
        ['b', 0.65, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'],
      ].forEach(([c, k, values]) => {
        displace(scale * k, `d${c}`);
        add('feColorMatrix', { in: `d${c}`, type: 'matrix', values, result: c });
      });
      add('feBlend', { in: 'r', in2: 'g', mode: 'screen', result: 'rg' });
      add('feBlend', { in: 'rg', in2: 'b', mode: 'screen' });
    } else {
      displace(scale);
    }
    defs.append(node);
    return { id, node, users: 0 };
  };

  const update = (el) => {
    if (!svg.isConnected) document.body.append(svg);
    if (!eligible(el)) return drop(el);
    const w = Math.round(el.offsetWidth);
    const h = Math.round(el.offsetHeight);
    if (w < 8 || h < 8) return drop(el);
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, Math.min(w, h) / 2);
    const { bezel, strength } = lensFor(el, w, h);
    const prism = el.classList.contains('glass-prism');
    const key = `${w}x${h}r${Math.round(r)}b${Math.round(bezel)}s${strength}${prism ? 'p' : ''}`;
    if (assigned.get(el) === key) return undefined;
    drop(el);
    let f = filters.get(key);
    if (!f) {
      f = build(w, h, r, bezel, strength, prism);
      if (!f) return undefined;
      filters.set(key, f);
    }
    f.users += 1;
    assigned.set(el, key);
    el.style.setProperty('--lg-lens', `url(#${f.id})`);
    return undefined;
  };

  const flush = () => {
    timer = 0;
    pending.forEach(update);
    pending.clear();
  };
  const schedule = (el) => {
    pending.add(el);
    if (!timer) timer = setTimeout(flush, 60);
  };
  const resize = new ResizeObserver((entries) => entries.forEach((en) => schedule(en.target)));
  const scan = () => {
    queued = false;
    document.querySelectorAll(GLASS).forEach((el) => {
      if (!tracked.has(el)) {
        tracked.add(el);
        resize.observe(el);
      }
      schedule(el);
    });
    tracked.forEach((el) => {
      if (el.isConnected && el.matches(GLASS)) return;
      tracked.delete(el);
      resize.unobserve(el);
      drop(el);
    });
  };
  const queueScan = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(scan);
    }
  };
  new MutationObserver(queueScan).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class'],
  });
  blocked.addEventListener('change', queueScan);
  scan();
}
