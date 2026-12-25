// 牆面、地板、屋頂的花樣與顏色。材質字串格式：「花樣|#顏色」
import * as THREE from 'three';
import { sheen } from './look.js';

export const PALETTE = ['#f7f3ec', '#e6d8c3', '#cdb59a', '#b98f68', '#7d5e48', '#a9bba0', '#6f8a72', '#a9c0cb',
  '#5f7688', '#e3bdb8', '#c98f8a', '#ebd59b', '#cfa85a', '#bdb2cb', '#b9b7b2', '#55534f'];

const S = 256;
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const g = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
const line = (x, a, b, c, d, w = 2, col = g(120, 0.45)) => {
  x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke();
};
const noise = (x, n, lo, hi, r = 1.5) => {
  for (let i = 0; i < n; i++) { x.fillStyle = g(lo + rnd() * (hi - lo) | 0, 0.35); x.fillRect(rnd() * S, rnd() * S, r, r); }
};
const planks = (x, n, vertical) => {
  const w = S / n;
  for (let i = 0; i < n; i++) {
    x.fillStyle = g(228 + rnd() * 27 | 0);
    vertical ? x.fillRect(i * w, 0, w, S) : x.fillRect(0, i * w, S, w);
    for (let k = 0; k < 3; k++) {
      const p = i * w + rnd() * w;
      vertical ? line(x, p, 0, p, S, 1, g(170, 0.25)) : line(x, 0, p, S, p, 1, g(170, 0.25));
    }
    vertical ? line(x, i * w, 0, i * w, S) : line(x, 0, i * w, S, i * w);
  }
};

// 木紋細線：疊在木板上，不影響原本深淺的排列
const grain = (x, n, a = 1) => {
  const w = S / n; for (let i = 0; i < n; i++) {
    x.save(); x.beginPath(); x.rect(0, i * w, S, w); x.clip();
    for (let k = 0; k < 15; k++) { const y = (i + rnd()) * w, d = (rnd() - 0.5) * 5, m = S * (0.3 + rnd() * 0.4); x.strokeStyle = g(96 + rnd() * 40 | 0, (0.06 + rnd() * 0.15) * a); x.lineWidth = 0.4 + rnd() * 0.9; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(m * 0.5, y, m * 0.6, y + d, m, y + d); x.bezierCurveTo(m + (S - m) * 0.4, y + d, m + (S - m) * 0.5, y, S, y); x.stroke(); }
    x.restore();
  }
};

