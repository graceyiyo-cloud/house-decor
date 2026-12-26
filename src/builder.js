// 造型工具：把多個形狀合併成單一幾何，同一種材質只需一次繪製
// 顏色寫法「材質:#顏色」，材質見 look.js 的 KIND；C 是物品顏色、D 較深、L 較淺，省略材質為平光漆面
import * as THREE from 'three';
import { MATS, CASTS, RECEIVES, noise3, artUV } from './look.js';

const PI = Math.PI, TAU = PI * 2, FLAT = new Set(['solid', 'gloss', 'enamel', 'metal', 'glass', 'mirror', 'petal', 'fire']);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _y = new THREE.Vector3(0, 1, 0);

export function shade(hex, k) {
  const c = new THREE.Color(hex);
  k < 0 ? c.multiplyScalar(1 + k) : c.lerp(new THREE.Color('#ffffff'), k);
  return '#' + c.getHexString();
}
// 固定順序的亂數，同一件物品每次長得一樣
export const rnd = (s = 7) => { let q = (s * 7919 + 13) % 2147483647; return (a = 0, b = 1) => a + (b - a) * ((q = (q * 16807) % 2147483647) / 2147483647); };

/* ---------- 形狀：{ p 位置, n 法線, i 三角形, t 貼圖座標, c 顏色 }，原點在中心 ---------- */
// 由三角形算平滑法線，同一位置的點共用
function smooth(p, i) {
  const m = new Map(), k = p.length / 3, id = new Int32Array(k), s = [];
  for (let v = 0; v < k; v++) {
    const h = (Math.round(p[v * 3] * 2048) + 65536) * 17179869184 + (Math.round(p[v * 3 + 1] * 2048) + 65536) * 131072 + Math.round(p[v * 3 + 2] * 2048) + 65536;
    let g = m.get(h); if (g === undefined) { g = s.length / 3; m.set(h, g); s.push(0, 0, 0); } id[v] = g;
  }
  for (let a = 0; a < i.length; a += 3) {
    const A = i[a] * 3, B = i[a + 1] * 3, C = i[a + 2] * 3, x = p[B] - p[A], y = p[B + 1] - p[A + 1], z = p[B + 2] - p[A + 2], u = p[C] - p[A], v = p[C + 1] - p[A + 1], w = p[C + 2] - p[A + 2];
    const nx = y * w - z * v, ny = z * u - x * w, nz = x * v - y * u;
    for (let j = 0; j < 3; j++) { const g = id[i[a + j]] * 3; s[g] += nx; s[g + 1] += ny; s[g + 2] += nz; }
  }
  const n = new Float32Array(p.length);
  for (let v = 0; v < k; v++) { const g = id[v] * 3, l = Math.sqrt(s[g] * s[g] + s[g + 1] * s[g + 1] + s[g + 2] * s[g + 2]); if (l > 1e-9) { n[v * 3] = s[g] / l; n[v * 3 + 1] = s[g + 1] / l; n[v * 3 + 2] = s[g + 2] / l; } else { const x = p[v * 3], y = p[v * 3 + 1] + 1e-6, z = p[v * 3 + 2], q = Math.hypot(x, y, z); n[v * 3] = x / q; n[v * 3 + 1] = y / q; n[v * 3 + 2] = z / q; } }
  return n;
}
// 圓角盒；seg 0 只切一條邊、1～2 越來越圓；div 是平面再細分
function rbox(w, h, d, r, seg = 1, div = 1) {
  const H = [w / 2, h / 2, d / 2], p = [], n = [], i = [], L = [], tan = (j) => (seg ? Math.tan(PI / 4 * j / seg) : 0);
  for (let j = seg; j >= 0; j--) L.push([-1, -tan(j)]);
  for (let j = 1; j < div; j++) L.push([-1 + 2 * j / div, 0]);
  for (let j = 0; j <= seg; j++) L.push([1, tan(j)]);
  const K = L.length;
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
    const u = (a + 1) % 3, v = (a + 2) % 3, o = p.length / 3, P = [0, 0, 0], N = [0, 0, 0];
    for (const [cu, tu] of L) for (const [cv, tv] of L) {
      const l = Math.hypot(1, tu, tv); N[a] = s / l; N[u] = tu / l; N[v] = tv / l;
      P[a] = s * (H[a] - r) + r * N[a]; P[u] = cu * (H[u] - r) + r * N[u]; P[v] = cv * (H[v] - r) + r * N[v];
      if (!seg) { P[a] = s * H[a]; } p.push(...P); n.push(...N);
    }
    for (let x = 0; x < K - 1; x++) for (let y = 0; y < K - 1; y++) { const q = o + x * K + y; s > 0 ? i.push(q, q + K, q + K + 1, q, q + K + 1, q + 1) : i.push(q, q + K + 1, q + K, q, q + 1, q + K + 1); }
  }
  if (!seg && r > 0) { // 補上切邊與八個角
    const F = (a, S) => (a * 2 + (S[a] > 0 ? 1 : 0)) * K * K + (S[(a + 1) % 3] > 0 ? K - 1 : 0) * K + (S[(a + 2) % 3] > 0 ? K - 1 : 0);
    for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const x of [-1, 1]) for (const y of [-1, 1]) { const S = [0, 0, 0], T = [0, 0, 0]; S[a] = T[a] = x; S[b] = T[b] = y; S[c] = -1; T[c] = 1; const A = F(a, S), B = F(a, T), C = F(b, T), D = F(b, S); i.push(A, B, C, A, C, D); } }
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) i.push(F(0, [x, y, z]), F(1, [x, y, z]), F(2, [x, y, z]));
  }
  return { p, n, i };
}
// 旋轉成形：pr = [[半徑, 高度]…]，由底部中心往外、往上、再往內
function lathe(pr, seg = 24, arc = TAU) {
  const m = pr.length - 1, T = [], p = [], n = [], i = [];
  for (let j = 0; j < m; j++) { const x = pr[j + 1][0] - pr[j][0], y = pr[j + 1][1] - pr[j][1], l = Math.hypot(x, y) || 1; T.push([y / l, -x / l, l * l]); }
  for (let j = 0; j < m; j++) {
    const row = [0, 1].map((e) => { // 相鄰兩段夾角小就磨圓，長的那段影響大
      const q = T[j], o = T[j + (e ? 1 : -1)]; let x = q[0], y = q[1];
      if (o && q[0] * o[0] + q[1] * o[1] > 0.3) { x = q[0] * q[2] + o[0] * o[2]; y = q[1] * q[2] + o[1] * o[2]; const l = Math.hypot(x, y); x /= l; y /= l; }
      return [pr[j + e][0], pr[j + e][1], x, y];
    }), o = p.length / 3;
    for (let s = 0; s <= seg; s++) { const a = s / seg * arc, c = Math.sin(a), k = Math.cos(a); for (const [r, y, nx, ny] of row) { p.push(r * c, y, r * k); n.push(nx * c, ny, nx * k); } }
    for (let s = 0; s < seg; s++) { const q = o + s * 2; if (pr[j][0] > 1e-5) i.push(q, q + 2, q + 1); if (pr[j + 1][0] > 1e-5) i.push(q + 1, q + 2, q + 3); }
  }
  return { p, n, i };
}
const balls = new Map();
function sphere(k) {
  if (!balls.has(k)) { const a = []; for (let j = 0; j <= k; j++) a.push([j % k ? Math.sin(j / k * PI) : 0, -Math.cos(j / k * PI)]); const s = lathe(a, Math.round(k * 1.6)); s.n = s.p.slice(); balls.set(k, s); }
  return balls.get(k);
}
// 沿路徑的管子；r 可以是函式 r(t)
function pipe(P, r, seg = 8, close = false) {
  const m = P.length, p = [], n = [], i = [], R = typeof r === 'function' ? r : () => r, t = new THREE.Vector3(), x = new THREE.Vector3(), y = new THREE.Vector3(); let u = null;
  for (let j = 0; j < m; j++) {
    const a = P[close ? (j + m - 1) % m : Math.max(0, j - 1)], b = P[close ? (j + 1) % m : Math.min(m - 1, j + 1)]; t.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    if (!u) u = Math.abs(t.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    x.copy(u).addScaledVector(t, -u.dot(t)).normalize(); u.copy(x); y.crossVectors(t, x); const q = R(j / (m - 1));
    for (let s = 0; s <= seg; s++) { const g = s / seg * TAU, c = Math.cos(g), k = Math.sin(g), nx = x.x * c + y.x * k, ny = x.y * c + y.y * k, nz = x.z * c + y.z * k; p.push(P[j][0] + nx * q, P[j][1] + ny * q, P[j][2] + nz * q); n.push(nx, ny, nz); }
  }
  const K = seg + 1; for (let j = 0; j < (close ? m : m - 1); j++) for (let s = 0; s < seg; s++) { const a = j * K + s, b = (j + 1) % m * K + s; i.push(a, b, a + 1, a + 1, b, b + 1); }
  if (!close) for (const e of [0, m - 1]) { // 兩端封口
    const o = p.length / 3, g = P[e], h = P[e ? e - 1 : 1], l = Math.hypot(g[0] - h[0], g[1] - h[1], g[2] - h[2]) || 1, N = [(g[0] - h[0]) / l, (g[1] - h[1]) / l, (g[2] - h[2]) / l];
    p.push(...g); n.push(...N); for (let s = 0; s <= seg; s++) { const v = (e * K + s) * 3; p.push(p[v], p[v + 1], p[v + 2]); n.push(...N); } for (let s = 0; s < seg; s++) i.push(o, o + 1 + s, o + 2 + s);
  }
  return { p, n, i };
}
export const curve = (P, n = 16, close = false) => new THREE.CatmullRomCurve3(P.map((a) => new THREE.Vector3(...a)), close, 'centripetal').getPoints(n).map((v) => [v.x, v.y, v.z]).slice(0, close ? n : n + 1);
// 平板：輪廓往前後長出厚度，邊緣切角 b
function slab(P, d, b = 0.006) {
  const v2 = (a) => new THREE.Vector2(a[0], a[1]); if (THREE.ShapeUtils.area(P.map(v2)) < 0) P = P.slice().reverse();
  P = P.filter((a, j) => { const q = P[(j + 1) % P.length]; return Math.hypot(q[0] - a[0], q[1] - a[1]) > 1e-6; }); // 重複的點會沒有法線
  const m = P.length, p = [], n = [], i = [], In = [], E = P.map((a, j) => { const q = P[(j + 1) % m], x = q[0] - a[0], y = q[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l]; });
  const V = P.map((a, j) => { const e = E[(j + m - 1) % m], f = E[j], x = e[0] + f[0], y = e[1] + f[1], l = Math.hypot(x, y) || 1, c = Math.max(0.35, l / 2); In.push([a[0] - x / l * b / c, a[1] - y / l * b / c]); return e[0] * f[0] + e[1] * f[1] > 0.75 ? [[x / l, y / l], [x / l, y / l]] : [e, f]; });
  const tri = THREE.ShapeUtils.triangulateShape(In.map(v2), []);
  for (const s of [-1, 1]) { const o = p.length / 3; for (const a of In) { p.push(a[0], a[1], s * d / 2); n.push(0, 0, s); } for (const t of tri) i.push(o + t[0], o + t[1], o + t[2]); }
  for (let j = 0; j < m; j++) {
    const k = (j + 1) % m, o = p.length / 3, z = d / 2 - b;
    for (const [q, N] of [[j, V[j][1]], [k, V[k][0]]]) { p.push(...In[q], -d / 2, P[q][0], P[q][1], -z, P[q][0], P[q][1], z, ...In[q], d / 2); n.push(0, 0, -1, N[0], N[1], 0, N[0], N[1], 0, 0, 0, 1); }
    for (let s = 0; s < 3; s++) i.push(o + s, o + 4 + s, o + 5 + s, o + s, o + 5 + s, o + 1 + s);
  }
  return { p, n, i };
}
// 平滑融合的身體：橢球 { a:[x,y,z], r:[rx,ry,rz] }、肢體 { a, b, r, q }，c 為顏色、s 為顏色暈開的寬度
function flesh(L, k, cell) {
  const B = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
  for (const o of L) for (const [a, r] of o.b ? [[o.a, o.r], [o.b, o.q ?? o.r]] : [[o.a, o.r]]) for (let j = 0; j < 3; j++) { const q = (r.length ? r[j] : r) + cell * 2.5; B[j] = Math.min(B[j], a[j] - q); B[j + 3] = Math.max(B[j + 3], a[j] + q); }
  const [nx, ny, nz] = [0, 1, 2].map((j) => Math.ceil((B[j + 3] - B[j]) / cell) + 1), G = new Float32Array(nx * ny * nz);
  const one = (o, x, y, z) => {
    x -= o.a[0]; y -= o.a[1]; z -= o.a[2];
    if (o.b) { const u = o.b[0] - o.a[0], v = o.b[1] - o.a[1], w = o.b[2] - o.a[2], t = Math.min(1, Math.max(0, (x * u + y * v + z * w) / (u * u + v * v + w * w))); x -= u * t; y -= v * t; z -= w * t; return Math.sqrt(x * x + y * y + z * z) - (o.r + ((o.q ?? o.r) - o.r) * t); }
    const a = o.r[0], b = o.r[1], c = o.r[2]; x /= a; y /= b; z /= c; const g = Math.sqrt(x * x + y * y + z * z); x /= a; y /= b; z /= c; const h = Math.sqrt(x * x + y * y + z * z); return h ? g * (g - 1) / h : -Math.min(a, b, c);
  };
  // 每個部位只影響自己附近
  const box = L.map((o) => { const m = (o.k ?? k) + cell * 3, q = (j, s) => (o.b ? s * Math.max(s * o.a[j] + o.r, s * o.b[j] + (o.q ?? o.r)) : o.a[j] + s * o.r[j]) + s * m; return [0, 1, 2].flatMap((j) => [q(j, -1), q(j, 1)]); }), inside = (b, x, y, z) => x > b[0] && x < b[1] && y > b[2] && y < b[3] && z > b[4] && z < b[5];
  let near = L; const field = (x, y, z) => { let d = 9; for (let j = 0; j < near.length; j++) { const o = near[j], e = one(o, x, y, z), q = o.k ?? k, f = Math.abs(d - e); if (e < d) d = e; if (f < q) { const h = (q - f) / q; d -= h * h * q * 0.25; } } return d; };
  G.fill(9); L.forEach((o, j) => {
    const t = box[j], q = o.k ?? k, r = [0, 1, 2].map((i) => [Math.max(0, Math.ceil((t[i * 2] - B[i]) / cell)), Math.min([nx, ny, nz][i] - 1, Math.floor((t[i * 2 + 1] - B[i]) / cell))]);
    for (let c = r[2][0]; c <= r[2][1]; c++) for (let b = r[1][0]; b <= r[1][1]; b++) for (let a = r[0][0], i = a + (b + c * ny) * nx; a <= r[0][1]; a++, i++) { const e = one(o, B[0] + a * cell, B[1] + b * cell, B[2] + c * cell); let d = G[i]; const f = Math.abs(d - e); if (e < d) d = e; if (f < q) { const h = (q - f) / q; d -= h * h * q * 0.25; } G[i] = d; }
  });
  const id = new Int32Array(G.length).fill(-1), p = [], n = [], i = [], c = [], X = 1, Y = nx, Z = nx * ny, cr = [0, X, Y, X + Y, Z, X + Z, Y + Z, X + Y + Z], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const cols = L.map((o) => new THREE.Color(o.c)), h = cell * 0.7;
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const o = x + y * Y + z * Z; let m = 0, sx = 0, sy = 0, sz = 0;
    for (const [u, v] of ED) { const a = G[o + cr[u]], b = G[o + cr[v]]; if (a < 0 === b < 0) continue; const t = a / (a - b); m++; sx += (u & 1) + ((v & 1) - (u & 1)) * t; sy += (u >> 1 & 1) + ((v >> 1 & 1) - (u >> 1 & 1)) * t; sz += (u >> 2) + ((v >> 2) - (u >> 2)) * t; }
    if (!m) continue;
    const px = B[0] + (x + sx / m) * cell, py = B[1] + (y + sy / m) * cell, pz = B[2] + (z + sz / m) * cell; id[o] = p.length / 3; p.push(px, py, pz); near = L.filter((_, j) => inside(box[j], px, py, pz));
    const gx = field(px + h, py, pz) - field(px - h, py, pz), gy = field(px, py + h, pz) - field(px, py - h, pz), gz = field(px, py, pz + h) - field(px, py, pz - h), l = Math.hypot(gx, gy, gz) || 1; n.push(gx / l, gy / l, gz / l);
    let w = 1e-9, r = 0, g = 0, b = 0; L.forEach((q, j) => { const f = Math.exp(-Math.max(0, one(q, px, py, pz)) / (q.s ?? 0.008)) * (q.w ?? 1); w += f; r += cols[j].r * f; g += cols[j].g * f; b += cols[j].b * f; }); c.push(r / w, g / w, b / w);
  }
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const o = x + y * Y + z * Z, s = G[o] < 0; for (const [a, u, v] of [[X, Y, Z], [Y, Z, X], [Z, X, Y]]) if (s !== G[o + a] < 0) { const q = [id[o], id[o - u], id[o - u - v], id[o - v]]; if (Math.min(...q) >= 0) i.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
  }
  return { p, n, i, c };
}

