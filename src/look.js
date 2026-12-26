// 物品的材質（木紋、布紋、金屬…）、反光環境，以及畫面靜止時的柔和光影
import * as THREE from 'three';

/* ---------- 雜訊 ---------- */
const RND = new Float32Array(8192);
{ let s = 11; for (let i = 0; i < 8192; i++) RND[i] = (s = (s * 16807) % 2147483647) / 2147483647; }
const H2 = (i, j, k) => RND[(i * 127 + j * 1009 + k * 313) & 8191];
const mod = (a, n) => ((a % n) + n) % n, mix = (a, b, t) => a + (b - a) * t, sm = (t) => t * t * (3 - 2 * t);
// 週期為 px、py 的平滑雜訊，值 0～1
export function noise(x, y, px, py, k = 0) {
  const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j), a = mod(i, px), b = mod(i + 1, px), c = mod(j, py), d = mod(j + 1, py);
  return mix(mix(H2(a, c, k), H2(b, c, k), u), mix(H2(a, d, k), H2(b, d, k), u), v);
}
export function noise3(x, y, z) {
  const k = Math.floor(z), w = sm(z - k), i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j);
  const f = (n) => mix(mix(H2(i, j, n), H2(i + 1, j, n), u), mix(H2(i, j + 1, n), H2(i + 1, j + 1, n), u), v);
  return mix(f(k), f(k + 1), w);
}

