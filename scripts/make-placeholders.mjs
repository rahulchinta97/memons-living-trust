/*
 * Generates stand-in photography as SVG so the photo-led layout reads
 * correctly before real photos exist. These are DELIBERATELY illustrative,
 * not photographic — nobody should mistake them for the real buildings.
 *
 * Run:  node scripts/make-placeholders.mjs
 * Delete public/images/** and re-run to regenerate.
 *
 * Replacing with real photos: drop a .jpg at the same path and update the
 * extension in src/data/communities.js. See public/images/README-IMAGE-SPECS.md
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { communities } from '../src/data/communities.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Palette per community so the four read as distinct places.
// Skins are tinted toward the brand palette (navy #0C3054, green #609C30)
// so placeholder art does not fight the logo.
const SKINS = {
  'enchanted-oaks-townhouses': { sky: '#ccd8e4', brick: '#7d5a48', roof: '#3b4a5c', trim: '#eef1f4', leaf: '#609c30' },
  'riviera-palm-homes':        { sky: '#d2dde8', brick: '#9a7854', roof: '#44556a', trim: '#f2f5f8', leaf: '#6fac3c' },
  'memon-lane-homes':          { sky: '#c8d4e2', brick: '#6f5343', roof: '#35455a', trim: '#e9eef3', leaf: '#4c7d26' },
  'fairmont-town-houses':      { sky: '#d0dae6', brick: '#8a6450', roof: '#3f4f63', trim: '#eef2f6', leaf: '#609c30' },
  'memons-living-trust-homes': { sky: '#cfdae6', brick: '#856048', roof: '#3d4d61', trim: '#edf1f5', leaf: '#67a334' },
};

/**
 * Detached single-family house: pitched roof, attached garage, driveway,
 * front lawn. Visually distinct from the townhouse rows above so the two
 * product types do not read as the same thing.
 */
