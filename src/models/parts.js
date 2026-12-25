// 共用的材質色與零件：把手、櫃門、花盆、書、寢具、水龍頭、畫框…
import { rnd, curve } from '../builder.js';

export const OAK = 'wood:#c9a57f', WAL = 'wood:#8f6d52', LINEN = 'cloth:#f3efe6', MET = 'metal:#c9c9c5', BRASS = 'metal:#c8aa74', INK = 'solid:#4c4944', WHITE = '#f8f5ef', CER = 'enamel:#f8f5ef', SOIL = 'rough:#6a5442', STEM = 'solid:#7d9766', LEAF = 'leaf:#6b9163', LEAF2 = 'leaf:#8aa873', STONE = 'stone:#f3efe6';
export const TAU = Math.PI * 2, HP = Math.PI / 2, both = [-1, 1];
const COVERS = ['#c98f8a', '#a9bba0', '#ebd59b', '#a9c0cb', '#e6d8c3', '#bdb2cb', '#7d8f9a', '#b98f68', '#8a9d86', '#f1ece2', '#a86f66'];

export const pull = (b, x, y, z, l, up, c = BRASS) => { const d = 0.026, q = l / 2 - 0.012; up ? b.rod(x, y - l / 2, z + d, x, y + l / 2, z + d, 0.0055, 0.0055, c) : b.rod(x - l / 2, y, z + d, x + l / 2, y, z + d, 0.0055, 0.0055, c); for (const s of both) up ? b.rod(x, y + s * q, z, x, y + s * q, z + d, 0.0045, 0.0045, c, 6) : b.rod(x + s * q, y, z, x + s * q, y, z + d, 0.0045, 0.0045, c, 6); };
export const knob = (b, x, y, z, r = 0.016, c = WAL) => b.lathe([[0, 0], [r * 0.45, 0], [r * 0.4, r * 0.9], [r, r * 1.3], [r * 0.95, r * 1.9], [r * 0.5, r * 2.15], [0, r * 2.2]], x, y, z, c, { seg: 14, rot: [HP, 0, 0] });
// 櫃門、抽屜面：st 為 panel 框板、flat 平板、slat 直條；hd 為把手 v 直、h 橫、k 圓鈕
export const front = (b, w, h, x, y, z, c, st = 'panel', hd = '', side = 1, hc) => {
  w -= 0.007; h -= 0.007; y += 0.0035; let t = 0.018;
  if (st === 'panel') { const r = Math.min(0.055, w * 0.2, h * 0.22); t = 0.022; b.box(w, h, 0.013, x, y, z + 0.0065, c, 0.002, null, h > w ? 1 : 0); for (const s of both) b.box(r, h, 0.01, x + s * (w - r) / 2, y, z + 0.017, c, 0.003, null, 1).box(w - 2 * r, r, 0.01, x, y + (s > 0 ? h - r : 0), z + 0.017, c, 0.003, null, 0); }
  else if (st === 'slat') { b.box(w, h, 0.01, x, y, z + 0.005, c, 0.002); const n = Math.round(w / 0.034); for (let i = 0; i < n; i++) b.box(w / n - 0.012, h, 0.012, x - w / 2 + w / n * (i + 0.5), y, z + 0.015, c, 0.003, null, 1); t = 0.021; }
  else b.box(w, h, t, x, y, z + t / 2, c, 0.004, null, st === 'tall' ? 1 : 0);
  if (hd === 'v') pull(b, x + side * (w / 2 - 0.035), y + h * 0.5, z + t, Math.min(0.24, h * 0.32), true, hc); else if (hd === 'vt') pull(b, x + side * (w / 2 - 0.035), y + h - 0.12, z + t, 0.14, true, hc); else if (hd === 'vb') pull(b, x + side * (w / 2 - 0.035), y + 0.12, z + t, 0.14, true, hc);
  else if (hd === 'h') pull(b, x, y + h * 0.5, z + t, Math.min(0.16, w * 0.4), false, hc); else if (hd === 'k') knob(b, x, y + h * 0.5, z + t, 0.015, hc);
};
// 花盆，回傳土面高度
export const pot = (b, r, h, c = 'enamel:C', st = 0) => {
  const t = r * 0.09; b.lathe(st === 1 ? [[0, 0], [r * 0.62, 0], [r * 0.68, h * 0.04], [r * 0.98, h * 0.45], [r, h * 0.7], [r * 0.93, h], [r * 0.93 - t, h], [r * 0.88 - t, h * 0.8]] : [[0, 0], [r * 0.7, 0], [r * 0.74, h * 0.03], [r * 0.93, h * 0.82], [r, h * 0.83], [r * 1.02, h * 0.98], [r, h], [r - t, h], [r * 0.9 - t, h * 0.8]], 0, 0, 0, c, { seg: 30 });
  b.disk(r * 0.88, 0, h * 0.88, 0, SOIL, null, 24); return h * 0.88;
};
// 一排書：從 x0 排到 x1
export const books = (b, x0, x1, y, z, seed = 1, { h = [0.17, 0.25], d = 0.19 } = {}) => {
  const r = rnd(seed); let x = x0; while (x < x1 - 0.02) {
    const t = Math.min(r(0.017, 0.042), x1 - x), q = r(...h), c = COVERS[Math.floor(r(0, COVERS.length - 0.01))], e = d * r(0.82, 1), f = z + d / 2; b.box(t - 0.001, q, e, x + t / 2, y, f - e / 2, c, 0.003).box(t - 0.007, 0.001, e - 0.012, x + t / 2, y + q - 0.0002, f - e / 2 - 0.004, '#f4eee0', 0);
    if (t > 0.02) b.box(t * 0.72, 0.022, 0.001, x + t / 2, y + q * 0.72, f + 0.0003, r() > 0.5 ? '#f4eee0' : '#d8bd85', 0); x += t;
  }
};
export const stack = (b, x, y, z, seed = 1, n = 3, w = 0.24, d = 0.17) => { const r = rnd(seed); for (let i = 0; i < n; i++) { const t = r(0.022, 0.038), a = r(-0.25, 0.25), c = COVERS[Math.floor(r(0, COVERS.length - 0.01))], k = 1 - i * 0.05; b.box(w * k, 0.003, d * k, x, y, z, c, 0.001, [0, a, 0]).box(w * k - 0.008, t - 0.006, d * k - 0.01, x + 0.002, y + 0.003, z, '#f4eee0', 0, [0, a, 0]).box(w * k, 0.003, d * k, x, y + t - 0.003, z, c, 0.001, [0, a, 0]); b.box(0.004, t, d * k, x - Math.cos(a) * w * k / 2, y, z + Math.sin(a) * w * k / 2, c, 0.001, [0, a, 0]); y += t; } return y; };
// 寢具：床墊、棉被、反折、枕頭；z 往 + 為床尾
export const bedding = (b, w, l, y, { two = false, c = 'cloth:C', fold = 'cloth:#f5f1e8', drop = 0.27, over = 0.02, x = 0, z = 0 } = {}) => {
  b.soft(w - 0.05, 0.2, l, x, y, z, LINEN, { r: 0.05, puff: [0.003, 0.004, 0.003] }); const q = l * 0.7, t = y + 0.215;
  b.soft(w + over, drop, q, x, t - drop + 0.03, z + l / 2 - q / 2 + 0.012, c, { r: 0.06, puff: [0.004, 0.026, 0.004], wr: 0.026, div: 16, f: 4.3, seed: w * 7 });
  b.soft(w + over + 0.006, 0.09, l * 0.17, x, t - 0.028, z + l / 2 - q - 0.02, fold, { r: 0.04, puff: [0, 0.01, 0.01], wr: 0.018, div: 12, f: 5 });
  for (const s of two ? [-w / 4, w / 4] : [0]) b.pillow(Math.min(0.64, w * 0.62), 0.4, 0.19, x + s, t + 0.055, z - l / 2 + 0.24, LINEN, [-1.16, 0, 0], s * 3 + 4);
};
// 披在床尾或扶手的毯子
export const throwOver = (b, w, d, y, z, c, drop = 0.18) => b.sheet(40, 14, (u, v0) => { const v = Math.min(1, Math.max(0, (v0 - 0.0715) / 0.857)), hem = v0 < 0.05 || v0 > 0.95 ? 0.026 : 0, s = (u - 0.5) * (w + drop * 2), a = Math.abs(s), e = Math.max(0, a - w / 2 + 0.03), k = Math.min(1, e / 0.05), m = Math.min(1, a / (w / 2)); return [Math.sign(s) * (Math.min(a, w / 2 - 0.03) + 0.045 * Math.sin(k * HP) - hem * k * 0.5), y - 0.024 * m * m - 0.045 * (1 - Math.cos(k * HP)) - Math.max(0, e - 0.05) + (1 - k) * 0.004 * Math.sin(v * 11 + u * 9) - hem * (1 - k), z + (v - 0.5) * d + Math.sin(u * 8) * 0.012 * (1 + k)]; }, c);
export const tap = (b, x, y, z, h, reach, c = MET, r = 0.012) => { b.cyl(r * 1.7, r * 1.9, 0.02, x, y, z, c); b.tube([[x, y, z], [x, y + h * 0.7, z], [x, y + h, z + reach * 0.35], [x, y + h * 0.96, z + reach * 0.85], [x, y + h * 0.76, z + reach]], r, c, { n: 22 }); b.rod(x + r, y + h * 0.28, z, x + r * 5, y + h * 0.38, z, r * 0.55, r * 0.45, c); };
// 掛牆的框：y 為底部
export const framed = (b, w, h, x, y, c, art, { t = 0.022, mat = 0.045, d = 0.022, crop } = {}) => { for (const s of both) b.box(t, h, d, x + s * (w - t) / 2, y, d / 2, c, 0.004, null, 1).box(w - t * 2, t, d, x, y + (s > 0 ? h - t : 0), d / 2, c, 0.004, null, 0); b.box(w - t, h - t, 0.008, x, y + t / 2, 0.006, '#fbf9f3', 0); b.art(art, w - 2 * t - 2 * mat, h - 2 * t - 2 * mat, x, y + h / 2, 0.0108, null, 'art', crop); };
export const flame = (b, x, y, z, h, r) => { const mixc = (p, q, t) => p.map((v, i) => Math.round(v + (q[i] - v) * t)), hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); for (const k of [1, 0.6]) b.sheet(16, 12, (u, v) => { const a = u * TAU, q = Math.sin(Math.min(1, v + 0.03) ** 0.5 * Math.PI) * r * k * (1 + 0.14 * Math.sin(a * 3 + v * 6)); return [x + Math.cos(a) * q + Math.sin(v * 5 + x * 20) * r * 0.45 * v, y + v * h * (0.45 + k * 0.55), z + Math.sin(a) * q * 0.8]; }, 'fire:#ffffff', { out: [x, y + h * 0.4, z], two: false, col: (u, v) => hex(k === 1 ? mixc([250, 176, 84], [222, 92, 48], v ** 1.3) : mixc([255, 240, 190], [248, 178, 86], v)) }); };
// 蝴蝶結
export const bow = (b, x, y, z, s, c, rot) => { for (const e of both) { b.sheet(14, 4, (u, v) => { const a = u * TAU, q = 0.5 - 0.5 * Math.cos(a); return [x + e * s * (0.06 + q * 0.62), y + Math.sin(a) * s * 0.3 * (0.35 + q), z + (v - 0.5) * s * 0.34 * (0.5 + q * 0.6)]; }, c, { rot }); b.sheet(8, 2, (u, v) => [x + e * s * (0.08 + u * 0.5), y - u * s * 0.75 + Math.sin(u * 6) * s * 0.05, z + (v - 0.5) * s * 0.26 * (0.6 + u * 0.6) + 0.004], c, { rot }); } b.sph(s * 0.12, x, y, z, c.replace('sheet:', 'cloth:'), [1, 1, 1.3], rot); };
export { rnd, curve };
// 水槽、洗手盆的凹槽：圓角方形往下收
export const bowl = (b, w, d, h, x, y, z, c, k = 0.3) => b.sheet(48, 12, (u, v) => { const a = u * TAU, e = (q, p) => Math.sign(q) * Math.abs(q) ** p, s = e(Math.cos(v * HP), 0.32); return [x + w / 2 * s * e(Math.cos(a), k), y - h * e(Math.sin(v * HP), 0.32), z + d / 2 * s * e(Math.sin(a), k)]; }, c, { inn: [x, y, z], two: false });
// 櫃身：離地、踢腳內縮
export const carcass = (b, w, h, d, c, foot = 0.08) => { if (foot) b.box(w - 0.06, foot, d - 0.08, 0, 0, -0.02, 'solid:#6f675d', 0); b.box(w, h - foot, d, 0, foot, 0, c, 0.004, null, w > h ? 0 : 1); };