/* ---------- 紋理：f(x, y, o) 填入 o = [r, g, b, 高度, 透明]，顏色是乘在物品顏色上的倍率 ---------- */
const stroke = (n, w) => { const d = Math.abs(n - Math.round(n)); return d < w ? 1 - d / w : 0; };
const TEX = {
  wood: { s: 512, m: [1.3, 0.65], b: 2.2, f(x, y, o) { // x 沿木紋
    const w = y * 8 + 1.5 * noise(x * 2, y * 3, 2, 3, 1) + 0.5 * noise(x * 5, y * 8, 5, 8, 2), r = w - Math.floor(w), ring = r ** 4 * 0.9 + 0.25 * (1 - r) ** 7;
    const fine = noise(x * 7, y * 96, 7, 96, 3), pore = noise(x * 34, y * 190, 34, 190, 4) > 0.8 ? 1 : 0, tone = noise(x * 1, y * 4, 1, 4, 5);
    const k = 1.03 - 0.2 * ring - 0.13 * fine - 0.1 * pore - 0.08 * tone; o[0] = k; o[1] = k * (1 - 0.055 * ring - 0.02 * fine); o[2] = k * (1 - 0.13 * ring - 0.05 * fine); o[3] = -0.35 * ring - 0.25 * fine - 0.5 * pore;
  } },
  cloth: { s: 512, m: [0.34, 0.34], b: 1.6, f(x, y, o) {
    const n = 72, a = x * n, c = y * n, i = Math.floor(a), j = Math.floor(c), up = (i + j) & 1, u = Math.sin((a - i) * Math.PI), v = Math.sin((c - j) * Math.PI);
    const h = up ? u * (0.55 + 0.45 * v) : v * (0.55 + 0.45 * u), th = up ? H2(i, 7, 21) * 0.6 + noise(y * 9, i, 9, n, 22) * 0.4 : H2(j, 9, 23) * 0.6 + noise(x * 9, j, 9, n, 24) * 0.4;
    const k = 0.8 + 0.14 * h + 0.13 * (th - 0.5) + 0.1 * (noise(x * 14, y * 14, 14, 14, 25) - 0.5) + 0.05 * noise(x * 4, y * 4, 4, 4, 26); o[0] = o[1] = o[2] = k; o[3] = h;
  } },
  rug: { s: 256, m: [0.42, 0.42], b: 2.6, f(x, y, o) { // 一圈一圈的毛圈
    const n = 26, c = y * n, j = Math.floor(c), a = x * n + (j & 1) * 0.5, i = Math.floor(a), dx = a - i - 0.5, dy = c - j - 0.5, r = H2(mod(i, n), j, 31), h = Math.max(0, 1 - (dx * dx + dy * dy) * (3 + r)) ** 0.7;
    const k = 0.68 + 0.27 * h + 0.14 * (r - 0.5) + 0.1 * noise(x * 6, y * 6, 6, 6, 32); o[0] = o[1] = o[2] = k; o[3] = h * (0.8 + 0.4 * r);
  } },
  fur: { s: 256, m: [0.16, 0.16], b: 1, f(x, y, o) {
    const a = noise(x * 46 + 5 * noise(x * 6, y * 6, 6, 6, 41), y * 22 + 3 * noise(x * 7, y * 7, 7, 7, 45), 46, 22, 42), b = noise(x * 90, y * 56, 90, 56, 43), k = 0.86 + 0.12 * a + 0.1 * b - 0.05 * noise(x * 5, y * 5, 5, 5, 44); o[0] = o[1] = o[2] = k; o[3] = a * 0.6 + b * 0.5;
  } },
  stone: { s: 512, m: [0.9, 0.9], b: 0.25, f(x, y, o) {
    const cl = noise(x * 4, y * 4, 4, 4, 51) * 0.6 + noise(x * 11, y * 11, 11, 11, 52) * 0.4, v = 1 - Math.abs(2 * (noise(x * 3, y * 3, 3, 3, 53) * 0.7 + noise(x * 9, y * 9, 9, 9, 54) * 0.3) - 1), sp = noise(x * 150, y * 150, 150, 150, 55);
    const k = 0.95 + 0.06 * cl - 0.13 * Math.max(0, v - 0.86) / 0.14 - (sp > 0.87 ? 0.12 : 0); o[0] = k; o[1] = k * 0.996; o[2] = k * 0.985; o[3] = sp * 0.3;
  } },
  rough: { s: 256, m: [0.7, 0.7], b: 2.4, f(x, y, o) { // 石頭、水泥、泥土
    const a = noise(x * 6, y * 6, 6, 6, 61), b = noise(x * 17, y * 17, 17, 17, 62), c = noise(x * 60, y * 60, 60, 60, 63), h = a * 0.5 + b * 0.3 + c * 0.25, k = 0.7 + 0.36 * h; o[0] = o[1] = o[2] = k; o[3] = h * 1.6;
  } },
  bark: { s: 256, m: [0.7, 0.35], b: 3.4, f(x, y, o) {
    const w = y * 13 + 1.4 * noise(x * 4, y * 5, 4, 5, 71), r = Math.abs((w - Math.floor(w)) * 2 - 1), c = noise(x * 26, y * 40, 26, 40, 72), h = r ** 0.6 * 0.8 + c * 0.35, k = 0.58 + 0.42 * h; o[0] = k; o[1] = k * 0.98; o[2] = k * 0.95; o[3] = h;
  } },
  wicker: { s: 256, m: [0.24, 0.24], b: 3, f(x, y, o) {
    const n = 8, a = x * n, c = y * n, i = Math.floor(a), j = Math.floor(c), up = (i + j) & 1, u = a - i - 0.5, v = c - j - 0.5, st = (up ? v : u) * 3, h = Math.cos((up ? u : v) * Math.PI) * 0.7 + 0.3 * Math.abs(Math.cos(st * Math.PI)), e = up ? H2(i, j, 81) : H2(j, i, 82), k = 0.56 + 0.42 * h + 0.1 * (e - 0.5); o[0] = k; o[1] = k * 0.985; o[2] = k * 0.95; o[3] = h;
  } },
  water: { s: 256, m: [1.1, 1.1], b: 0.9, f(x, y, o) {
    const a = noise(x * 5 + noise(x * 3, y * 3, 3, 3, 91) * 1.2, y * 5, 5, 5, 92), b = noise(x * 11, y * 11, 11, 11, 93), r = 1 - Math.abs(2 * a - 1), k = 0.9 + 0.16 * r ** 6; o[0] = k * 0.98; o[1] = k; o[2] = k; o[3] = a + b * 0.35;
  } },
  brick: { s: 256, m: [0.64, 0.4], b: 3, f(x, y, o) {
    const c = y * 5, j = Math.floor(c), a = x * 4 + (j & 1) * 0.5, i = Math.floor(a), u = Math.min(a - i, 1 - a + i) * 0.16, v = Math.min(c - j, 1 - c + j) * 0.08, e = Math.min(1, Math.min(u, v) / 0.007), r = H2(mod(i, 4), j, 95), k = e < 0.6 ? 0.9 : 0.78 + 0.24 * r + 0.08 * noise(x * 40, y * 40, 40, 40, 96); o[0] = o[1] = o[2] = k; o[3] = e + 0.15 * noise(x * 40, y * 40, 40, 40, 97);
  } },
  // 葉片：x 橫向、y 由葉柄到葉尖
  leaf: { s: 256, m: [1, 1], b: 1.5, f(x, y, o) {
    const u = Math.abs(x - 0.5) * 2, mid = Math.max(0, 1 - u / 0.045), v = stroke(y * 9 - u * 1.9, 0.09) * (1 - u) * 0.8, m = noise(x * 8, y * 8, 8, 8, 101), k = 0.82 + 0.16 * m + 0.3 * mid + 0.13 * v - 0.08 * u; o[0] = k * (1 + 0.16 * mid); o[1] = k; o[2] = k * (0.94 - 0.05 * mid); o[3] = -mid * 1.2 - v * 0.7 + 0.4 * Math.sin((y * 9 - u * 1.9) * 6.283);
  } },
};
// 一簇葉子：四種排法拼成 2×2，透明處鏤空。kind：leaf 闊葉、bloom 花、needle 針葉
function* cluster(kind, S) {
  const Q = S / 512, C = S / 2, px = new Uint8Array(S * S * 4), nr = new Uint8Array(S * S * 4); let q = 3; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < S * S; i++) { px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = kind === 'bloom' ? 235 : 170; px[i * 4 + 3] = 0; nr[i * 4] = nr[i * 4 + 1] = 128; nr[i * 4 + 2] = nr[i * 4 + 3] = 255; }
  const blade = (cx, cy, x0, y0, a, l, w, k, tint, sharp) => { // 一片葉或花瓣
    l *= Q; w *= Q; const ca = Math.cos(a), sa = Math.sin(a), R = Math.ceil(l + 2);
    for (let y = Math.max(cy, Math.floor(y0 - R)); y < Math.min(cy + C, y0 + R); y++) for (let x = Math.max(cx, Math.floor(x0 - R)); x < Math.min(cx + C, x0 + R); x++) {
      const dx = x - x0, dy = y - y0, t = (dx * ca + dy * sa) / l, u = (-dx * sa + dy * ca) / w; if (t < 0 || t > 1) continue;
      const e = sharp ? Math.sin(Math.min(1, t * 1.25) * Math.PI) ** 0.75 * (1 - t * 0.25) : Math.sqrt(Math.max(0, 1 - (2 * t - 1.1) ** 2)) ; if (Math.abs(u) > e) continue;
      const i = (y * S + x) * 4, rib = Math.abs(u) < 0.09 ? 0.1 : 0, b = k * (0.88 + 0.14 * t + rib - 0.1 * Math.abs(u)); px[i] = Math.min(255, b * tint[0]); px[i + 1] = Math.min(255, b * tint[1]); px[i + 2] = Math.min(255, b * tint[2]); px[i + 3] = 255;
      const s = u > 0 ? 34 : -34; nr[i] = 128 - sa * s; nr[i + 1] = 128 + ca * s;
    }
  };
  for (let c = 0; c < 4; c++) {
    const cx = (c & 1) * C, cy = (c >> 1) * C, mx = cx + C / 2, my = cy + C / 2;
    if (kind === 'needle') for (let n = 0; n < 4; n++) { yield; // 冷杉：主枝兩側再長小枝，每枝都有短針葉
      const a = n * 1.571 + r() * 0.6, L = C * 0.46, twig = (x0, y0, b, l, m) => { for (let i = 0; i < m; i++) { const t = i / m, x = x0 + Math.cos(b) * l * t, y = y0 + Math.sin(b) * l * t, k = 0.4 + 0.3 * t + 0.5 * r(); for (const s of [-1, 1]) blade(cx, cy, x, y, b + s * (0.85 - 0.4 * t) + (r() - 0.5) * 0.3, 21 - 7 * t, 2, k, [226, 230, 214], true); } };
      for (let j = 0; j < 3; j++) for (const s of [-1, 1]) { const t = 0.2 + j * 0.25; twig(mx + Math.cos(a) * L * t, my + Math.sin(a) * L * t, a + s * 0.62, L * (0.5 - j * 0.1), 8 - j); } twig(mx, my, a, L, 15);
    }
    else if (kind === 'bloom') for (let n = 0; n < 15; n++) { if (n % 5 === 0) yield; const a = r() * 6.283, d = Math.sqrt(r()) * C * 0.36, x = mx + Math.cos(a) * d, y = my + Math.sin(a) * d, k = 0.86 + 0.16 * r(), o = r() * 6; for (let i = 0; i < 5; i++) blade(cx, cy, x, y, o + i * 1.257, 27, 12, k, [255, 250, 250], false); for (let i = 0; i < 5; i++) blade(cx, cy, x, y, o + i * 1.257, 8, 3, 0.9, [235, 190, 160], false); }
    else for (let n = 0; n < 30; n++) { if (n % 6 === 0) yield; const a = n * 2.4 + r() * 0.8, d = Math.sqrt((n + 0.5) / 30) * C * 0.3, k = 0.62 + 0.42 * n / 30 + 0.14 * r(); blade(cx, cy, mx + Math.cos(a) * d * 0.9, my + Math.sin(a) * d * 0.9, a + (r() - 0.5) * 1.1, 40 + r() * 16, 13 + r() * 5, k, [238, 240, 222], true); }
  }
  return [px, nr];
}
const tex = (data, s, rep) => { const t = new THREE.DataTexture(data, s, s, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (rep) t.repeat.set(1 / rep[0], 1 / rep[1]); t.needsUpdate = true; return t; };
function* weaveMap(id, s) {
  const { b, f } = TEX[id], k = b * s / TEX[id].s, c = new Uint8Array(s * s * 4), n = new Uint8Array(s * s * 4), h = new Float32Array(s * s), o = [1, 1, 1, 0];
  for (let y = 0, i = 0; y < s; y++) { if (y % 16 === 15) yield; for (let x = 0; x < s; x++, i++) { f(x / s, y / s, o); c[i * 4] = Math.min(255, o[0] * 235); c[i * 4 + 1] = Math.min(255, o[1] * 235); c[i * 4 + 2] = Math.min(255, o[2] * 235); c[i * 4 + 3] = 255; h[i] = o[3]; } }
  for (let y = 0, i = 0; y < s; y++) { if (y % 64 === 63) yield; for (let x = 0; x < s; x++, i++) {
    const dx = (h[y * s + (x + 1) % s] - h[y * s + (x + s - 1) % s]) * k * 0.5, dy = (h[(y + 1) % s * s + x] - h[(y + s - 1) % s * s + x]) * k * 0.5, l = 127 / Math.hypot(dx, dy, 1);
    n[i * 4] = 128 - dx * l; n[i * 4 + 1] = 128 - dy * l; n[i * 4 + 2] = 128 + l; n[i * 4 + 3] = 255;
  } }
  return [c, n];
}
const baked = {}, todo = []; let job = null;
const bake = (id, s) => (TEX[id] ? weaveMap(id, s) : cluster(id === 'tuft' ? 'leaf' : id, s)), run = (g) => { for (;;) { const r = g.next(); if (r.done) return r.value; } };
// 每次做 ms 毫秒；有貼圖完成就回傳 true
export function bakeMore(ms) {
  const end = performance.now() + ms; let done = false;
  while ((job || todo.length) && performance.now() < end) {
    if (!job) { const id = todo.shift(), s = TEX[id]?.s || 512; job = { id, s, g: bake(id, s) }; }
    const r = job.g.next(); if (!r.done) continue;
    baked[job.id].forEach((t, i) => { t.dispose(); t.image = { data: r.value[i], width: job.s, height: job.s }; t.needsUpdate = true; }); job = null; done = true;
  }
  return done;
}
export const baking = () => !!job || todo.length > 0;
function maps(id) {
  if (baked[id]) return baked[id];
  if (id === 'flat') return (baked.flat = [tex(new Uint8Array([255, 255, 255, 255]), 1), tex(new Uint8Array([128, 128, 255, 255]), 1)]);
  const s = (TEX[id]?.s || 512) / 4, [c, n] = run(bake(id, s)), m = TEX[id]?.m; todo.push(id); return (baked[id] = [tex(c, s, m), tex(n, s, m)]);
}

// 掛畫、照片、螢幕、鐘面、鍵盤：畫在同一張 4×4 的圖上
const ART = 1024, CELL = ART / 4;
function artMap() {
  if (baked.art) return baked.art;
  const c = document.createElement('canvas'); c.width = c.height = ART; const x = c.getContext('2d'); let q = 5; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  const cell = (n, bg, f) => { x.save(); x.translate((n % 4) * CELL, (n >> 2) * CELL); x.beginPath(); x.rect(0, 0, CELL, CELL); x.clip(); x.fillStyle = bg; x.fillRect(0, 0, CELL, CELL); f(); x.restore(); };
  const hill = (y, a, f, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, CELL); for (let i = 0; i <= CELL; i += 4) x.lineTo(i, y + Math.sin(i / CELL * f + a) * 16 + Math.sin(i / CELL * f * 2.7 + a * 2) * 7); x.lineTo(CELL, CELL); x.fill(); };
  const sky = (a, b) => { const g = x.createLinearGradient(0, 0, 0, CELL); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, CELL, CELL); };
  const dabs = (n, cols, y0, y1, w, h) => { for (let i = 0; i < n; i++) { x.globalAlpha = 0.5; x.fillStyle = cols[i % cols.length]; x.beginPath(); x.ellipse(r() * CELL, y0 + r() * (y1 - y0), w * (0.5 + r()), h * (0.5 + r()), r() * 0.6 - 0.3, 0, 7); x.fill(); } x.globalAlpha = 1; };
  const sprig = (cx, cy, h, n, col, kind) => { x.strokeStyle = col; x.lineWidth = 2.4; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + 10, cy - h / 2, cx, cy - h); x.stroke(); x.fillStyle = col; for (let i = 1; i <= n; i++) { const y = cy - h * i / (n + 0.4), s = i % 2 ? 1 : -1, l = (kind ? 30 : 38) * (1.15 - i / n * 0.6); x.save(); x.translate(cx + 7 * Math.sin(i / n * 3.1), y); x.rotate(s * (kind ? 1.1 : 0.85)); x.beginPath(); x.ellipse(0, -l / 2, kind ? l * 0.34 : l * 0.2, l / 2, 0, 0, 7); x.fill(); x.restore(); } };
  cell(0, '#dfe8e6', () => { sky('#c9dbe0', '#f6e9d6'); x.fillStyle = '#f7e2b4'; x.beginPath(); x.arc(178, 74, 24, 0, 7); x.fill(); hill(120, 0.4, 5, '#b7c8c4'); hill(146, 2, 6, '#9db5a4'); hill(172, 4, 5, '#86a083'); hill(206, 1, 7, '#c9bd85'); dabs(130, ['#a3a86b', '#d9c98f', '#8c9c6a', '#e7d9a6'], 205, 256, 10, 3); });
  cell(1, '#f6f1e7', () => sprig(128, 226, 178, 9, '#7f9a80'));
  cell(2, '#f6f1e7', () => { x.fillStyle = '#d9a493'; x.beginPath(); x.arc(150, 96, 48, 0, 7); x.fill(); sprig(108, 230, 160, 8, '#8d8468', 1); });
  cell(3, '#f6f1e7', () => { for (let i = 0; i < 5; i++) { x.save(); x.translate(128, 226); x.rotate((i - 2) * 0.3); sprig(0, 0, 150 + (i % 2) * 26, 6, ['#8aa3a8', '#a9b79a', '#7f9a80'][i % 3]); x.restore(); } });
  cell(4, '#cfe0e4', () => { sky('#a9c9d6', '#e8efe9'); x.fillStyle = '#6fa1ad'; x.fillRect(0, 128, CELL, 60); dabs(60, ['#8fbac3', '#5f94a2', '#cfe3e4'], 130, 186, 22, 2); x.fillStyle = '#ead9b8'; x.beginPath(); x.moveTo(0, 256); x.lineTo(0, 196); x.quadraticCurveTo(120, 168, 256, 204); x.lineTo(256, 256); x.fill(); });
  cell(5, '#e8dccb', () => { sky('#efdcc6', '#dcbfa6'); x.fillStyle = '#5c4a40'; for (const [a, h] of [[96, 88], [156, 104]]) { x.beginPath(); x.arc(a, 236 - h, 23, 0, 7); x.fill(); x.beginPath(); x.ellipse(a, 262, 37, h * 0.72, 0, 0, 7); x.fill(); } });
  cell(6, '#c4d0b8', () => { sky('#cfdcc0', '#9db38c'); x.fillStyle = '#e9ddcb'; x.beginPath(); x.ellipse(128, 206, 62, 58, 0, 0, 7); x.arc(128, 126, 40, 0, 7); x.fill(); x.beginPath(); x.moveTo(92, 112); x.lineTo(96, 70); x.lineTo(122, 92); x.moveTo(164, 112); x.lineTo(160, 70); x.lineTo(134, 92); x.fill(); x.fillStyle = '#54483f'; for (const a of [113, 143]) { x.beginPath(); x.arc(a, 124, 5, 0, 7); x.fill(); } });
  cell(7, '#dfe6ea', () => { sky('#8fa9bd', '#f0d9c4'); hill(140, 1, 4, '#7d8fa0'); hill(170, 3, 5, '#5f7280'); x.fillStyle = '#fbf6ec'; for (let i = 0; i < 24; i++) x.fillRect(20 + r() * 216, 176 + r() * 66, 4, 5); });
  cell(8, '#fbf8f1', () => { x.translate(128, 128); x.strokeStyle = '#4d4a45'; for (let i = 0; i < 60; i++) { x.save(); x.rotate(i * Math.PI / 30); x.lineWidth = i % 5 ? 1.6 : 5; x.beginPath(); x.moveTo(0, -112); x.lineTo(0, i % 5 ? -105 : -94); x.stroke(); x.restore(); } x.fillStyle = '#4d4a45'; x.font = '500 27px Georgia,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) x.fillText(i, Math.sin(i * Math.PI / 6) * 75, -Math.cos(i * Math.PI / 6) * 75 + 1); });
  cell(9, '#33363a', () => { const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, '#4a5257'); g.addColorStop(0.45, '#24282b'); g.addColorStop(1, '#1b1e20'); x.fillStyle = g; x.fillRect(0, 0, CELL, CELL); });
  cell(10, '#d7e2e2', () => { sky('#b9cfd6', '#ecdccb'); hill(168, 1, 5, '#9db4ae'); hill(200, 3, 6, '#7f9c90'); x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.roundRect(28, 34, 128, 92, 7); x.fill(); x.fillStyle = '#9fb3a6'; x.fillRect(28, 34, 128, 14); x.fillStyle = '#c9cfca'; for (let i = 0; i < 5; i++) x.fillRect(40, 60 + i * 12, 60 + r() * 44, 5); x.fillStyle = 'rgba(60,66,64,.75)'; x.fillRect(0, 238, CELL, 18); });
  cell(11, '#d4d2cd', () => { x.fillStyle = '#f4f2ed'; for (let j = 0; j < 5; j++) for (let i = 0; i < (j === 4 ? 7 : 13); i++) { const w = j === 4 ? (i === 3 ? 108 : 20) : 15.4, a = j === 4 ? [8, 32, 56, 80, 192, 216, 240][i] : 10 + i * 18.3 + (j % 2) * 3; x.beginPath(); x.roundRect(a, 12 + j * 48, i === 6 && j === 4 ? 12 : w, 40, 4); x.fill(); } });
  cell(12, '#fffdf6', () => { x.strokeStyle = '#d8cfc0'; x.lineWidth = 1.5; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(24, 34 + j * 56 + i * 8); x.lineTo(232, 34 + j * 56 + i * 8); x.stroke(); } x.fillStyle = '#4d4a45'; for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) { const a = 38 + i * 18, b = 36 + j * 56 + Math.floor(r() * 7) * 4; x.beginPath(); x.ellipse(a, b, 4.4, 3.2, -0.4, 0, 7); x.fill(); x.fillRect(a + 3.4, b - 19, 1.4, 19); } });
  cell(13, '#f3e3c8', () => { x.fillStyle = '#e7cfa8'; x.fillRect(0, 0, CELL, CELL); x.fillStyle = '#fffaf0'; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if ((i + j) % 2) x.fillRect(i * 28.5, j * 28.5, 28.5, 28.5); });
  cell(14, '#ffffff', () => { x.fillStyle = '#8b8780'; x.font = '600 46px Georgia,serif'; x.textAlign = 'center'; x.fillText('HOME', 128, 142); });
  cell(15, '#ffffff', () => { x.fillStyle = '#7d7466'; for (let i = 0; i < 9; i++) x.fillRect(28, 36 + i * 22, 120 + r() * 80, 6); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.flipY = false; return (baked.art = t);
}
// 第 n 格的貼圖座標（y 由下往上）
export const artUV = (n, u, v) => [((n % 4) + 0.012 + u * 0.976) / 4, ((n >> 2) + 0.012 + (1 - v) * 0.976) / 4];

/* ---------- 材質 ---------- */
// r 粗糙、m 金屬、env 反光強度、rim 布與毛的柔邊、t 紋理、two 雙面、a 透明度、n 凹凸強度
const KIND = {
  solid: { r: 0.58, env: 0.75 }, gloss: { r: 0.14, env: 1 }, enamel: { r: 0.32, env: 0.8 }, lacq: { r: 0.16, t: 'wood', env: 1, n: 0.12 }, fire: { r: 1, env: 0, a: 0.9 }, metal: { r: 0.27, m: 1, env: 1.25 }, wood: { r: 0.52, t: 'wood', env: 0.75, n: 0.55 }, stone: { r: 0.24, t: 'stone', env: 0.9 },
  cloth: { r: 1, t: 'cloth', env: 0.25, rim: 0.55, n: 0.8 }, sheet: { r: 1, t: 'cloth', env: 0.2, rim: 0.4, two: 1, n: 0.6 }, rug: { r: 1, t: 'rug', env: 0.1, rim: 0.3 }, fur: { r: 1, t: 'fur', env: 0.15, rim: 0.8 }, rough: { r: 1, t: 'rough', env: 0.3 }, brick: { r: 0.95, t: 'brick', env: 0.3 },
  velvet: { r: 0.9, t: 'fur', env: 0.25, rim: 1.5, n: 0.35 }, hide: { r: 0.44, t: 'rough', env: 0.75, n: 0.3 },
  bark: { r: 1, t: 'bark', env: 0.25 }, wicker: { r: 0.8, t: 'wicker', env: 0.5 }, leaf: { r: 0.5, t: 'leaf', env: 0.6, rim: 0.25, two: 1 }, petal: { r: 0.85, env: 0.3, rim: 0.5, two: 1 },
  tuft: { r: 0.85, t: 'tuft', env: 0.25, cut: 1 }, bloom: { r: 0.95, t: 'bloom', env: 0.2, cut: 1 }, needle: { r: 0.85, t: 'needle', env: 0.2, cut: 1 },
  water: { r: 0.05, t: 'water', env: 1.5 }, mirror: { r: 0.05, m: 0.12, env: 1.3 }, art: { r: 0.6, env: 0.4 }, screen: { r: 0.1, env: 1 },
  glass: { r: 0.04, env: 1.5, a: 0.24, two: 1 }, gauze: { r: 1, t: 'cloth', env: 0.1, a: 0.42, two: 1 }, glow: { r: 0.9, t: 'cloth', env: 0.15, n: 0.3 },
};
export const U = { spec: { value: 1 } }; // 取樣天光時關掉亮點
const patch = (cut, fire) => function (s) {
  s.uniforms.uSpec = U.spec; s.uniforms.uRim = { value: this.userData.rim || 0 };
  // 布、葉片有兩面：陰影的位移一律朝向光源，背面才不會變黑
  s.vertexShader = s.vertexShader.replace('#include <shadowmap_vertex>', THREE.ShaderChunk.shadowmap_vertex.replace('shadowWorldNormal * directionalLightShadows', 'faceforward( shadowWorldNormal, vec3( directionalShadowMatrix[ i ][ 0 ][ 2 ], directionalShadowMatrix[ i ][ 1 ][ 2 ], directionalShadowMatrix[ i ][ 2 ][ 2 ] ), shadowWorldNormal ) * directionalLightShadows'));
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSpec, uRim;')
    .replace('#include <color_fragment>', '#include <color_fragment>\ntotalEmissiveRadiance *= diffuseColor.rgb;')
    .replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', ''))
    .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular *= uSpec;\nreflectedLight.indirectDiffuse *= 1. + uRim * pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 3. );');
  if (fire) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= pow( abs( dot( normalize( vNormal ), normalize( vViewPosition ) ) ), 1.1 );').replace('#include <aomap_fragment>', 'reflectedLight.directDiffuse = reflectedLight.indirectDiffuse = vec3( 0. );'); // 火焰邊緣淡出，只看自己的亮度
  if (cut) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0;\nvec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;').replace('#include <normal_fragment_maps>', '');
};
const PATCH = { std: patch(), cut: patch(true), fire: patch(false, true) }, made = [];
export function material(kind) {
  const k = KIND[kind], [map, nm] = kind === 'art' ? [artMap(), maps('flat')[1]] : maps(k.t || 'flat');
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map, normalMap: nm, roughness: k.r, metalness: k.m || 0, envMap: env, envMapIntensity: k.env });
  m.normalScale.setScalar(k.n ?? 1); m.userData = { rim: k.rim || 0, env: k.env };
  if (k.two || k.cut) m.side = THREE.DoubleSide; if (k.cut) m.alphaTest = kind === 'needle' ? 0.5 : 0.4;
  if (k.a) { m.transparent = m.forceSinglePass = true; m.opacity = k.a; m.depthWrite = false; }
  if (kind === 'glow') m.emissive.set('#ffd9a0'); if (kind === 'fire') { m.emissive.set('#ffffff'); m.emissiveIntensity = 1.9; } if (kind === 'screen') { m.emissive.set('#ffffff'); m.emissiveIntensity = 0.5; m.map = artMap(); }
  const p = k.cut ? 'cut' : kind === 'fire' ? 'fire' : 'std'; m.onBeforeCompile = PATCH[p]; m.customProgramCacheKey = () => p; if (!k.two && !k.cut) m.shadowSide = THREE.FrontSide; made.push(m); return m;
}
const lazy = (make) => new Proxy({}, { get: (o, k) => (typeof k !== 'string' || !KIND[k] ? undefined : o[k] || (o[k] = make(k))), ownKeys: (o) => Reflect.ownKeys(o) });
export const MATS = lazy(material); // 用到才建立
export const lazyMats = lazy;
export const CASTS = (l) => l !== 'glass' && l !== 'gauze' && l !== 'fire', RECEIVES = (l) => l !== 'glass' && l !== 'glow' && l !== 'fire';