function house(w, h, skin, seed, label) {
  const r = rng(seed);
  const horizon = h * 0.74;
  const bw = w * (0.52 + r() * 0.08);
  const bx = w * 0.24;
  const bh = h * (0.3 + r() * 0.05);
  const by = horizon - bh;
  const gw = bw * 0.36;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${skin.sky}"/><stop offset="100%" stop-color="#eef0ec"/>
    </linearGradient>
    <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7fae5a"/><stop offset="100%" stop-color="#4c7d26"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky2)"/>

  <!-- neighbours, faint -->
  <rect x="${(-w * 0.05).toFixed(1)}" y="${(horizon - h * 0.2).toFixed(1)}" width="${(w * 0.22).toFixed(1)}" height="${(h * 0.2).toFixed(1)}" fill="${skin.brick}" opacity="0.35"/>
  <rect x="${(w * 0.84).toFixed(1)}" y="${(horizon - h * 0.22).toFixed(1)}" width="${(w * 0.24).toFixed(1)}" height="${(h * 0.22).toFixed(1)}" fill="${skin.brick}" opacity="0.35"/>

  <rect x="0" y="${horizon.toFixed(1)}" width="${w}" height="${(h - horizon).toFixed(1)}" fill="url(#lawn)"/>

  <!-- house body + roof -->
  <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${skin.brick}"/>
  <polygon points="${(bx - w * 0.035).toFixed(1)},${by.toFixed(1)} ${(bx + bw / 2).toFixed(1)},${(by - h * 0.11).toFixed(1)} ${(bx + bw + w * 0.035).toFixed(1)},${by.toFixed(1)}" fill="${skin.roof}"/>

  <!-- garage -->
  <rect x="${(bx + bw - gw - bw * 0.04).toFixed(1)}" y="${(by + bh * 0.3).toFixed(1)}" width="${gw.toFixed(1)}" height="${(bh * 0.7).toFixed(1)}" fill="${skin.trim}"/>
  <rect x="${(bx + bw - gw - bw * 0.04).toFixed(1)}" y="${(by + bh * 0.3).toFixed(1)}" width="${gw.toFixed(1)}" height="${(bh * 0.7).toFixed(1)}" fill="none" stroke="${skin.roof}" stroke-width="3"/>

  <!-- windows + door -->
  <rect x="${(bx + bw * 0.08).toFixed(1)}" y="${(by + bh * 0.28).toFixed(1)}" width="${(bw * 0.2).toFixed(1)}" height="${(bh * 0.3).toFixed(1)}" fill="#dbe4e6" stroke="${skin.trim}" stroke-width="3"/>
  <rect x="${(bx + bw * 0.34).toFixed(1)}" y="${(by + bh * 0.34).toFixed(1)}" width="${(bw * 0.1).toFixed(1)}" height="${(bh * 0.66).toFixed(1)}" fill="${skin.roof}" opacity="0.8"/>

  <!-- driveway -->
  <polygon points="${(bx + bw - gw - bw * 0.04).toFixed(1)},${horizon.toFixed(1)} ${(bx + bw - bw * 0.04).toFixed(1)},${horizon.toFixed(1)} ${(w * 0.82).toFixed(1)},${h.toFixed(1)} ${(w * 0.5).toFixed(1)},${h.toFixed(1)}" fill="#cdc9c0"/>

  <!-- trees -->
  <rect x="${(w * 0.12).toFixed(1)}" y="${(horizon - h * 0.14).toFixed(1)}" width="6" height="${(h * 0.14).toFixed(1)}" fill="#4a4038"/>
  <circle cx="${(w * 0.128).toFixed(1)}" cy="${(horizon - h * 0.2).toFixed(1)}" r="${(h * 0.11).toFixed(1)}" fill="${skin.leaf}" opacity="0.9"/>
  <rect x="${(w * 0.88).toFixed(1)}" y="${(horizon - h * 0.12).toFixed(1)}" width="5" height="${(h * 0.12).toFixed(1)}" fill="#4a4038"/>
  <circle cx="${(w * 0.887).toFixed(1)}" cy="${(horizon - h * 0.17).toFixed(1)}" r="${(h * 0.09).toFixed(1)}" fill="${skin.leaf}" opacity="0.85"/>

  <rect x="0" y="${(h - 26)}" width="${w}" height="26" fill="rgba(33,42,35,0.62)"/>
  <text x="12" y="${h - 8}" font-family="Segoe UI, sans-serif" font-size="13" fill="#fff" opacity="0.95">${esc(label)}</text>
</svg>`;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Deterministic pseudo-random so regenerating gives identical files. */
function rng(seed) {
  let s = [...String(seed)].reduce((a, c) => a + c.charCodeAt(0), 0);
  return () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
}

function building(w, h, skin, seed, label, twoStory) {
  const r = rng(seed);
  const horizon = h * 0.72;
  const unitW = w / (twoStory ? 3.4 : 4.2);
  let blocks = '';

  for (let i = -1; i < 5; i++) {
    const x = i * unitW + r() * 8;
    const bh = twoStory ? h * (0.42 + r() * 0.06) : h * (0.26 + r() * 0.05);
    const y = horizon - bh;
    blocks += `
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(unitW - 6).toFixed(1)}" height="${bh.toFixed(1)}" fill="${skin.brick}"/>
      <polygon points="${(x - 5).toFixed(1)},${y.toFixed(1)} ${(x + unitW / 2 - 3).toFixed(1)},${(y - h * 0.055).toFixed(1)} ${(x + unitW - 1).toFixed(1)},${y.toFixed(1)}" fill="${skin.roof}"/>
      <rect x="${(x + unitW * 0.16).toFixed(1)}" y="${(y + bh * 0.16).toFixed(1)}" width="${(unitW * 0.22).toFixed(1)}" height="${(bh * 0.2).toFixed(1)}" fill="${skin.trim}" opacity="0.92"/>
      <rect x="${(x + unitW * 0.54).toFixed(1)}" y="${(y + bh * 0.16).toFixed(1)}" width="${(unitW * 0.22).toFixed(1)}" height="${(bh * 0.2).toFixed(1)}" fill="${skin.trim}" opacity="0.92"/>
      ${twoStory ? `
      <rect x="${(x + unitW * 0.16).toFixed(1)}" y="${(y + bh * 0.52).toFixed(1)}" width="${(unitW * 0.22).toFixed(1)}" height="${(bh * 0.2).toFixed(1)}" fill="${skin.trim}" opacity="0.92"/>` : ''}
      <rect x="${(x + unitW * 0.55).toFixed(1)}" y="${(y + bh * (twoStory ? 0.56 : 0.5)).toFixed(1)}" width="${(unitW * 0.16).toFixed(1)}" height="${(bh * (twoStory ? 0.44 : 0.5)).toFixed(1)}" fill="${skin.roof}" opacity="0.75"/>`;
  }

  let trees = '';
  for (let i = 0; i < 4; i++) {
    const tx = (0.1 + i * 0.27 + r() * 0.05) * w;
    const ty = horizon - h * (0.02 + r() * 0.03);
    const rad = h * (0.1 + r() * 0.05);
    trees += `
      <rect x="${(tx - 3).toFixed(1)}" y="${(ty - rad * 0.4).toFixed(1)}" width="6" height="${(rad * 0.9).toFixed(1)}" fill="#4a4038"/>
      <circle cx="${tx.toFixed(1)}" cy="${(ty - rad).toFixed(1)}" r="${rad.toFixed(1)}" fill="${skin.leaf}" opacity="0.9"/>
      <circle cx="${(tx - rad * 0.5).toFixed(1)}" cy="${(ty - rad * 0.75).toFixed(1)}" r="${(rad * 0.66).toFixed(1)}" fill="${skin.leaf}" opacity="0.75"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${skin.sky}"/>
      <stop offset="100%" stop-color="#eef0ec"/>
    </linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7fae5a"/>
      <stop offset="100%" stop-color="#4c7d26"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  ${blocks}
  <rect x="0" y="${horizon.toFixed(1)}" width="${w}" height="${(h - horizon).toFixed(1)}" fill="url(#grass)"/>
  <rect x="0" y="${horizon.toFixed(1)}" width="${w}" height="${(h * 0.045).toFixed(1)}" fill="#4d4a42" opacity="0.35"/>
  ${trees}
  <rect x="0" y="${(h - 26)}" width="${w}" height="26" fill="rgba(33,42,35,0.62)"/>
  <text x="12" y="${h - 8}" font-family="Segoe UI, sans-serif" font-size="13" fill="#fff" opacity="0.95">${esc(label)}</text>