// size：一張貼圖代表幾公尺
export const WALLS = {
  paint: { n: '素色', size: 2, d() {} },
  stripe: { n: '直條', size: 1, d(x) { x.fillStyle = g(226); for (let i = 0; i < 4; i++) x.fillRect(i * 64, 0, 32, S); } },
  dots: { n: '點點', size: 1, d(x) { x.fillStyle = g(214); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(i * 64 + (j % 2 ? 48 : 16), j * 64 + 32, 8, 0, 7); x.fill(); } } },
  flower: { n: '小花', size: 1, d(x) {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
      const cx = i * S / 3 + (j % 2 ? 64 : 21), cy = j * 64 + 32;
      x.fillStyle = g(205); for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(cx + Math.cos(k * 1.257) * 8, cy + Math.sin(k * 1.257) * 8, 6, 0, 7); x.fill(); }
      x.fillStyle = g(245); x.beginPath(); x.arc(cx, cy, 5, 0, 7); x.fill();
    } } },
  check: { n: '格紋', size: 1, d(x) { x.fillStyle = g(150, 0.22); for (let i = 0; i < 4; i++) { x.fillRect(i * 64, 0, 28, S); x.fillRect(0, i * 64, S, 28); } } },
  panel: { n: '線板', size: 1, d(x) { for (const [a, b, c, d] of [[24, 20, 208, 130], [24, 170, 208, 66]]) { x.strokeStyle = g(185); x.lineWidth = 5; x.strokeRect(a, b, c, d); x.strokeStyle = g(225); x.lineWidth = 3; x.strokeRect(a + 9, b + 9, c - 18, d - 18); } } },
  slat: { n: '木格柵', size: 1, d(x) { for (let i = 0; i < 8; i++) { x.fillStyle = g(150); x.fillRect(i * 32 + 24, 0, 8, S); x.fillStyle = g(235); x.fillRect(i * 32, 0, 6, S); } } },
  siding: { n: '橫木板', size: 1, d(x) { for (let i = 0; i < 6; i++) { const h = S / 6; x.fillStyle = g(240 + (i % 2) * 10); x.fillRect(0, i * h, S, h); x.fillStyle = g(198); x.fillRect(0, (i + 1) * h - 5, S, 5); } } },
  brick: { n: '磚牆', size: 1, d(x) {
    x.fillStyle = g(250); x.fillRect(0, 0, S, S);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = 196 + ((i + 4) * 7 + j * 13) % 34; x.fillStyle = g(v); x.fillRect(i * 64 + (j % 2 ? 34 : 2), j * 32 + 2, 60, 28); if (i === 3 && j % 2) { x.fillStyle = g(196 + (21 + j * 13) % 34); } } } },
  tile: { n: '方磚', size: 1, d(x) { for (let i = 0; i < 5; i++) { line(x, i * 64, 0, i * 64, S, 4, g(195)); line(x, 0, i * 64, S, i * 64, 4, g(195)); } } },
  subway: { n: '地鐵磚', size: 1, d(x) { for (let j = 0; j < 8; j++) { line(x, 0, j * 32, S, j * 32, 3, g(200)); for (let i = 0; i < 3; i++) line(x, i * 128 + (j % 2 ? 64 : 0), j * 32, i * 128 + (j % 2 ? 64 : 0), j * 32 + 32, 3, g(200)); } } },
  stone: { n: '石牆', size: 1.5, d(x) {
    x.fillStyle = g(180); x.fillRect(0, 0, S, S);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { x.fillStyle = g(215 + rnd() * 38 | 0); x.beginPath(); x.roundRect(i * 64 + 3 + (j % 2) * 5, j * 51.2 + 3, 54, 45, 14); x.fill(); } } },
  concrete: { n: '清水模', size: 2, d(x) { noise(x, 1500, 170, 240, 3); line(x, 0, 1, S, 1, 3, g(190)); line(x, 1, 0, 1, S, 3, g(190)); x.fillStyle = g(185); for (const a of [64, 192]) for (const b of [64, 192]) { x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); } } },
};