/* ---------- 建模 ---------- */
const W = 11; // 每個頂點：位置 3、法線 3、貼圖 2、顏色 3
class Layer { // 可自動加大的陣列
  constructor() { this.v = 0; this.k = 0; this.a = new Float32Array(W * 512); this.i = new Uint32Array(2048); }
  room(v, k) {
    if ((this.v + v) * W > this.a.length) { const a = new Float32Array(Math.max(this.a.length * 2, (this.v + v) * W)); a.set(this.a); this.a = a; }
    if (this.k + k > this.i.length) { const a = new Uint32Array(Math.max(this.i.length * 2, this.k + k)); a.set(this.i); this.i = a; }
  }
}
const pale = (c) => { _c.set(c); return Math.min(_c.r, _c.g, _c.b) > 0.7; }; // 近乎白色的木頭當成上漆，不顯木紋
export class Builder {
  constructor(main = '#ffffff') { this.main = main; this.base = null; this.layers = {}; this.seq = 0; }
  color(c) { return c === 'C' ? this.main : c === 'D' ? shade(this.main, -0.28) : c === 'L' ? shade(this.main, 0.45) : c; }
  // 放一個形狀進來：rot 為歐拉角或四元數；g 指定木紋方向（0 x、1 y、2 z），預設沿最長的一邊
  add(s, x, y, z, c, rot, scale, g) {
    let lay = 'solid'; const j = c.indexOf(':'); if (j > 0) { lay = c.slice(0, j); c = c.slice(j + 1); if (lay === 'wood' && pale(this.color(c))) lay = 'solid'; }
    const L = this.layers[lay] || (this.layers[lay] = new Layer()), P = s.p, N = s.n, I = s.i, nv = P.length / 3, S = scale || [1, 1, 1], plain = FLAT.has(lay) || !!s.t;
    if (rot?.isQuaternion) _q.copy(rot); else if (rot) _q.setFromEuler(_e.set(rot[0], rot[1], rot[2])); else _q.identity();
    _m.compose(_v.set(x, y, z), _q, _s.set(1, 1, 1)); if (this.base) _m.premultiply(this.base);
    const e = _m.elements; _c.set(this.color(c)); const cr = _c.r, cg = _c.g, cb = _c.b, k = ++this.seq, ou = (k * 0.618034) % 1 * 3, ov = (k * 0.754878) % 1 * 3;
    if (!plain && g == null) {
      const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let v = 0; v < P.length; v++) { const q = v % 3, w = P[v] * S[q]; if (w < lo[q]) lo[q] = w; if (w > hi[q]) hi[q] = w; }
      const a = hi.map((h, q) => h - lo[q]); g = a[1] > a[0] * 1.02 && a[1] >= a[2] ? 1 : a[2] > a[0] * 1.02 ? 2 : 0;
    }
    L.room(plain ? nv : nv * 3, I.length); const A = L.a, map = new Int32Array(plain ? nv : nv * 3).fill(-1), flip = S[0] * S[1] * S[2] < 0;
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t] * 3, b = I[t + 1] * 3, d = I[t + 2] * 3, ux = (P[b] - P[a]) * S[0], uy = (P[b + 1] - P[a + 1]) * S[1], uz = (P[b + 2] - P[a + 2]) * S[2], wx = (P[d] - P[a]) * S[0], wy = (P[d + 1] - P[a + 1]) * S[1], wz = (P[d + 2] - P[a + 2]) * S[2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; // 面朝內就翻過來
      const turn = s.two ? flip : nx * (N[a] + N[b] + N[d]) / S[0] + ny * (N[a + 1] + N[b + 1] + N[d + 1]) / S[1] + nz * (N[a + 2] + N[b + 2] + N[d + 2]) / S[2] < 0;
      const ax = plain ? 0 : Math.abs(nx) > Math.abs(ny) && Math.abs(nx) > Math.abs(nz) ? 0 : Math.abs(ny) >= Math.abs(nz) ? 1 : 2, U = ax === g ? (g + 1) % 3 : g, V = 3 - ax - U;
      for (const o of turn ? [a, d, b] : [a, b, d]) {
        const v = o / 3, key = plain ? v : v * 3 + ax; let q = map[key];
        if (q < 0) {
          q = map[key] = L.v++; let f = q * W; const X = P[o] * S[0], Y = P[o + 1] * S[1], Z = P[o + 2] * S[2], n0 = N[o] / S[0], n1 = N[o + 1] / S[1], n2 = N[o + 2] / S[2];
          A[f++] = e[0] * X + e[4] * Y + e[8] * Z + e[12]; A[f++] = e[1] * X + e[5] * Y + e[9] * Z + e[13]; A[f++] = e[2] * X + e[6] * Y + e[10] * Z + e[14];
          const m0 = e[0] * n0 + e[4] * n1 + e[8] * n2, m1 = e[1] * n0 + e[5] * n1 + e[9] * n2, m2 = e[2] * n0 + e[6] * n1 + e[10] * n2, l = Math.hypot(m0, m1, m2) || 1; A[f++] = m0 / l; A[f++] = m1 / l; A[f++] = m2 / l;
          if (s.t) { A[f++] = s.t[v * 2]; A[f++] = s.t[v * 2 + 1]; } else if (plain) { A[f++] = 0; A[f++] = 0; } else { A[f++] = (U ? U === 1 ? Y : Z : X) + ou; A[f++] = (V ? V === 1 ? Y : Z : X) + ov; }
          if (s.c) { A[f++] = s.c[o] * cr; A[f++] = s.c[o + 1] * cg; A[f] = s.c[o + 2] * cb; } else { A[f++] = cr; A[f++] = cg; A[f] = cb; }
        }
        L.i[L.k++] = q;
      }
    }
    return this;
  }
  // 以下 y 一律為底部高度（抱枕、球除外）
  box(w, h, d, x, y, z, c, r = 0.012, rot, g) { r = Math.max(0, Math.min(r, w / 2.1, h / 2.1, d / 2.1)); return this.add(rbox(w, h, d, r, r < 0.016 ? 0 : r < 0.05 ? 1 : 2), x, y + h / 2, z, c, rot, null, g); }
  // 軟墊：puff 是三個方向鼓起的量，wr 皺褶，div 細分
  soft(w, h, d, x, y, z, c, { r = Math.min(w, h, d) * 0.36, puff = [0.008, 0.02, 0.008], wr = 0, div = 4, rot, seed = 1, f = 7, bend } = {}) {
    const s = rbox(w, h, d, Math.min(r, w / 2.05, h / 2.05, d / 2.05), 2, div), P = s.p;
    for (let v = 0; v < P.length; v += 3) {
      const a = P[v] / w * 2, b = P[v + 1] / h * 2, e = P[v + 2] / d * 2, A = 1 - a * a, B = 1 - b * b, E = 1 - e * e; let nx = a * puff[0] * B * E, ny = b * puff[1] * A * E, nz = e * puff[2] * A * B;
      if (wr) { const q = noise3(P[v] * f + seed * 3.7, P[v + 1] * f, P[v + 2] * f + seed), u = (Math.abs(q * 2 - 1) - 0.4) * wr; nx += s.n[v] * u; ny += s.n[v + 1] * u; nz += s.n[v + 2] * u; }
      P[v] += nx; P[v + 1] += ny; P[v + 2] += nz; if (bend) bend(P, v);
    }
    s.n = smooth(P, s.i); return this.add(s, x, y + h / 2, z, c, rot);
  }
  // 抱枕：四角尖、中間鼓；立在 xy 平面，座標為中心
  pillow(w, h, t, x, y, z, c, rot, seed = 1) {
    const K = 10, p = [], i = [];
    for (const s of [-1, 1]) {
      const o = p.length / 3;
      for (let a = 0; a <= K; a++) for (let b = 0; b <= K; b++) { const u = Math.sin((a / K - 0.5) * PI), v = Math.sin((b / K - 0.5) * PI), q = Math.sqrt(Math.max(0, (1 - u ** 4) * (1 - v ** 4))), k = noise3(u * 2.2 + seed * 5, v * 2.2, s * 2 + 9); p.push(u * w / 2 * (1 - 0.09 * (1 - v * v) * Math.abs(u)), v * h / 2 * (1 - 0.09 * (1 - u * u) * Math.abs(v)), s * t / 2 * q * (0.84 + 0.32 * k)); }
      for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { const q = o + a * (K + 1) + b; s > 0 ? i.push(q, q + K + 1, q + K + 2, q, q + K + 2, q + 1) : i.push(q, q + K + 2, q + K + 1, q, q + 1, q + K + 2); }
    }
    return this.add({ p, i, n: smooth(p, i) }, x, y, z, c, rot);
  }
  cyl(rt, rb, h, x, y, z, c, rot, seg) {
    const m = Math.max(rt, rb), b = m > 0.018 ? Math.min(0.006, m * 0.14, h * 0.2) : 0, a = h / 2; seg ||= m < 0.02 ? 8 : m < 0.08 ? 14 : m < 0.3 ? 24 : 40;
    return this.add(lathe(b ? [[0, -a], [Math.max(0, rb - b), -a], [rb, -a + b], [rt, a - b], [Math.max(0, rt - b), a], [0, a]] : [[0, -a], [rb, -a], [rt, a], [0, a]], seg), x, y + a, z, c, rot);
  }
  lathe(P, x, y, z, c, { seg = 24, rot, scale, arc } = {}) { return this.add(lathe(P, seg, arc), x, y, z, c, rot, scale); }
  disk(r, x, y, z, c, scale, seg = 40) { return this.add(lathe([[r, 0], [0, 0]], seg), x, y, z, c, null, scale); } // 朝上的圓面
  sph(r, x, y, z, c, scale, rot, k = r > 0.1 ? 14 : r > 0.03 ? 10 : 7) { const s = scale || [1, 1, 1]; return this.add(sphere(k), x, y, z, c, rot, [s[0] * r, s[1] * r, s[2] * r]); }
  tor(r, t, x, y, z, c, rot, arc = TAU, seg = r > 0.25 ? 40 : 28) {
    const full = arc > TAU - 0.01, P = []; for (let j = 0; j < (full ? seg : seg + 1); j++) { const a = j / seg * arc; P.push([Math.cos(a) * r, Math.sin(a) * r, 0]); }
    return this.add(pipe(P, t, t > 0.03 ? 12 : t < 0.004 ? 5 : 8, full), x, y, z, c, rot);
  }
  // 兩點之間的圓桿、方桿
  span(x0, y0, z0, x1, y1, z1) { const d = _v.set(x1 - x0, y1 - y0, z1 - z0), h = d.length(); return [h, new THREE.Quaternion().setFromUnitVectors(_y, d.divideScalar(h)), (x0 + x1) / 2, (y0 + y1) / 2 - h / 2, (z0 + z1) / 2]; }
  rod(x0, y0, z0, x1, y1, z1, r0, r1, c, seg) { const [h, q, x, y, z] = this.span(x0, y0, z0, x1, y1, z1); return this.cyl(r1 ?? r0, r0, h, x, y, z, c, q, seg); }
  bar(x0, y0, z0, x1, y1, z1, w, d, c, r = 0.006) { const [h, q, x, y, z] = this.span(x0, y0, z0, x1, y1, z1); return this.box(w, h, d, x, y, z, c, r, q); }
  tube(P, r, c, { n, seg = 8, close = false, x = 0, y = 0, z = 0, rot } = {}) { return this.add(pipe(n === 0 ? P : curve(P, n || P.length * 5, close), r, seg, close), x, y, z, c, rot); }
  plate(P, d, x, y, z, c, { b = 0.006, rot, g } = {}) { return this.add(slab(P, d, b), x, y, z, c, rot, null, g); }
  // 桌椅腳：上粗下細，splay 往外斜
  legs(w, d, h, c, t = 0.05, inset = 0.06, splay = 0) { for (const a of [-1, 1]) for (const e of [-1, 1]) { const x = a * (w / 2 - inset), z = e * (d / 2 - inset); this.rod(x + a * splay, 0, z + e * splay, x, h, z, t / 2.9, t / 2, c, 12); } return this; }
  // 曲面：f(u, v) 回傳 [x, y, z]；預設給雙面材質用（布、紙）。單面材質用 out: [x,y,z] 指定中心，面就朝外（inn 為朝內）
  sheet(nu, nv, f, c, { x = 0, y = 0, z = 0, rot, uv, col, out, inn, two = true, g } = {}) {
    const p = [], i = [], t = uv ? [] : null, k = col ? [] : null;
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) { p.push(...f(a / nu, b / nv)); if (t) t.push(...uv(a / nu, b / nv)); if (k) { _c.set(this.color(col(a / nu, b / nv))); k.push(_c.r, _c.g, _c.b); } }
    for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) { const q = a * (nv + 1) + b; i.push(q, q + nv + 1, q + nv + 2, q, q + nv + 2, q + 1); }
    const n = smooth(p, i), m = out || inn; if (m) { let d = 0; for (let v = 0; v < p.length; v++) d += (p[v] - m[v % 3]) * n[v]; if (d < 0 === !!out) { for (let v = 0; v < n.length; v++) n[v] = -n[v]; for (let a = 0; a < i.length; a += 3) [i[a + 1], i[a + 2]] = [i[a + 2], i[a + 1]]; } }
    return this.add({ p, i, n, t, c: k, two }, x, y, z, c, rot, null, g);
  }
  // 一格一色的織紋（地毯）：f(i, j) 回傳顏色，沒有就留空
  weave(w, d, nx, nz, y, lay, f) {
    const p = [], n = [], i = [], k = [], C = {};
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      const q = f(a, b); if (!q) continue; const h = C[q] || (C[q] = new THREE.Color(this.color(q))), o = p.length / 3;
      for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(((a + u) / nx - 0.5) * w, 0, ((b + v) / nz - 0.5) * d); n.push(0, 1, 0); k.push(h.r, h.g, h.b); } i.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    return this.add({ p, n, i, c: k }, 0, y, 0, lay + ':#ffffff', null, null, 0);
  }
  // 葉片：從 (x,y,z) 朝方位 az 長出，e 為離開垂直的角度，bend 逐漸下垂，shape(t) 為寬度輪廓
  leaf(x, y, z, az, e, len, wid, c, { bend = 0.9, fold = 0.25, n = 6, shape = (t) => Math.max(0, Math.sin(Math.min(1, t * 0.98 + 0.02) ** 0.72 * PI)) ** 0.8, wave = 0 } = {}) {
    const p = [], t = [], i = [], sx = Math.sin(az), cx = Math.cos(az); let h = 0, v = 0;
    for (let j = 0; j <= n; j++) {
      const q = j / n, a = e + bend * q; if (j) { h += Math.sin(a) * len / n; v += Math.cos(a) * len / n; } const w = wid / 2 * Math.max(0.004, shape(q)), nh = -Math.cos(a), nv = Math.sin(a);
      for (const u of [-1, 0, 1]) { const o = Math.abs(u) * (fold * w + (wave ? Math.sin(q * 9 + u * 2) * wave : 0)), H = h + nh * o; p.push(x + sx * H + cx * w * u, y + v + nv * o, z + cx * H - sx * w * u); t.push(0.5 + u * 0.5 * Math.min(1, w / (wid / 2)), q); }
    }
    for (let j = 0; j < n; j++) for (const u of [0, 1]) { const o = j * 3 + u; i.push(o, o + 1, o + 4, o, o + 4, o + 3); }
    return this.add({ p, i, t, n: smooth(p, i), two: true }, 0, 0, 0, c);
  }
  // 樹叢：在一群橢球表面撒葉簇，明暗順著外形；[x, y, z, 半徑 或 [rx,ry,rz], 片數]
  tufts(L, size, c, { seed = 3, kind = 'tuft', up = 0.35, vary = 0.16, inner = 0.55, y0 = -9, z0 = -9 } = {}) {
    const r = rnd(seed), p = [], n = [], t = [], i = [], k = [], a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), o = new THREE.Vector3();
    for (const [x, y, z, R, m] of L) for (let j = 0; j < m; j++) {
      const h = 1 - 2 * (j + 0.5) / m, w = Math.sqrt(1 - h * h), g = j * 2.39996 + r(-0.3, 0.3), q = r(inner, 1), S = R.length ? R : [R, R, R]; o.set(w * Math.cos(g), h, w * Math.sin(g));
      const P = [x + o.x * S[0] * q, y + o.y * S[1] * q, z + o.z * S[2] * q]; d.copy(o).add(a.set(r(-0.75, 0.75), r(-0.35, 0.75), r(-0.75, 0.75))).normalize(); a.set(-d.z, 0, d.x); if (a.lengthSq() < 0.01) a.set(1, 0, 0); a.normalize(); b.crossVectors(d, a);
      const f = r(0, TAU), cs = Math.cos(f), sn = Math.sin(f), l = size * r(0.78, 1.2) / 2, e = p.length / 3, uc = Math.floor(r(0, 3.99)), sh = 1 + r(-vary, vary) + (q - 0.85) * 0.5 + h * 0.07; o.y += up; o.normalize();
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const s = (u * cs - v * sn) * l, w2 = (u * sn + v * cs) * l; p.push(P[0] + a.x * s + b.x * w2, Math.max(y0, P[1] + a.y * s + b.y * w2), Math.max(z0, P[2] + a.z * s + b.z * w2)); n.push(o.x, o.y, o.z); t.push((uc & 1) * 0.5 + (u + 1) * 0.25, (uc >> 1) * 0.5 + (v + 1) * 0.25); k.push(sh * 1.01, sh, sh * 0.95); }
      i.push(e, e + 1, e + 2, e, e + 2, e + 3);
    }
    return this.add({ p, n, i, t, c: k, two: true }, 0, 0, 0, kind + ':' + c);
  }
  // 平滑融合的身體（動物、玩偶）
  flesh(L, lay = 'fur', { k = 0.05, cell = 0.017 } = {}) { return this.add(flesh(L.map((o) => ({ ...o, c: this.color(o.c || 'C') })), k, cell), 0, 0, 0, lay + ':#ffffff'); }
  // 圖卡：look.js 畫好的第 n 格，crop 只取一部分
  art(n, w, h, x, y, z, rot, lay = 'art', crop = [0, 0, 1, 1]) {
    const p = [], t = []; for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push((u - 0.5) * w, (v - 0.5) * h, 0); t.push(...artUV(n, crop[0] + (crop[2] - crop[0]) * u, crop[1] + (crop[3] - crop[1]) * v)); }
    return this.add({ p, n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], i: [0, 1, 2, 0, 2, 3], t }, x, y, z, lay + ':#ffffff', rot);
  }
  geometries() {
    const out = {};
    for (const k in this.layers) {
      const L = this.layers[k], g = new THREE.BufferGeometry(), b = new THREE.InterleavedBuffer(L.a.slice(0, L.v * W), W);
      [['position', 3, 0], ['normal', 3, 3], ['uv', 2, 6], ['color', 3, 8]].forEach(([n, s, o]) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, s, o)));
      g.setIndex(new THREE.BufferAttribute(L.v > 65535 ? L.i.slice(0, L.k) : new Uint16Array(L.i.subarray(0, L.k)), 1)); out[k] = g;
    }
    return out;
  }
}

export function mesh(g, l) { const m = new THREE.Mesh(g, MATS[l]); m.castShadow = CASTS(l); m.receiveShadow = RECEIVES(l); m.userData.l = l; return m; }
export function meshesFrom(builder, group, cast = true) { const g = builder.geometries(); for (const k in g) { const m = mesh(g[k], k); if (!cast) m.castShadow = false; group.add(m); } return group; }
export { MATS };
