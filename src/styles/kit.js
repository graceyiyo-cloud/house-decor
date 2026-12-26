// 其他款式共用的零件：圍椅、直紋柱、圓角桌面、籃子、小盆栽…
import * as THREE from 'three';
import { noise3 } from '../look.js';
import { rnd, curve, OAK, MET, BRASS, CER, SOIL, LEAF, LEAF2, TAU, HP, both } from '../models/parts.js';
import { bloom as flowerUp } from '../models/deco.js';
export * from '../models/parts.js';
export { THREE, noise3 };

export const RAT = 'wood:#cfa56f', WEAVE = 'wicker:#d8b98a', BLK = 'solid:#474541', JUTE = 'cloth:#d6be98', PAPER = '#fbf7ec';
export const PINK = '#e3bdb8', ROSE = '#c98f8a', SAGE = '#a9bba0', SKY = '#a9c0cb', BUTTER = '#ebd59b', LILAC = '#bdb2cb';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (t) => { t = clamp(t); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
// 圓角方形上的一點（p 越大越方）
export const sq = (a, p = 4) => { const c = Math.cos(a), s = Math.sin(a), r = (Math.abs(c) ** p + Math.abs(s) ** p) ** (-1 / p); return [c * r, s * r]; };
// 在另一個座標系裡建
export const at = (b, x, y, z, rot, f, s = 1) => { const o = b.base; b.base = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot || [0, 0, 0]))), new THREE.Vector3(s, s, s)); if (o) b.base.premultiply(o); f(); b.base = o; return b; };
export const rrect = (w, h, r, n = 5) => { const P = []; for (const [x, y, a] of [[1, 1, 0], [-1, 1, HP], [-1, -1, Math.PI], [1, -1, -HP]]) for (let i = 0; i <= n; i++) { const t = a + i / n * HP; P.push([x * (w / 2 - r) + Math.cos(t) * r, y * (h / 2 - r) + Math.sin(t) * r]); } return P; };
// 平放的板子，y 為上緣
export const slab = (b, P, t, x, y, z, c, e = 0.006, g) => b.plate(P, t, x, y - t / 2, z, c, { b: Math.min(e, t * 0.45), rot: [HP, 0, 0], g });
export const board = (b, w, d, t, y, c, r = 0.05, x = 0, z = 0, e) => slab(b, rrect(w, d, r, 7), t, x, y, z, c, e, w >= d ? 0 : 1);
// 旋轉體輪廓修圓
export const smooth = (P, n = P.length * 4) => curve(P.map(([r, y]) => [r, y, 0]), n).map(([r, y]) => [Math.max(0, r), y]);
// 直紋圓柱
export const flute = (b, r, h, x, y, z, c, n = 32, k = 0.06, r1 = r) => b.sheet(n * 6, 1, (u, v) => { const a = u * TAU, q = mix(r, r1, v) * (1 - k + k * Math.abs(Math.sin(a * n / 2)) ** 0.8); return [x + Math.sin(a) * q, y + v * h, z + Math.cos(a) * q]; }, c, { two: false, out: [x, y + h / 2, z], g: 1 });
// 沿 U 形繞一圈的靠背和扶手（左前 → 背後 → 右前）。H(s) 為高度，s 由前 0 到後 1
export const wrap = (b, w, d, y, H, c, { th = 0.05, p = 4.5, inn = c, rim = c, rr = th / 2, x = 0, z = 0, nu = 44, nv = 8, lean = 0, foot = 0 } = {}) => {
  const P = (k0) => (u, v0) => { const top = v0 > 0.999, k = top ? th / 2 : k0, v = top ? 1 : v0 * nv / (nv - 1) * 0.975, [q, s0] = sq(u * Math.PI, p), s = Math.max(0, s0), h = H(s, q), g = 1 + lean * v * s; return [x - (w / 2 - k) * q * (1 + lean * v * 0.5), y + (h - y) * v, z + d / 2 - (d - k) * s * g]; };
  b.sheet(nu, nv, P(0), c, { two: false, out: [x, y + 0.2, z + d * 0.2] }).sheet(nu, nv, P(th), inn, { two: false, inn: [x, y + 0.2, z + d * 0.2] });
  const m = P(th / 2), R = [m(0, foot), m(0, 0.5)]; for (let i = 0; i <= nu; i++) R.push(m(i / nu, 1)); R.push(m(1, 0.5), m(1, foot)); b.tube(R, rr, rim, { n: 0, seg: 9 }); return b;
};
// 圓角方形截面的旋轉成形：pr = [[比例, 高度]…]，由底部中心往外、往上、再往內
export const loft = (b, pr, w, d, x, y, z, c, { p = 5, seg = 52, inn, wave } = {}) => { const n = pr.length - 1, f = (u, v) => { const j = Math.round(v * n), [k, h] = pr[j], a = u * TAU, [q, s] = sq(a, p), g = k * (wave ? 1 + wave(a, h) : 1); return [x + q * w / 2 * g, y + h, z + s * d / 2 * g]; }; return b.sheet(seg, n, f, c, { two: false, [inn ? 'inn' : 'out']: [x, y + (pr[0][1] + pr[n][1]) / 2, z] }); };
// 籃子：外、內、上緣，回傳籃口高度
export const basket = (b, w, d, h, x, y, z, c = WEAVE, { p = 4, flare = 1.08, fill, rim = 0.009 } = {}) => {
  loft(b, [[0, 0], [0.9, 0], [0.98, h * 0.12], [flare, h]], w / flare, d / flare, x, y, z, c, { p }); loft(b, [[flare * 0.95, h], [0.9, h * 0.1], [0, h * 0.08]], w / flare, d / flare, x, y, z, c, { p, inn: 1 });
  const R = []; for (let i = 0; i < 40; i++) { const [q, s] = sq(i / 40 * TAU, p); R.push([x + q * w * 0.488, y + h, z + s * d * 0.488]); } b.tube(R, rim, c, { n: 0, close: true, seg: 7 });
  if (fill) loft(b, [[0.95, h * 0.72], [0.8, h * 0.96], [0.4, h * 1.07], [0, h * 1.09]], w * 0.98 / flare, d * 0.98 / flare, x, y, z, fill, { p, seg: 36 }); return y + h;
};
// 小盆栽
export const sprout = (b, x, y, z, r, h, c = CER, { n = 18, seed = 1, wid = 0.4, leaf = [LEAF, LEAF2], bend = 1.1 } = {}) => { const g = rnd(seed); b.lathe([[0, 0], [r * 0.72, 0], [r * 0.78, r * 0.06], [r, r * 1.5], [r * 0.9, r * 1.5], [r * 0.84, r * 1.3]], x, y, z, c, { seg: 24 }).disk(r * 0.86, x, y + r * 1.32, z, SOIL, null, 18); for (let i = 0; i < n; i++) b.leaf(x, y + r * 1.3, z, i * 2.4, 0.25 + (i % 5) * 0.25, h * g(0.75, 1.05), h * wid, leaf[i % 2], { bend, n: 5 }); };
// 直立的瓶罐
export const jar = (b, x, y, z, r, h, c, lid) => { b.lathe([[0, 0], [r * 0.94, 0], [r, h * 0.05], [r, h * 0.78], [r * 0.8, h * 0.86], [r * 0.8, h], [0, h]], x, y, z, c, { seg: 22 }); if (lid) b.cyl(r * 0.86, r * 0.86, h * 0.16, x, y + h * 0.94, z, lid); };
// 坐墊、靠墊
export const pad = (b, w, h, d, x, y, z, c = 'cloth:C', seed = 1, o = {}) => b.soft(w, h, d, x, y, z, c, { r: Math.min(0.05, h * 0.4), puff: [0.003, 0.02, 0.008], wr: 0.009, div: 6, seed, ...o });
export const lean = (b, w, h, x, y, z, c = 'cloth:C', seed = 1, o = {}) => b.soft(w, h, 0.16, x, y, z, c, { r: 0.055, puff: [0.003, 0.016, 0.03], wr: 0.011, div: 6, seed: seed + 4, rot: [-0.18, 0, 0], ...o });
// 拉扣的軟包，正面朝 +z，y 為下緣
export const tuft = (b, w, h, x, y, z, c, { s = 0.17, k = 0.03, tilt = 0, btn = 'velvet:D', t = 0.02 } = {}) => at(b, x, y, z, [tilt, 0, 0], () => {
  const nx = Math.max(2, Math.round(w / s)), ny = Math.max(2, Math.round(h / s)); b.sheet(nx * 7, ny * 7, (u, v) => { const p = u * nx, q = v * ny, m = Math.sqrt(Math.abs(Math.sin((p + q) * HP) * Math.sin((p - q) * HP))), e = clamp(Math.min(Math.min(u, 1 - u) * w, Math.min(v, 1 - v) * h) / 0.045); return [(u - 0.5) * w, v * h, e ** 0.5 * (t + k * m)]; }, c, { two: false, out: [0, h / 2, -2] });
  for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) if ((i + j) % 2 === 0) b.sph(0.0095, (i / nx - 0.5) * w, j / ny * h, t + 0.003, btn, [1, 1, 0.6], null, 7);
});
// 一條一條的直向軟包
export const channel = (b, w, h, x, y, z, c, { n = Math.round(w / 0.13), k = 0.034, tilt = 0, round = 0 } = {}) => at(b, x, y, z, [tilt, 0, 0], () => b.sheet(n * 8, 10, (u, v) => { const m = Math.abs(Math.sin(u * n * Math.PI)) ** 0.55, e = clamp(Math.min(v, 1 - v) * h / 0.05), top = h - round * (2 * Math.abs(u - 0.5)) ** 2.6; return [(u - 0.5) * w, v * top, e ** 0.5 * (0.01 + k * m)]; }, c, { two: false, out: [0, h / 2, -2] }));
// 藤編面板：細框加編織面
export const cane = (b, w, h, x, y, z, c = OAK, { t = 0.03, d = 0.022, back = 0 } = {}) => { for (const s of both) b.box(t, h, d, x + s * (w - t) / 2, y, z, c, 0.004, null, 1).box(w - 2 * t, t, d, x, y + (s > 0 ? h - t : 0), z, c, 0.004, null, 0); b.box(w - t * 1.6, h - t * 1.6, d * 0.35, x, y + t * 0.8, z + back, 'wicker:#ead2a6', 0); };
// 鋼琴鍵盤：y 為白鍵底、z 為中心
export const keys = (b, y, z, w = 1.32, n = 42) => { const k = w / n; for (let i = 0; i < n; i++) b.box(k - 0.0014, 0.02, 0.15, -w / 2 + k * (i + 0.5), y, z, 'gloss:#fbf8f0', 0.0012); for (let i = 0; i < n - 1; i++) if (![2, 6].includes(i % 7)) b.box(k * 0.55, 0.016, 0.095, -w / 2 + k * (i + 1), y + 0.016, z - 0.028, 'gloss:#33312f', 0.002); };
// 一排掛著的衣服
export const clothes = (b, x0, x1, y, z, C, seed = 1) => { const r = rnd(seed), n = C.length; b.rod(x0, y, z, x1, y, z, 0.011, 0.011, BRASS, 12); C.forEach((c, i) => { const x = mix(x0, x1, (i + 0.5) / n) + r(-0.01, 0.01), l = r(0.62, 0.95), w = r(0.38, 0.44), a = r(-0.16, 0.16); b.tube([[x, y + 0.012, z], [x + 0.012, y + 0.022, z], [x + 0.014, y, z], [x, y - 0.03, z]], 0.0022, MET, { n: 10, seg: 5 }); at(b, x, y - 0.03, z, [0, HP + a, 0], () => b.sheet(16, 9, (u, v) => { const t = u * TAU, [q, s] = sq(t, 2.6), sh = Math.min(1, v / 0.12), ww = w / 2 * (0.16 + 0.84 * sh ** 0.6) * (1 - 0.1 * v), dd = 0.028 + 0.012 * v; return [q * ww, -v * l - 0.05 * Math.abs(q) * sh, s * dd * (1 + 0.35 * Math.sin(q * 9 + i))]; }, (c.includes(':') ? c : 'sheet:' + c))); }); };
// 小書擋、畫框以外的小擺飾
export const vaseTall = (b, x, y, z, h, c) => b.lathe([[0, 0], [h * 0.22, 0], [h * 0.3, h * 0.2], [h * 0.26, h * 0.5], [h * 0.11, h * 0.78], [h * 0.1, h * 0.92], [h * 0.14, h], [h * 0.11, h], [0, h * 0.85]], x, y, z, c, { seg: 26 });
export const logs = (b, L, seed = 1) => { const r = rnd(seed); for (const [x, y, z, l, R, rot] of L) at(b, x, y, z, rot, () => { b.rod(-l / 2, 0, 0, l / 2, 0, 0, R, R * r(0.88, 1), 'bark:' + ['#7a5f4c', '#86695a', '#8f745f'][Math.floor(r(0, 2.99))], 11); for (const s of both) b.cyl(R * 0.86, R * 0.86, 0.004, s * (l / 2 + 0.0008), -0.002, 0, 'wood:#d8b98f', [0, 0, HP], 14); }); };
// 層板上的擺設：b 書、s 疊書、k 籃子、p 盆栽、v 花瓶、f 相框、o 收納盒
export const deck = (b, y, L, z = 0, d = 0.2, H = [0.15, 0.22]) => L.forEach(([k, x, a, s]) => { if (k === 'b') books(b, x, x + a, y, z, s, { h: H, d }); else if (k === 's') stack(b, x, y, z, s, a, 0.2, 0.15); else if (k === 'k') basket(b, a, d + 0.04, s || 0.16, x, y, z, WEAVE, { p: 5 }); else if (k === 'p') sprout(b, x, y, z, a, a * 2.8, s || CER, { seed: Math.round(x * 50) + 60 }); else if (k === 'v') vaseTall(b, x, y, z, a, s); else if (k === 'f') at(b, x, y, z, [-0.12, 0, 0], () => framed(b, a, a * 1.25, 0, 0, OAK, s, { t: 0.012, mat: 0.018, d: 0.014 })); else b.box(a, 0.16, d, x, y, z, s, 0.008).box(a * 0.3, 0.02, 0.003, x, y + 0.09, z + d / 2 + 0.001, OAK, 0.001); });
import { books, stack, framed } from '../models/parts.js';
// 拱形外框線：底邊在 y 0，r 為上方圓角
export const arch = (w, h, r = w / 2, n = 10) => { const P = [[w / 2, 0]]; for (let i = 0; i <= n; i++) { const a = i / n * HP; P.push([w / 2 - r + Math.cos(a) * r, h - r + Math.sin(a) * r]); } for (let i = r > w / 2 - 1e-6 ? 1 : 0; i <= n; i++) { const a = HP + i / n * HP; P.push([-w / 2 + r + Math.cos(a) * r, h - r + Math.sin(a) * r]); } P.push([-w / 2, 0]); return P; };
// 拱形的框：t 框寬、d 厚；bottom 為下框高（0 不做）
export const archFrame = (b, w, h, r, t, d, x, y, z, c, bottom = t) => { for (const s of both) { const O = [], I = [], n = 10, q = Math.max(0.001, r - t); for (let i = 0; i <= n; i++) { const a = i / n * HP; O.push([w / 2 - r + Math.cos(a) * r, h - r + Math.sin(a) * r]); I.push([w / 2 - r + Math.cos(a) * q, h - r + Math.sin(a) * q]); } const P = [[w / 2, 0], ...O, ...(r < w / 2 - 1e-6 ? [[0, h], [0, h - t]] : []), ...I.reverse(), [w / 2 - t, 0]]; b.plate(s > 0 ? P : P.map(([a, e]) => [-a, e]).reverse(), d, x, y, z, c, { b: Math.min(0.006, d * 0.3), g: 1 }); } if (bottom) b.box(w - t * 2, bottom, d, x, y, z, c, 0.003, null, 0); };
// 摺好的衣服、毛巾
export const FOLD = ['#f5f0e6', '#e3bdb8', '#a9c0cb', '#ebd59b', '#a9bba0', '#d9b59c', '#bdb2cb'];
export const folded = (b, x, y, z, w = 0.3, d = 0.3, n = 3, seed = 1, h = 0.045) => { for (let i = 0; i < n; i++) b.soft(w * (1 - (i % 2) * 0.05), h, d, x, y + i * h * 0.96, z, 'cloth:' + FOLD[(i * 3 + seed) % FOLD.length], { r: h * 0.42, puff: [0.002, 0.004, 0.002], div: 1, seed: seed + i }); return y + n * h * 0.96; };
// 束起來的布簾：tie 為綁帶高度
export const drape = (b, x, z, y1, y0, r, c, { tie = 0.95, band = BRASS, k = 0.55, flat = 0.8 } = {}) => { b.sheet(42, 16, (u, v) => { const y = mix(y1, y0, v), q = r * (1 - k * Math.exp(-(((y - tie) / 0.24) ** 2))) * (1 + 0.16 * Math.sin(u * TAU * 7 + v)), a = u * TAU; return [x + Math.cos(a) * q, y, z + Math.sin(a) * q * flat]; }, c); if (band) b.tor(r * (1 - k) + 0.006, 0.007, x, tie, z, band, [HP, 0, 0]); };
// 一串小燈：沿著折線掛
export const lights = (b, P, n, { sag = 0.06, r = 0.013, c = 'glow:#ffe6b0', wire = 'solid:#8a9a86' } = {}) => { const Q = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 8; j++) { const t = j / 8; Q.push(P[i].map((v, a) => mix(v, P[i + 1][a], t) - (a === 1 ? sag * 4 * t * (1 - t) : 0))); } Q.push(P[P.length - 1]); b.tube(Q, 0.0028, wire, { n: 0, seg: 4 }); for (let i = 0; i < n; i++) { const e = (i + 0.5) / n * (Q.length - 1), a = Math.floor(e), t = e - a; b.sph(r, ...Q[a].map((v, k) => mix(v, Q[a + 1][k], t) - (k === 1 ? r * 0.9 : 0)), c, [1, 1.25, 1], null, 4); } };
// 三角旗
export const flags = (b, a, e, n, sag, C, s = 0.09) => { const f = (t) => a.map((v, k) => mix(v, e[k], t) - (k === 1 ? sag * 4 * t * (1 - t) : 0)), P = []; for (let i = 0; i <= 14; i++) P.push(f(i / 14)); b.tube(P, 0.0025, 'cloth:#f4ecdc', { n: 0, seg: 4 }); const dx = e[0] - a[0], dz = e[2] - a[2], L = Math.hypot(dx, dz) || 1; for (let i = 0; i < n; i++) { const [x, y, z] = f((i + 0.5) / n); b.sheet(4, 4, (u, v) => { const q = (u - 0.5) * s * (1 - v); return [x + dx / L * q + dz / L * 0.004 * Math.sin(v * 3), y - v * s * 1.15, z + dz / L * q]; }, 'sheet:' + C[i % C.length]); } };
// 小圓環（面數少）
export const ring = (b, r, t, x, y, z, c, rot, n = 14, seg = 5) => b.tube(Array.from({ length: n }, (_, i) => [Math.cos(i / n * TAU) * r, Math.sin(i / n * TAU) * r, 0]), t, c, { n: 0, close: true, seg, x, y, z, rot });
// 封閉折線（逆時針）依長度取點：回傳 [x, z, 外法線 x, 外法線 z]
export const path = (P) => { const n = P.length, L = [0]; for (let i = 0; i < n; i++) L.push(L[i] + Math.hypot(P[(i + 1) % n][0] - P[i][0], P[(i + 1) % n][1] - P[i][1])); return { len: L[n], at: (u) => { const s = clamp(u, 0, 0.999999) * L[n]; let i = 0; while (L[i + 1] < s) i++; const a = P[i], e = P[(i + 1) % n], l = L[i + 1] - L[i] || 1, t = (s - L[i]) / l; return [mix(a[0], e[0], t), mix(a[1], e[1], t), (e[1] - a[1]) / l, (a[0] - e[0]) / l]; } }; };
// 直紋牆：沿著外框線一圈
export const fluteWall = (b, P, y, h, c, { s = 0.045, k = 0.011 } = {}) => { const q = path(P), n = Math.round(q.len / s); return b.sheet(n * 5, 1, (u, v) => { const [x, z, a, e] = q.at(u), o = -k + k * Math.abs(Math.sin(u * n * Math.PI)) ** 0.8; return [x + a * o, y + v * h, z + e * o]; }, c, { two: false, out: [0, y + h / 2, 0], g: 1 }); };
// 桌巾：P 為桌面外框，y 桌面高
export const tableCloth = (b, P, y, drop, c, { f = 0.03, n = 24, col, hem = 'C' } = {}) => { const q = path(P); slab(b, P, 0.008, 0, y, 0, c, 0.003); return b.sheet(n * 8, 10, (u, v) => { const [x, z, a, e] = q.at(u), o = 0.002 + 0.012 * Math.min(1, v * 6) + v * f * (0.55 + 0.45 * Math.sin(u * TAU * n) + 0.2 * Math.sin(u * TAU * 5)); return [x + a * o, y - 0.004 - drop * v + 0.01 * Math.sin(u * TAU * 3) * v, z + e * o]; }, 'sheet:#ffffff', { col: col || ((u, v) => (v > 0.84 ? hem : c.split(':')[1])) }); };
// 餐具
export const plates = (b, x, y, z, r, n, C) => { for (let i = 0; i < n; i++) b.lathe([[0, 0], [r * 0.55, 0], [r, r * 0.16], [r * 0.98, r * 0.2], [r * 0.55, r * 0.06], [0, r * 0.06]], x, y + i * r * 0.12, z, 'enamel:' + C[i % C.length], { seg: 24 }); return y + n * r * 0.12 + r * 0.1; };
export const mug = (b, x, y, z, c, h = 0.085, side = 1) => { const r = h * 0.44; b.lathe([[0, 0], [r * 0.85, 0], [r, h * 0.12], [r, h], [r * 0.9, h], [r * 0.86, h * 0.12], [0, h * 0.1]], x, y, z, 'enamel:' + c, { seg: 20 }).tube([[x + side * r * 0.95, y + h * 0.8, z], [x + side * r * 1.6, y + h * 0.76, z], [x + side * r * 1.65, y + h * 0.4, z], [x + side * r * 0.95, y + h * 0.25, z]], h * 0.07, 'enamel:' + c, { n: 10, seg: 6 }); };
export const bowlUp = (b, x, y, z, r, c, n = 1) => { for (let i = 0; i < n; i++) b.lathe([[0, 0], [r * 0.45, 0], [r * 0.5, r * 0.08], [r * 0.9, r * 0.4], [r, r * 0.68], [r * 0.95, r * 0.68], [r * 0.82, r * 0.38], [0, r * 0.12]], x, y + i * r * 0.24, z, 'enamel:' + (Array.isArray(c) ? c[i % c.length] : c), { seg: 24 }); };
export const canister = (b, x, y, z, r, h, fill) => b.lathe([[0, 0], [r, 0], [r, h], [0, h]], x, y, z, 'glass:#dcebea', { seg: 20 }).cyl(r * 0.92, r * 0.92, h * 0.66, x, y + 0.004, z, 'rough:' + fill).cyl(r * 1.04, r * 1.04, h * 0.14, x, y + h, z, OAK);
// 中間挖方孔的板：y 為上緣，孔中心 (hx, hz)
export const holed = (b, w, d, t, y, hx, hz, hw, hd, c, r = 0.004) => { const zf = d / 2 - (hz + hd / 2), zb = hz - hd / 2 + d / 2, xl = hx - hw / 2 + w / 2, xr = w / 2 - (hx + hw / 2); return b.box(w, t, zf, 0, y - t, d / 2 - zf / 2, c, r, null, 0).box(w, t, zb, 0, y - t, -d / 2 + zb / 2, c, r, null, 0).box(xl, t, hd, -w / 2 + xl / 2, y - t, hz, c, 0, null, 0).box(xr, t, hd, w / 2 - xr / 2, y - t, hz, c, 0, null, 0); };
// 磁磚牆：正面朝 +z，off 為錯縫
export const tiles = (b, w, h, tw, th, x, y, z, rot, c, { off = 0.5, C, grout = '#e6e1d6' } = {}) => at(b, x, y, z, rot, () => { b.box(w, h, 0.01, 0, 0, -0.006, 'solid:' + grout, 0); const m = Math.round(h / th), n = Math.round(w / tw); th = h / m; tw = w / n; for (let j = 0; j < m; j++) for (let i = 0; i <= n; i++) { const s = j % 2 ? off * tw : 0, a = Math.max(-w / 2, -w / 2 + i * tw - s), e = Math.min(w / 2, -w / 2 + (i + 1) * tw - s); if (e - a > 0.01) b.box(e - a - 0.004, th - 0.004, 0.006, (a + e) / 2, j * th + 0.002, 0.001, C ? C(i, j) : c, 0); } });
// 搭在桿子上的毛巾：Y、z 為桿子位置
export const hangT = (b, x, w, l, Y, z, c, { q = 0, band, k = 0.42, r = 0.014 } = {}) => b.sheet(16, 22, (u, v) => { const s = (v - k) * (l * 1.72), a = Math.max(-HP, Math.min(HP, s / 0.016)), d = Math.max(0, Math.abs(s) - 0.025), f = 0.005 * Math.sin(u * 14 + q) * Math.min(1, d * 6); return [x + (u - 0.5) * w * (1 - 0.03 * Math.min(1, d * 3)), Y + r * Math.cos(a) - d, z + r * Math.sin(a) + f + Math.sign(s) * Math.min(0.006, d * 0.05)]; }, 'sheet:#ffffff', { col: (u, v) => (band && v > 0.86 && v < 0.94 ? band : c) });
// 掛在勾子上、上端束起的布
export const hookT = (b, x, y, z, w, l, c, seed = 0) => b.sheet(40, 14, (u, v) => { const a = u * TAU, k = 0.12 + 0.88 * sm(v * 1.5), [q, s] = sq(a, 2.4); return [x + q * w / 2 * k * (1 + 0.05 * Math.sin(v * 9 + seed)), y - v * l - 0.03 * Math.abs(q) * k, z + 0.012 + s * (0.012 + 0.018 * k) * (1 + 0.5 * Math.sin(q * 8 + seed))]; }, c);
// 朝上開的花（花心面數少）
export const bloom = (b, x, y, z, r, c, o) => flowerUp(b, x, y, z, r, c, { ck: 5, ...o });
// 一塊一塊的磚：四面。C 為輪流用的顏色，skip(u, y) 為 true 的正面磚不做；每塊只有正面和四條斜邊
export const bricks = (b, w, d, h, y, C, { bw = 0.15, bh = 0.06, x = 0, z = 0, gr = 'rough:#dcd4c6', skip } = {}) => {
  const m = Math.round(h / bh), G = {}, e = 0.0045; bh = h / m; b.box(w - 0.014, h, d - 0.014, x, y, z, gr, 0); let q = 0;
  const put = (k, u, v, l, c) => { const g = G[c] || (G[c] = { p: [], n: [], i: [] }), nx = [0, 1, 0, -1][k], nz = [1, 0, -1, 0][k], R = (k % 2 ? w : d) / 2, H = bh - 0.007, L = l - 0.007, T = (a, o) => [nx * o + nz * a, nz * o - nx * a], at = (a, t, o) => { const [X, Z] = T(a, R + o); return [x + X, t, z + Z]; };
    const face = (A, a, t, o) => { const s = g.p.length / 3, [X, Z] = T(a, o); for (const v of A) { g.p.push(...v); g.n.push(X, t, Z); } g.i.push(s, s + 1, s + 2, s, s + 2, s + 3); }, K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], I = K.map(([s, t]) => at(u + s * (L / 2 - e), v + t * (H / 2 - e), 0)), O = K.map(([s, t]) => at(u + s * L / 2, v + t * H / 2, -0.007));
    face(I, 0, 0, 1); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([s, t], j) => face([O[j], O[(j + 1) % 4], I[(j + 1) % 4], I[j]], s * 0.7, t * 0.7, 0.7)); };
  for (let j = 0; j < m; j++) for (let k = 0; k < 4; k++) { const L = k % 2 ? d : w, o = (j + k) % 2, n = Math.max(1, Math.round(L / bw)), l = L / n, v = y + (j + 0.5) * bh; for (let i = 0; i < n + o; i++) { const a = Math.max(-L / 2, -L / 2 + (i - o / 2) * l), t = Math.min(L / 2, -L / 2 + (i + 1 - o / 2) * l), c = C[(q++ * 5 + j) % C.length]; if (!(skip && k === 0 && skip((a + t) / 2, v))) put(k, (a + t) / 2, v, t - a, c); } }
  for (const c in G) b.add(G[c], 0, 0, 0, 'rough:' + c);
};