/* ---------- 反光環境：一間有大窗的亮房間 ---------- */
let env = null;
export function makeEnv(renderer) {
  const s = new THREE.Scene(), box = new THREE.BoxGeometry(1, 1, 1), put = (c, k, x, y, z, w, h, d, side) => { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: side || THREE.FrontSide })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  put('#e9e2d6', 0.62, 0, 4, 0, 24, 14, 24, THREE.BackSide); put('#ffffff', 1.25, 0, 10.9, 0, 23.8, 0.1, 23.8); put('#a98f76', 0.45, 0, -2.9, 0, 23.8, 0.1, 23.8);
  for (const [x, z, w, d] of [[8, 11.8, 5, 0.1], [0.5, 11.8, 5, 0.1], [11.8, 4, 0.1, 6]]) put('#fffaf0', 7, x, 5, z, w, 6.5, d); put('#eef4ff', 4, -11.8, 5, -3, 0.1, 6, 7);
  for (const [x, z] of [[-6, -10], [5, -9], [-9, 6]]) put('#6d5f52', 0.4, x, -0.5, z, 3, 5, 2);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, 0.03, 0.1, 100); g.dispose(); env = t.texture; for (const m of made) { m.envMap = env; m.needsUpdate = true; } return env;
}
export function envLevel(k) { for (const m of made) m.envMapIntensity = m.userData.env * k; }
// 地板：帶一點反光
export function sheen(map, color, roughness, e) { const m = new THREE.MeshStandardMaterial({ map, color, roughness, envMap: env }); m.userData = { rim: 0, env: e }; m.onBeforeCompile = PATCH.std; m.customProgramCacheKey = () => 'std'; m.shadowSide = THREE.FrontSide; made.push(m); return m; }