export const FLOORS = {
  plank: { n: '木地板', size: 1.2, c: '#cda780', d(x) { planks(x, 6); for (let i = 0; i < 6; i++) line(x, (i * 97) % S, i * S / 6, (i * 97) % S, (i + 1) * S / 6); grain(x, 6); } },
  herring: { n: '人字拼', size: 1, c: '#c39a72', d(x) {
    for (let r = -1; r < 9; r++) for (let c = 0; c < 4; c++) {
      const X = c * 64, Y = r * 32, up = c % 2 ? 1 : -1;
      x.fillStyle = g(218 + ((r + 9) % 8 * 11 + c * 9) % 36); x.beginPath();
      const a = up > 0 ? 0 : 64, b = up > 0 ? 64 : 0;
      x.moveTo(X, Y + a); x.lineTo(X + 64, Y + b); x.lineTo(X + 64, Y + b + 32); x.lineTo(X, Y + a + 32); x.closePath(); x.fill();
      x.save(); x.clip(); for (let k = 0; k < 6; k++) { const q = Y + ((k * 7 + c * 3 + r + 9) % 11) / 11 * 32; line(x, X, q + a, X + 64, q + b, 0.5 + (k % 3) * 0.3, g(110, 0.13)); } x.restore(); x.beginPath(); x.moveTo(X, Y + a); x.lineTo(X + 64, Y + b); x.lineTo(X + 64, Y + b + 32); x.lineTo(X, Y + a + 32); x.closePath();
      x.strokeStyle = g(130, 0.4); x.lineWidth = 1.5; x.stroke();
    } } },
  tile: { n: '磁磚', size: 1, c: '#ece7de', d(x) { for (let i = 0; i < 3; i++) { line(x, i * 128, 0, i * 128, S, 4, g(195)); line(x, 0, i * 128, S, i * 128, 4, g(195)); } } },
  checker: { n: '棋盤格', size: 1, c: '#dbe2d8', d(x) { x.fillStyle = g(185); x.fillRect(0, 0, 128, 128); x.fillRect(128, 128, 128, 128); } },
  terrazzo: { n: '磨石子', size: 1.5, c: '#ece6dc', d(x) { for (let i = 0; i < 190; i++) { x.fillStyle = ['#c9a79b', '#9fae9a', '#b8b2a6', '#d8c08d'][i % 4]; x.beginPath(); x.ellipse(rnd() * S, rnd() * S, 2 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, 7); x.fill(); } } },
  carpet: { n: '地毯', size: 1, c: '#cdc6d2', d(x) { noise(x, 5000, 190, 255, 2); } },
  tatami: { n: '榻榻米', size: 2, c: '#cfd0a2', d(x) { x.fillStyle = '#ebe1ea'; x.fillRect(0, 0, S, S); for (let i = 0; i < 64; i++) line(x, 0, i * 4, S, i * 4, 1, g(170, 0.4)); x.fillStyle = '#7d8a68'; for (const a of [0, 124]) x.fillRect(0, a, S, 7); x.fillRect(0, 0, 4, S); } },
  concrete: { n: '水泥', size: 2, c: '#c9c6c0', d(x) { noise(x, 2500, 170, 245, 3); } },
  deck: { n: '戶外木板', size: 1, c: '#b99878', out: 1, d(x) { planks(x, 8); grain(x, 8, 1.3); for (let i = 0; i < 8; i++) line(x, 0, i * 32, S, i * 32, 4, g(90, 0.6)); } },
  paving: { n: '石板路', size: 1, c: '#cfcac0', out: 1, d(x) { x.fillStyle = g(195); x.fillRect(0, 0, S, S); for (const [a, b, c, d] of [[4, 4, 120, 88], [132, 4, 120, 120], [4, 100, 120, 152], [132, 132, 120, 120]]) { x.fillStyle = g(228 + rnd() * 26 | 0); x.beginPath(); x.roundRect(a, b, c, d, 12); x.fill(); } } },
  redbrick: { n: '紅磚道', size: 1, c: '#c99a86', out: 1, d(x) { WALLS.brick.d(x); } },
  gravel: { n: '碎石', size: 1, c: '#d3cec4', out: 1, d(x) { for (let i = 0; i < 700; i++) { x.fillStyle = g(185 + rnd() * 70 | 0); x.beginPath(); x.arc(rnd() * S, rnd() * S, 3 + rnd() * 4, 0, 7); x.fill(); } } },
  soil: { n: '泥土', size: 1, c: '#a5866c', out: 1, d(x) { noise(x, 1600, 150, 250, 5); } },
  water: { n: '水池', size: 2, c: '#9cc4cc', out: 1, d(x) { for (let i = 0; i < 16; i++) { x.strokeStyle = g(255, 0.8); x.lineWidth = 3; x.beginPath(); const a = rnd() * 200, b = rnd() * S; x.moveTo(a, b); x.quadraticCurveTo(a + 22, b - 8, a + 44, b); x.stroke(); } x.fillStyle = g(120, 0.12); x.fillRect(0, 0, S, S); } },
};

export const ROOFS = {
  shingle: { n: '魚鱗瓦', size: 1.9, d(x) { for (let j = 7; j >= 0; j--) for (let i = -1; i < 5; i++) { x.fillStyle = g(205 + ((i + 2) * 17 + j * 11) % 45); x.strokeStyle = g(150, 0.7); x.lineWidth = 2; x.beginPath(); x.arc(i * 64 + (j % 2 ? 64 : 32), j * 32 + 8, 32, 0, Math.PI); x.fill(); x.stroke(); } } },
  clay: { n: '日式瓦', size: 1, d(x) { for (let i = 0; i < 6; i++) { const w = S / 6, G = x.createLinearGradient(i * w, 0, (i + 1) * w, 0); G.addColorStop(0, g(170)); G.addColorStop(0.5, g(255)); G.addColorStop(1, g(170)); x.fillStyle = G; x.fillRect(i * w, 0, w, S); } for (let j = 0; j < 4; j++) line(x, 0, j * 64, S, j * 64, 4, g(120, 0.5)); } },
  metal: { n: '鐵皮', size: 1, d(x) { for (let i = 0; i < 4; i++) { x.fillStyle = g(180); x.fillRect(i * 64, 0, 5, S); x.fillStyle = g(255); x.fillRect(i * 64 + 5, 0, 4, S); } } },
  thatch: { n: '茅草', size: 1, d(x) { for (let i = 0; i < 1100; i++) { const a = rnd() * S, b = rnd() * S; line(x, a, b, a + rnd() * 6 - 3, b + 26, 2, g(170 + rnd() * 80 | 0, 0.6)); } } },
  slab: { n: '平滑', size: 2, d() {} },
};