</svg>`;
}

function interior(w, h, skin, seed, label) {
  const r = rng(seed);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <rect width="${w}" height="${h}" fill="#e9e6de"/>
  <rect x="0" y="${(h * 0.72).toFixed(1)}" width="${w}" height="${(h * 0.28).toFixed(1)}" fill="#b99b74"/>
  <rect x="${(w * 0.08).toFixed(1)}" y="${(h * 0.16).toFixed(1)}" width="${(w * 0.3).toFixed(1)}" height="${(h * 0.42).toFixed(1)}" fill="#dbe4e6" stroke="${skin.trim}" stroke-width="6"/>
  <line x1="${(w * 0.23).toFixed(1)}" y1="${(h * 0.16).toFixed(1)}" x2="${(w * 0.23).toFixed(1)}" y2="${(h * 0.58).toFixed(1)}" stroke="${skin.trim}" stroke-width="5"/>
  <rect x="${(w * 0.52).toFixed(1)}" y="${(h * 0.3).toFixed(1)}" width="${(w * 0.36).toFixed(1)}" height="${(h * 0.28).toFixed(1)}" rx="6" fill="${skin.brick}" opacity="${(0.55 + r() * 0.2).toFixed(2)}"/>
  <rect x="${(w * 0.55).toFixed(1)}" y="${(h * 0.58).toFixed(1)}" width="${(w * 0.3).toFixed(1)}" height="${(h * 0.06).toFixed(1)}" fill="#8a7a63"/>
  <rect x="0" y="${(h - 26)}" width="${w}" height="26" fill="rgba(33,42,35,0.62)"/>
  <text x="12" y="${h - 8}" font-family="Segoe UI, sans-serif" font-size="13" fill="#fff" opacity="0.95">${esc(label)}</text>
</svg>`;
}