/* ---------- 色調：亮部柔和收斂，不會一片死白 ---------- */
const TONE = (name) => `vec3 ${name}( vec3 c ) {
  float p = max( c.r, max( c.g, c.b ) ); const float s = 0.66; if ( p < s ) return c;
  float n = 1. - ( 1. - s ) * ( 1. - s ) / ( p + 1. - 2. * s ); return mix( c * n / p, vec3( n ), 1. - 1. / ( 0.12 * ( p - n ) + 1. ) ); }`;
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', TONE('CustomToneMapping'));

/* ---------- 靜止時的柔和光影：把許多角度的日光與天光平均起來 ---------- */
const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4( position.xy, 0., 1. ); }';
export class Still {
  constructor(renderer) {
    this.r = renderer; const ok = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'); this.ok = ok;
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }; this.a = new THREE.WebGLRenderTarget(1, 1, o); this.b = new THREE.WebGLRenderTarget(1, 1, { ...o, depthBuffer: false });
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const q = new THREE.PlaneGeometry(2, 2);
    this.add = new THREE.Mesh(q, new THREE.ShaderMaterial({ uniforms: { t: { value: this.a.texture } }, vertexShader: VS, fragmentShader: 'uniform sampler2D t; varying vec2 v; void main(){ gl_FragColor = texture2D( t, v ); }', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, toneMapped: false }));
    this.end = new THREE.Mesh(q, new THREE.ShaderMaterial({ uniforms: { t: { value: this.b.texture }, o: { value: null }, n: { value: 1 }, k: { value: 1 }, g: { value: 1 }, bg: { value: new THREE.Color() }, a: { value: 1 } }, vertexShader: VS, depthTest: false, depthWrite: false, transparent: false,
      fragmentShader: `uniform sampler2D t, o; uniform float n, k, g, a; uniform vec3 bg; varying vec2 v;
      ${TONE('tone')}
      void main(){ vec4 c = texture2D( t, v ) / n; float w = clamp( c.a, 0., 1. ); gl_FragColor = sRGBTransferOETF( vec4( mix( bg, tone( g * c.rgb / max( c.a, 1e-4 ) ), w ), 1. ) );
      gl_FragColor.rgb += ( fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - .5 ) / 255.;
      if ( k < 1. ) gl_FragColor.rgb = mix( texture2D( o, v ).rgb, gl_FragColor.rgb, k ); gl_FragColor.a = mix( w, 1., a );
      if ( a < 1. ) gl_FragColor = vec4( sRGBTransferOETF( vec4( tone( g * c.rgb / max( c.a, 1e-4 ) ), 1. ) ).rgb * w, w ); }` /* 透明底 */ }));
    this.qs = new THREE.Scene(); this.n = 0;
  }
  size(w, h) { if (this.a.width !== w || this.a.height !== h) { this.a.setSize(w, h); this.b.setSize(w, h); } }
  quad(m, target) { this.qs.children.length = 0; this.qs.add(m); const c = this.r.autoClear; this.r.autoClear = false; this.r.setRenderTarget(target); this.r.render(this.qs, this.cam); this.r.autoClear = c; }
  clear() { this.n = 0; }
  // 累加一張：每三張為一組，一張日光、兩張天光
  sample(scene, camera, L, w, h) {
    const r = this.r, i = this.n++, { sun, hemi, base, casters } = L, f = (a) => a - Math.floor(a), jx = f(0.5 + i * 0.7548777) - 0.5, jy = f(0.5 + i * 0.569840291) - 0.5;
    const keep = { p: sun.position.clone(), c: sun.color.clone(), i: sun.intensity, h: hemi.intensity, bg: scene.background, m: camera.projectionMatrix.clone(), o: base?.material.opacity, cc: new THREE.Color(), ca: r.getClearAlpha(), nb: sun.shadow.normalBias }; r.getClearColor(keep.cc);
    const dir = keep.p.clone().sub(sun.target.position), D = dir.length(), ao = L.ao ?? 0.8, g = Math.floor(i / 3), s = i % 3; dir.normalize();
    if (s === 0) { // 太陽有大小，影子邊緣才會柔
      const u = Math.sqrt(f(0.5 + g * 0.7548777)) * (L.disc ?? 0.055), a = f(0.5 + g * 0.569840291) * 6.2832, x = new THREE.Vector3(dir.z, 0, -dir.x).normalize(), y = new THREE.Vector3().crossVectors(dir, x);
      dir.addScaledVector(x, Math.cos(a) * u).addScaledVector(y, Math.sin(a) * u).normalize(); sun.intensity = keep.i * 3; if (base) base.material.opacity = keep.o * 2.1;
    } else {
      const e = g * 2 + s - 1, y = 1 - f(0.5 + e * 0.7548777) * 0.95, a = f(0.5 + e * 0.569840291) * 6.2832, q = Math.sqrt(1 - y * y); dir.set(Math.cos(a) * q, y, Math.sin(a) * q);
      sun.color.copy(hemi.color); sun.intensity = keep.h * ao * 2 * 1.5; U.spec.value = 0; if (base) base.material.opacity = keep.o * 1.5; if (casters) for (const m of casters) m.castShadow = false;
    }
    hemi.intensity = keep.h; const sky = hemi.color.clone(); hemi.color.multiplyScalar(1 - ao); // 被遮住的地方仍留一些亮度
    sun.position.copy(sun.target.position).addScaledVector(dir, D); sun.shadow.normalBias = 0.018; scene.background = null; r.setClearColor(0, 0);
    camera.projectionMatrix.elements[8] += jx * 2 / w; camera.projectionMatrix.elements[9] += jy * 2 / h; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    r.shadowMap.needsUpdate = true; r.setRenderTarget(this.a); r.clear(); r.render(scene, camera);
    r.setRenderTarget(this.b); if (!i) r.clear(); this.quad(this.add, this.b); r.setRenderTarget(null);
    sun.position.copy(keep.p); sun.color.copy(keep.c); sun.intensity = keep.i; hemi.intensity = keep.h; hemi.color.copy(sky); scene.background = keep.bg; r.setClearColor(keep.cc, keep.ca); camera.projectionMatrix.copy(keep.m); camera.projectionMatrixInverse.copy(keep.m).invert(); U.spec.value = 1; sun.shadow.normalBias = keep.nb;
    if (base) base.material.opacity = keep.o; if (casters && s) for (const m of casters) m.castShadow = true; r.shadowMap.needsUpdate = true;
  }
  show(bg, k = 1, old = null, gain = 1, target = null, solid = 1) { const u = this.end.material.uniforms; u.n.value = this.n; u.k.value = k; u.o.value = old; u.bg.value.set(bg); u.g.value = gain; u.a.value = solid; this.quad(this.end, target); this.r.setRenderTarget(null); }
}