/* ---------- 庭院地面：花樣四邊相接，鋪起來看不出接縫 ---------- */
const wrap = (x, a, b, r, fn) => { for (const i of [-S, 0, S]) for (const j of [-S, 0, S]) if (a + i > -r && a + i < S + r && b + j > -r && b + j < S + r) fn(a + i, b + j); };
const blots = (x, n, lo, hi, al) => { // 大片柔和的深淺
  const q = 64, c = document.createElement('canvas'); c.width = c.height = q; const y = c.getContext('2d'); y.scale(q / S, q / S);
  for (let i = 0; i < n; i++) { const v = lo + rnd() * (hi - lo) | 0, r = 34 + rnd() * 40; wrap(y, rnd() * S, rnd() * S, r, (a, b) => { const G = y.createRadialGradient(a, b, 0, a, b, r); G.addColorStop(0, g(v, al)); G.addColorStop(1, g(v, 0)); y.fillStyle = G; y.fillRect(a - r, b - r, r * 2, r * 2); }); }
  x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, S, S);
};
const blades = (x, n, len, tones, al = 0.55) => { // 細草：同色一次畫完
  for (let t = 0; t < tones.length; t++) {
    x.strokeStyle = typeof tones[t] === 'number' ? g(tones[t], al) : tones[t]; x.lineWidth = 0.55 + (t % 3) * 0.2; x.beginPath();
    for (let i = 0; i < n / tones.length; i++) { const a = rnd() * S, b = rnd() * S, d = -1.57 + (rnd() - 0.5) * 2.3, l = len * (0.6 + rnd() * 0.8), u = Math.cos(d) * l, v = Math.sin(d) * l; wrap(x, a, b, len * 1.5, (p, q) => { x.moveTo(p, q); x.lineTo(p + u, q + v); }); }
    x.stroke();
  }
};
const dots = (x, n, r, tones, al) => { for (const t of tones) { x.fillStyle = typeof t === 'number' ? g(t, al) : t; for (let i = 0; i < n / tones.length; i++) { const k = r * (0.5 + rnd()); x.fillRect(rnd() * (S - k), rnd() * (S - k), k, k); } } };
const LAWN = [196, 246, 210, 255, 184, 238, 222, 255];
export const GROUNDS = {
  grass: { n: '草地', c: '#b9c9a4', side: '#a58f78', size: 5.6, k: 0.88, d(x) { x.fillStyle = g(226); x.fillRect(0, 0, S, S); blots(x, 16, 196, 255, 0.5); blades(x, 11000, 3.4, LAWN); }, bits: [['blade', 620, ['#94a97c', '#a9bb8f', '#879d70', '#b4c39a'], 0.9, 1.5]] },
  meadow: { n: '春天', c: '#c9d3a0', side: '#a58f78', size: 5.6, k: 0.86, d(x) { x.fillStyle = g(228); x.fillRect(0, 0, S, S); blots(x, 16, 200, 255, 0.5); blades(x, 11000, 3.6, LAWN); }, bits: [['blade', 620, ['#a5b57d', '#b7c48c', '#98ab73', '#c2cb98'], 0.9, 1.5], ['flower', 420, ['#fffdf6', '#fffdf6', '#f6dc8e', '#efbcb8', '#cfc0e0'], 1.1, 1.9]] },
  autumn: { n: '秋天', c: '#d6bd8c', side: '#97795f', size: 5.6, k: 0.92, d(x) { x.fillStyle = g(228); x.fillRect(0, 0, S, S); blots(x, 16, 196, 255, 0.5); blades(x, 9000, 3.2, LAWN, 0.45); }, bits: [['blade', 380, ['#b89c6b', '#c9b07e', '#a98c5c'], 0.9, 1.5], ['leaf', 560, ['#c07f52', '#a9604a', '#dba95c', '#946c48', '#c98f50', '#b79c55'], 1.1, 1.9]] },
  snow: { n: '雪地', c: '#f1f3f3', side: '#b9bfc2', size: 6, k: 1.05, d(x) { x.fillStyle = g(246); x.fillRect(0, 0, S, S); blots(x, 20, 226, 255, 0.55); dots(x, 1500, 0.8, [255, 232, 255], 0.7); }, bits: [['mound', 90, ['#f4f6f6', '#eef1f2'], 0.5, 1.5]] },
  sand: { n: '沙灘', c: '#eadcb9', side: '#cdb68c', size: 5, k: 1, d(x) { x.fillStyle = g(236); x.fillRect(0, 0, S, S); blots(x, 14, 208, 255, 0.45); x.lineWidth = 2.4; for (let j = 0; j < 26; j++) { x.strokeStyle = g(j % 2 ? 255 : 205, 0.22); x.beginPath(); for (let i = -4; i <= S + 4; i += 4) x[i < 0 ? 'moveTo' : 'lineTo'](i, (j + 0.5) * S / 26 + Math.sin(i / S * 12.566 + j * 0.9) * 2.6 + Math.sin(i / S * 31.416 + j * 2.1) * 1.1); x.stroke(); } dots(x, 9000, 0.9, [190, 255, 210, 255], 0.45); }, bits: [['stone', 240, ['#ddd0b6', '#cbbfa8', '#f1e8d6', '#e2cab8', '#c5c0b4'], 0.5, 1.5]] },
};

