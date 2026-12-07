// Baut die Wortmarke "KHATERA GROSS | HOME STAGING" aus den Original-Vektoren der Designerin
// (brand-originale/wortmarke-khatera-gross.svg), mit leicht kräftigerer Strichstärke.
// Aufruf: node scripts/logo-khatera.mjs
//   → src/assets/brand/khatera-gross-home-staging.svg            (eine Zeile, Header ab Tablet)
//   → src/assets/brand/khatera-gross-home-staging-gestapelt.svg  (zweizeilig, Handy-Header, Footer, Vorschaubild)
//   → public/favicon.svg                                          (schlichtes K in Espresso)
import fs from 'node:fs';

const quelle = fs.readFileSync(new URL('../brand-originale/wortmarke-khatera-gross.svg', import.meta.url), 'utf8');
const d = [...quelle.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
if (d.length !== 23) throw new Error(`Erwartet 23 Buchstaben, gefunden ${d.length}`);
// Original-Koordinaten: Zeile 1 (KHATERA GROSS) x 344.42–657.76, y 359.64–394.56; Zeile 2 (HOME STAGING) x 421.79–580.39, y 408.28–418.09
const L1 = { x0: 344.42, x1: 657.76, y0: 359.64, y1: 394.56 };
const L2 = { x0: 421.79, x1: 580.39, y0: 408.28, y1: 418.09 };
const STROKE = 0.9;      // Verstärkung KHATERA GROSS (sichtbare Einheiten)
const STROKE_SUB = 0.35; // Verstärkung HOME STAGING (sichtbare Einheiten), die Unterzeile ist feiner
const n = (v) => +v.toFixed(3);
const grp = (idx, tx, ty, s, ox, oy, sw) =>
  `<g transform="translate(${n(tx)} ${n(ty)}) scale(${n(s)}) translate(${n(-ox)} ${n(-oy)})" stroke-width="${n(sw / s)}">${idx.map((i) => `<path d="${d[i]}"/>`).join('')}</g>`;
const svg = (w, h, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}"><g fill="currentColor" stroke="currentColor" stroke-linejoin="round">${inner}</g></svg>`;
const zeile1 = [...Array(12).keys()];
const zeile2 = Array.from({ length: 11 }, (_, k) => 12 + k);
const pad = 1.5;
const w1 = L1.x1 - L1.x0, h1 = L1.y1 - L1.y0, w2 = L2.x1 - L2.x0, h2 = L2.y1 - L2.y0;

// 1) Eine Zeile: KHATERA GROSS | HOME STAGING, HOME STAGING auf halbe Versalhöhe skaliert und mittig
{
  const s2 = (h1 * 0.5) / h2, gap = 16;
  const xr = pad + w1 + gap, xs = xr + 1.2 + gap;
  const w = xs + w2 * s2 + pad, h = h1 + 2 * pad;
  const inner = grp(zeile1, pad, pad, 1, L1.x0, L1.y0, STROKE)
    + `<rect x="${n(xr)}" y="${n(pad + 2)}" width="1.2" height="${n(h1 - 4)}" stroke="none"/>`
    + grp(zeile2, xs, pad + (h1 - h2 * s2) / 2, s2, L2.x0, L2.y0, STROKE_SUB);
  fs.writeFileSync(new URL('../src/assets/brand/khatera-gross-home-staging.svg', import.meta.url), svg(w, h, inner));
}
// 2) Gestapelt: Anordnung wie im Original (KHATERA GROSS über HOME STAGING), Abstand wie in der Vorlage
{
  const gap = L2.y0 - L1.y1;
  const w = w1 + 2 * pad, h = h1 + gap + h2 + 2 * pad;
  const inner = grp(zeile1, pad, pad, 1, L1.x0, L1.y0, STROKE) + grp(zeile2, pad + (L2.x0 - L1.x0), pad + h1 + gap, 1, L2.x0, L2.y0, STROKE_SUB);
  fs.writeFileSync(new URL('../src/assets/brand/khatera-gross-home-staging-gestapelt.svg', import.meta.url), svg(w, h, inner));
}
// 3) Favicon: das K aus der Wortmarke, Espresso auf Creme
{
  const kx0 = 344.42, kw = 19.16, ky0 = 360.82, kh = 32.71, size = 64, s = 40 / kh;
  const tx = (size - kw * s) / 2, ty = (size - kh * s) / 2;
  fs.writeFileSync(new URL('../public/favicon.svg', import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="14" fill="#f6f1eb"/><g transform="translate(${n(tx)} ${n(ty)}) scale(${n(s)}) translate(${n(-kx0)} ${n(-ky0)})" fill="#2a2420" stroke="#2a2420" stroke-width="1.1" stroke-linejoin="round"><path d="${d[0]}"/></g></svg>`);
}
console.log('Logo und Favicon geschrieben');