function plan(w, h, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <rect width="${w}" height="${h}" fill="#ffffff"/>
  <g stroke="#2f3a31" stroke-width="4" fill="none">
    <rect x="40" y="40" width="${w - 80}" height="${h - 90}"/>
    <line x1="${w * 0.55}" y1="40" x2="${w * 0.55}" y2="${h - 50}"/>
    <line x1="40" y1="${h * 0.52}" x2="${w * 0.55}" y2="${h * 0.52}"/>
    <line x1="${w * 0.55}" y1="${h * 0.42}" x2="${w - 40}" y2="${h * 0.42}"/>
  </g>
  <g fill="#8c4a32" opacity="0.10">
    <rect x="44" y="44" width="${w * 0.55 - 48}" height="${h * 0.52 - 48}"/>
    <rect x="${w * 0.55 + 4}" y="${h * 0.42 + 4}" width="${w * 0.45 - 48}" height="${h * 0.58 - 98}"/>
  </g>
  <g font-family="Segoe UI, sans-serif" font-size="15" fill="#5a655c">
    <text x="70" y="${h * 0.3}">Living</text>
    <text x="70" y="${h * 0.72}">Kitchen</text>
    <text x="${w * 0.6}" y="${h * 0.26}">Bedroom</text>
    <text x="${w * 0.6}" y="${h * 0.66}">Bedroom</text>
  </g>
  <rect x="0" y="${h - 26}" width="${w}" height="26" fill="rgba(33,42,35,0.62)"/>
  <text x="12" y="${h - 8}" font-family="Segoe UI, sans-serif" font-size="13" fill="#fff">${esc(label)}</text>
</svg>`;
}

function og(w, h, skin, name) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${skin.sky}"/>
  <rect x="0" y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="#4c7d26"/>
  <rect x="${w * 0.1}" y="${h * 0.24}" width="${w * 0.34}" height="${h * 0.34}" fill="${skin.brick}"/>
  <polygon points="${w * 0.08},${h * 0.24} ${w * 0.27},${h * 0.13} ${w * 0.46},${h * 0.24}" fill="${skin.roof}"/>
  <rect x="0" y="0" width="${w}" height="${h}" fill="rgba(33,42,35,0.55)"/>
  <text x="${w / 2}" y="${h * 0.47}" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="54" font-weight="700" fill="#ffffff">${esc(name)}</text>
  <text x="${w / 2}" y="${h * 0.6}" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="28" fill="#a8d17c">Memons Living Trust &#183; Pasadena, Texas</text>
</svg>`;
}

function write(rel, content) {
  const full = resolve(ROOT, 'public', rel.replace(/^\//, ''));
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  return rel;
}

let n = 0;
const twoStory = new Set(['enchanted-oaks-townhouses', 'fairmont-town-houses']);

for (const c of communities) {
  const skin = SKINS[c.slug] ?? SKINS['enchanted-oaks-townhouses'];
  const ts = twoStory.has(c.slug);
  // Detached houses get the house() drawing; apartment properties get rows.
  const houses = c.isHouseCollection === true;
  const exterior = (w, h, seed, label) =>
    houses ? house(w, h, skin, seed, label) : building(w, h, skin, seed, label, ts);

  write(c.heroImage, exterior(1920, 1080, c.slug + 'hero', c.name)); n++;

  c.gallery.forEach((g, i) => {
    const isInterior = /kitchen|living|bedroom|laundry|interior/i.test(g.alt);
    write(g.src, isInterior
      ? interior(1200, 900, skin, c.slug + i, `${c.shortName} — photo ${i + 1}`)
      : exterior(1200, 900, c.slug + i, `${c.shortName} — photo ${i + 1}`));
    n++;
  });

  for (const u of c.units) {
    // For a house collection the "floor plan" slot holds the house photo,
    // so draw a house rather than a plan drawing.
    write(u.floorPlanImage, houses
      ? house(1000, 750, skin, u.id, u.floorPlanName)
      : plan(1000, 750, `${c.shortName} — ${u.floorPlanName}`));
    n++;
    u.photos.forEach((p, i) => {
      write(p.src, interior(900, 600, skin, u.id + i, `${u.floorPlanName} — photo ${i + 1}`));
      n++;
    });
  }

  write(`/images/og/${c.slug}.svg`, og(1200, 630, skin, c.name)); n++;
}

write('/images/og/default.svg', og(1200, 630, SKINS['enchanted-oaks-townhouses'], 'Memons Living Trust'));
n++;

console.log(`Wrote ${n} placeholder images to public/images/`);