const SETS = { w: WALLS, f: FLOORS, r: ROOFS, l: GROUNDS };
const canvases = {}, textures = {}, mats = {}, SHEEN = { plank: [0.42, 0.55], herring: [0.42, 0.55], tile: [0.16, 0.6], checker: [0.16, 0.6], terrazzo: [0.2, 0.6], concrete: [0.6, 0.4], water: [0.06, 1.2] }; // 粗糙、反光

function canvas(set, id) {
  const k = set + id;
  if (canvases[k]) return canvases[k];
  const c = document.createElement('canvas'), q = set === 'l' ? 4 : 2; c.width = c.height = S * q;
  const x = c.getContext('2d'); x.scale(q, q);
  x.fillStyle = '#fff'; x.fillRect(0, 0, S, S);
  seed = 7; SETS[set][id].d(x);
  return (canvases[k] = c);
}

export function finishMat(set, fin) {
  const k = set + fin;
  if (mats[k]) return mats[k];
  let [id, col] = fin.split('|');
  if (!SETS[set][id]) id = Object.keys(SETS[set])[0];
  const tk = set + id;
  if (!textures[tk]) {
    const t = new THREE.CanvasTexture(canvas(set, id));
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    t.repeat.setScalar(1 / SETS[set][id].size);
    textures[tk] = t;
  }
  if (set === 'l') { const m = new THREE.MeshLambertMaterial({ map: textures[tk], color: col }); m.color.multiplyScalar(GROUNDS[id].k); return (mats[k] = m); }
  if (set === 'f' && SHEEN[id]) return (mats[k] = sheen(textures[tk], col, ...SHEEN[id]));
  return (mats[k] = new THREE.MeshLambertMaterial({ map: textures[tk], color: col, side: set === 'r' ? THREE.DoubleSide : THREE.FrontSide }));
}

export function swatch(set, id, color) {
  const c = document.createElement('canvas'); c.width = c.height = 112;
  const x = c.getContext('2d');
  const p = canvas(set, id), q = set === 'l' ? p.width / 4 : p.width; x.drawImage(p, 0, 0, q, q, 0, 0, 112, 112); // 地面只取一角，才看得出草紋
  x.globalCompositeOperation = 'multiply'; x.fillStyle = color; x.fillRect(0, 0, 112, 112);
  return c;
}
// 露台專用的鋪面：花樣相同，但仍算露台，不會和庭院小路混在一起
FLOORS.deck.deck = 1; for (const k of ['paving', 'redbrick', 'gravel', 'soil', 'water']) FLOORS[k + '2'] = { ...FLOORS[k], deck: 1 };
export const isDeck = (fin) => !!(fin && FLOORS[fin.split('|')[0]]?.deck);
export const isOut = (fin) => !!(fin && FLOORS[fin.split('|')[0]]?.out);
