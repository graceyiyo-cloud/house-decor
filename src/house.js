// 由房子資料產生 3D 幾何：地板、牆（含剖切版）、欄杆、屋頂
import * as THREE from 'three';
import { Builder, meshesFrom, shade } from './builder.js';
import { finishMat, isOut } from './finish.js';
import { OPENINGS, outline } from './openings.js';
import { N, H, T, pe, ek, enclosed, stairHoles, nextEdge } from './model.js';

const TAU = Math.PI * 2, LOW = 0.32, CAP = '#e9e1d4', TRIM = '#f7f3ec';
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// 依材質收集三角形
class Faces {
  constructor() { this.m = new Map(); }
  tri(mat, a, b, c, n, ua, ub, uc) {
    let g = this.m.get(mat); if (!g) this.m.set(mat, (g = { p: [], n: [], u: [] }));
    const cr = V().subVectors(b, a).cross(V().subVectors(c, a));
    if (cr.dot(n) < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; }
    for (const v of [a, b, c]) { g.p.push(v.x, v.y, v.z); g.n.push(n.x, n.y, n.z); }
    g.u.push(...ua, ...ub, ...uc);
  }
  quad(mat, a, b, c, d, n, ua, ub, uc, ud) { this.tri(mat, a, b, c, n, ua, ub, uc); this.tri(mat, a, c, d, n, ua, uc, ud); }
  into(group) {
    for (const [mat, g] of this.m) {
      const o = new THREE.BufferGeometry();
      o.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3));
      o.setAttribute('normal', new THREE.Float32BufferAttribute(g.n, 3));
      o.setAttribute('uv', new THREE.Float32BufferAttribute(g.u, 2));
      const m = new THREE.Mesh(o, mat); m.castShadow = m.receiveShadow = true; group.add(m);
    }
  }
}

function edgeBase(e, y) {
  const m = new THREE.Matrix4();
  if (e.o === 'v') m.makeRotationY(-Math.PI / 2);
  return m.setPosition(e.x, y, e.z);
}

function wallPanel(faces, b, base, e, L, w, hole, isDoor, ends, h) {
  const n1 = V(0, 0, 1).transformDirection(base), n2 = n1.clone().negate(), st = e.o === 'h' ? e.x : e.z;
  const x0 = ends[0] ? -T / 2 : 0, x1 = L + (ends[1] ? T / 2 : 0);
  let contour, holes = [];
  if (hole && isDoor) contour = [[x0, 0], ...[hole[0], ...hole.slice(1).reverse()], [x1, 0], [x1, h], [x0, h]];
  else { contour = [[x0, 0], [x1, 0], [x1, h], [x0, h]]; if (hole) holes = [hole]; }
  const v2 = (a) => a.map((p) => new THREE.Vector2(p[0], p[1]));
  const all = [...contour, ...holes.flat()];
  const tris = THREE.ShapeUtils.triangulateShape(v2(contour), holes.map(v2));
  const [front, back] = e.o === 'h' ? [w.b, w.a] : [w.a, w.b];
  for (const [fin, z, n] of [[front, T / 2, n1], [back, -T / 2, n2]]) {
    const mat = finishMat('w', fin), P = all.map((p) => V(p[0], p[1], z).applyMatrix4(base)), U = all.map((p) => [p[0] + st, p[1]]);
    for (const [i, j, k] of tris) faces.tri(mat, P[i], P[j], P[k], n, U[i], U[j], U[k]);
  }
  b.base = base;
  b.box(x1 - x0, 0.004, T - 0.002, (x0 + x1) / 2, h - 0.0035, 0, CAP, 0);
  const i = 0.003;
  b.box(0.004, h, T - i, x0 + i + 0.002, 0, 0, CAP, 0).box(0.004, h, T - i, x1 - i - 0.002, 0, 0, CAP, 0);
  if (hole) for (let k = 0; k < hole.length; k++) {
    if (isDoor && k === 0) continue;
    const p = hole[k], q = hole[(k + 1) % hole.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    b.box(l, 0.006, T, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 0.003, 0, CAP, 0, [0, 0, Math.atan2(q[1] - p[1], q[0] - p[0])]);
  }
}

export function buildRail(b, kind, color) {
  b.main = color; const at = (s) => { const v = V(s, 0, 0); if (b.base) v.applyMatrix4(b.base); return [v.x, v.y, v.z].map((q) => Math.round(q * 20)).join(); }, seen = b.posts || (b.posts = new Set());
  const post = (f) => { for (const s of [0, 1]) { const k = at(s); if (!seen.has(k)) { seen.add(k); f(s); } } }; // 相鄰兩段共用一根柱子
  if (kind === 'half') return b.box(1 + T, 0.95, T, 0.5, 0, 0, 'C', 0).box(1 + T + 0.03, 0.045, T + 0.05, 0.5, 0.95, 0, TRIM, 0.01);
  if (kind === 'hedge') {
    const L = [], n = (b.seq * 7) % 97; for (let q = 0; q < 6; q++) for (const y of [0.24, 0.62]) L.push([0.085 + q * 0.166, y, 0, [0.13, 0.24, 0.17], 13]);
    return b.box(1, 0.74, 0.25, 0.5, 0, 0, 'rough:#647758', 0.04).tufts(L, 0.19, 'C', { seed: n + 2, inner: 0.75, vary: 0.2, y0: 0.003 });
  }
  if (kind === 'fence') {
    for (const y of [0.22, 0.6]) b.box(1, 0.07, 0.028, 0.5, y, -0.022, 'wood:C', 0.004, null, 0);
    for (let q = 0; q < 6; q++) b.plate([[-0.056, 0.035], [0.056, 0.035], [0.056, 0.83], [0, 0.905], [-0.056, 0.83]], 0.02, 0.0833 + q / 6, 0, 0.003, 'wood:C', { b: 0.004, g: 1 });
    post((s) => b.box(0.07, 0.86, 0.07, s, 0, -0.055, 'wood:C', 0.006, null, 1)); return b;
  }
  const c = kind === 'iron' ? 'enamel:C' : kind === 'glass' ? 'wood:C' : 'wood:C', w = kind === 'iron' ? 0.045 : 0.07;
  post((s) => { b.box(w, 1.0, w, s, 0.03, 0, c, 0.006, null, 1); kind === 'iron' ? b.sph(0.03, s, 1.055, 0, c) : b.box(w + 0.024, 0.022, w + 0.024, s, 1.03, 0, c, 0.006); });
  if (kind === 'glass') { b.box(1, 0.04, 0.07, 0.5, 0.985, 0, c, 0.01, null, 0).box(0.88, 0.8, 0.012, 0.5, 0.13, 0, 'glass:#d3e6e8', 0.002); for (const x of [0.052, 0.948]) for (const y of [0.24, 0.78]) b.box(0.04, 0.05, 0.034, x, y, 0, 'metal:#c9c9c5', 0.004); return b; }
  if (kind === 'iron') { b.box(1, 0.03, 0.045, 0.5, 0.975, 0, c, 0.008).box(1, 0.018, 0.026, 0.5, 0.86, 0, c, 0.004).box(1, 0.02, 0.028, 0.5, 0.12, 0, c, 0.004); for (let q = 1; q < 8; q++) { b.cyl(0.0085, 0.0085, 0.85, q / 8, 0.13, 0, c, null, 8); if (q % 2 === 0) b.sph(0.017, q / 8, 0.5, 0, c, [1, 1.5, 1]); else b.tor(0.032, 0.005, q / 8, 0.917, 0, c, null, TAU, 18); } return b; }
  b.box(1, 0.045, 0.09, 0.5, 0.985, 0, c, 0.012, null, 0).box(1, 0.035, 0.04, 0.5, 0.13, 0, c, 0.004, null, 0).box(1, 0.03, 0.04, 0.5, 0.955, 0, c, 0.004, null, 0);
  for (let q = 1; q < 7; q++) b.box(0.034, 0.8, 0.026, q / 7, 0.16, 0, c, 0.004, null, 1);
  return b;
}

// only：只畫這些格子（單獨裝潢一間時用）
export function buildFloor(S, f, only) {
  const F = S.floors[f], y0 = f * H, enc = enclosed(F), root = new THREE.Group(), classes = new Map(), low = {};
  const holes = stairHoles(S, f);
  const inside = (x, z) => { const k = x + ',' + z; return only ? only.has(k) : enc.has(k) || (F.t[k] && !isOut(F.t[k])); };
  const sides = (e) => [inside(...(e.o === 'h' ? [e.x, e.z - 1] : [e.x - 1, e.z])) ? 1 : 0, inside(e.x, e.z) ? 1 : 0];
  const skip = (e) => only && !sides(e).some(Boolean);

  // 地板
  const faces = new Faces(), b = new Builder();
  const below = f ? enclosed(S.floors[f - 1]) : null;
  for (const k in F.t) {
    if (holes.has(k) || (only && !only.has(k))) continue;
    const [x, z] = k.split(',').map(Number), out = isOut(F.t[k]), t = out && !f ? 0.03 : 0.08, water = F.t[k].startsWith('water');
    const y = y0 + t;
    faces.quad(finishMat('f', F.t[k]), V(x, y, z), V(x + 1, y, z), V(x + 1, y, z + 1), V(x, y, z + 1), V(0, 1, 0), [x, z], [x + 1, z], [x + 1, z + 1], [x, z + 1]);
    const bot = f ? y0 - 0.08 : -0.02, c = water ? '#d8d4cb' : f ? TRIM : '#d8d0c3';
    if (f) b.box(1, 0.01, 1, x + 0.5, bot, z + 0.5, TRIM, 0);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nk = (x + dx) + ',' + (z + dz);
      if (F.t[nk] && !holes.has(nk) && !(only && !only.has(nk))) continue;
      b.box(dx ? 0.02 : 1, y - bot - 0.001, dz ? 0.02 : 1, x + 0.5 + dx * 0.49, bot, z + 0.5 + dz * 0.49, c, 0);
    }
  }
  // 懸空陽台的支柱
  if (f === 1 && !only) for (let x = 0; x <= N; x++) for (let z = 0; z <= N; z++) {
    const cs = [[x - 1, z - 1], [x, z - 1], [x - 1, z], [x, z]].map((c) => c.join(','));
    const t = cs.filter((c) => F.t[c]);
    if (t.length === 1 && isOut(F.t[t[0]]) && !cs.some((c) => below.has(c))) { const [cx, cz] = t[0].split(',').map(Number); b.box(0.14, H - 0.08, 0.14, x + (cx < x ? -0.1 : 0.1), 0, z + (cz < z ? -0.1 : 0.1), TRIM, 0.015); }
  }
  const slab = new THREE.Group(); faces.into(slab); meshesFrom(b, slab); root.add(slab);

  // 牆與欄杆
  const rails = new Builder();
  const cls = (o, nf, pf) => {
    const k = o + nf + pf;
    if (!classes.has(k)) classes.set(k, { o, nf, pf, ff: new Faces(), fb: new Builder(), lf: new Faces(), lb: new Builder() });
    return classes.get(k);
  };
  const has = (o, x, z) => F.w[ek(o, x, z)]?.k === 'wall' && !skip({ o, x, z });
  for (const k in F.w) {
    const w = F.w[k], e = pe(k), base = edgeBase(e, y0);
    if (skip(e)) continue;
    if (w.k !== 'wall') { rails.base = base; buildRail(rails, w.k, w.b.split('|')[1]); continue; }
    if (w.p) continue;
    const d = w.o && OPENINGS[w.o], L = d ? d.len : 1;
    const [nf, pf] = sides(e), c = cls(e.o, nf, pf);
    // 轉角處延伸半個牆厚補滿缺角
    const corner = (at, dir) => {
      const [x, z] = e.o === 'h' ? [e.x + at, e.z] : [e.x, e.z + at];
      const straight = e.o === 'h' ? has('h', dir < 0 ? x - 1 : x, z) : has('v', x, dir < 0 ? z - 1 : z);
      const perp = e.o === 'h' ? has('v', x, z) || has('v', x, z - 1) : has('h', x, z) || has('h', x - 1, z);
      return !straight && perp;
    };
    const ends = [corner(0, -1), corner(L, 1)], isDoor = d && d.r[2] === 0;
    wallPanel(c.ff, c.fb, base, e, L, w, d && outline(d), isDoor, ends, H);
    if (isDoor) {
      const [a, z] = d.r, r = [[a, 0], [z, 0], [z, LOW], [a, LOW]];
      for (const [p, q, en] of [[0, a, [ends[0], 0]], [z, L, [0, ends[1]]]]) {
        const bs = base.clone().multiply(new THREE.Matrix4().makeTranslation(p, 0, 0));
        wallPanel(c.lf, c.lb, bs, { ...e, [e.o === 'h' ? 'x' : 'z']: (e.o === 'h' ? e.x : e.z) + p }, q - p, w, null, false, en, LOW);
      }
    } else wallPanel(c.lf, c.lb, base, e, L, w, null, false, ends, LOW);
    if (d) {
      // +z 局部方向：h 牆為 b 側，v 牆為 a 側
      const plusIn = e.o === 'h' ? pf : nf;
      c.fb.base = base; c.fb.main = w.oc || d.c; d.b(c.fb, plusIn ? -1 : 1);
    }
  }
  const list = [];
  for (const c of classes.values()) {
    const full = new THREE.Group(), lo = new THREE.Group();
    c.ff.into(full); meshesFrom(c.fb, full); c.lf.into(lo); meshesFrom(c.lb, lo);
    lo.visible = false; full.userData.wall = lo.userData.wall = true;
    root.add(full, lo); list.push({ o: c.o, nf: c.nf, pf: c.pf, full, low: lo });
  }
  const rg = new THREE.Group(); meshesFrom(rails, rg); rg.userData.wall = true; root.add(rg);
  slab.userData.slab = true;
  return { root, classes: list, inside };
}

// 屋頂：以半格為單位的高度場，任意形狀的平面都能自動長出屋頂
export function buildRoof(S, f, chimney = true) {
  const { s, p, c } = S.roof, ch = S.roof.ch && chimney, root = new THREE.Group();
  const cur = enclosed(S.floors[f]);
  if (s === 'none' || !cur.size) return root;
  const up = S.floors[f + 1], upEnc = up ? enclosed(up) : new Set(), top = (f + 1) * H;
  const M = 2 * (N + 2), R = new Uint8Array(M * M), U = new Uint8Array(M * M), D = new Uint8Array(M * M), B = new Uint8Array(M * M);
  const at = (A, i, j) => (i < 0 || j < 0 || i >= M || j >= M ? 0 : A[i * M + j]);
  let any = false, anyU = false;
  const fill = (A, k) => { const [x, z] = k.split(',').map(Number); for (const a of [0, 1]) for (const q of [0, 1]) A[((x + 1) * 2 + a) * M + (z + 1) * 2 + q] = 1; };
  if (up) for (const k in up.t) fill(B, k);
  for (const k of upEnc) { fill(U, k); anyU = true; }
  for (const k of cur) if (!(up && up.t[k]) && !upEnc.has(k)) { fill(R, k); any = true; }
  if (!any) return root;
  const flat = s === 'flat';
  for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
    if (at(U, i, j) || at(B, i, j)) continue;
    let v = at(R, i, j);
    if (!v && !flat) for (let a = -1; a < 2; a++) for (let q = -1; q < 2; q++) if (at(R, i + a, j + q)) v = 1;
    D[i * M + j] = v;
  }
  const faces = new Faces(), b = new Builder(shade(c, -0.12)), mat = finishMat('r', p + '|' + c);
  const X = (i) => i / 2 - 1;
  const ext = (() => { for (const k in S.floors[f].w) { const w = S.floors[f].w[k], e = pe(k); if (w.k !== 'wall') continue; const pos = cur.has(e.x + ',' + e.z), neg = cur.has(e.o === 'h' ? e.x + ',' + (e.z - 1) : (e.x - 1) + ',' + e.z); if (pos && !neg) return w.a; if (neg && !pos) return w.b; } return 'paint|#f7f3ec'; })();
  const extM = finishMat('w', ext);
  const ceil = new Builder();
  let peak = { h: -1 };

  const slope = s === 'steep' ? 1.15 : 0.62, eave = top - slope * 0.5 + 0.05, cap = anyU ? 1.9 : 4.2;
  const solid = (i, j) => at(D, i, j) || (anyU && at(U, i, j));
  const dist = (i, j, half) => { // 到邊緣的距離（棋盤距離），half 為半格中心
    let r = 0;
    for (;; r++) {
      for (let a = i - r - (half ? 0 : 1); a <= i + r; a++) for (let q = j - r - (half ? 0 : 1); q <= j + r; q++)
        if ((a === i + r || q === j + r || a === i - r - (half ? 0 : 1) || q === j - r - (half ? 0 : 1)) && !solid(a, q)) return half ? (r - 0.5) / 2 : r / 2;
      if (r > 40) return 20;
    }
  };
  const memo = new Map();
  const hv = (i, j) => { const k = i * 999 + j; if (!memo.has(k)) memo.set(k, eave + Math.min(cap, slope * dist(i, j))); return memo.get(k); };
  // 山形屋頂：沿單一方向量距離
  const run = (i, j, ax) => { let a = 0, q = 0; if (ax === 'x') { while (solid(i, j - a - 1)) a++; while (solid(i, j + q + 1)) q++; } else { while (solid(i - a - 1, j)) a++; while (solid(i + q + 1, j)) q++; } return [a, q + 1]; };
  const corners = (i, j) => {
    if (flat) return [top + 0.12, top + 0.12, top + 0.12, top + 0.12];
    if (s === 'gx' || s === 'gz') {
      const [a, q] = run(i, j, s === 'gx' ? 'x' : 'z'), h = (u, v) => eave + Math.min(cap, slope * Math.min(u, v) / 2), l = h(a, q), r = h(a + 1, q - 1);
      return s === 'gx' ? [l, l, r, r] : [l, r, r, l];
    }
    return [hv(i, j), hv(i + 1, j), hv(i + 1, j + 1), hv(i, j + 1)];
  };
  const uvk = Math.sqrt(1 + 1 / slope ** 2);
  for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
    if (!at(D, i, j)) continue;
    const x = X(i), z = X(j), h = corners(i, j), P = [V(x, h[0], z), V(x + 0.5, h[1], z), V(x + 0.5, h[2], z + 0.5), V(x, h[3], z + 0.5)];
    let diag = true; // 摺線走 0-2 或 1-3
    if (!flat && s !== 'gx' && s !== 'gz') { const c = eave + Math.min(cap, slope * dist(i, j, true)); diag = Math.abs((h[0] + h[2]) / 2 - c) <= Math.abs((h[1] + h[3]) / 2 - c); }
    for (const t of diag ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]) {
      const [A, Q, C] = t.map((k) => P[k]);
      const n = V().subVectors(Q, A).cross(V().subVectors(C, A)).normalize(); if (n.y < 0) n.negate();
      const uv = (v) => (n.y > 0.99 ? [v.x, v.z] : [Math.abs(n.x) > Math.abs(n.z) ? v.z : v.x, v.y * uvk]);
      faces.tri(mat, A, Q, C, n, uv(A), uv(Q), uv(C));
    }
    const hm = Math.max(...h); if (at(R, i, j) && hm > peak.h) peak = { h: hm, x, z };
    // 邊緣封板與山牆
    [[0, -1, 0, 1, 0, 3, 2], [1, 0, 1, 2, 1, 0, 3], [0, 1, 3, 2, 3, 0, 1], [-1, 0, 0, 3, 0, 1, 2]].forEach(([dx, dz, a, q]) => {
      const n = V(dx, 0, dz), pa = P[a], pq = P[q], side = (ya, yq, m, u = 1) => faces.quad(m, V(pa.x, pa.y, pa.z), V(pq.x, pq.y, pq.z), V(pq.x, yq, pq.z), V(pa.x, ya, pa.z), n, [pa.x + pa.z, pa.y], [pq.x + pq.z, pq.y], [pq.x + pq.z, yq], [pa.x + pa.z, ya]);
      const o = solid(i + dx, j + dz);
      if (!o) {
        const th = flat ? 0.2 : 0.1;
        side(pa.y - th, pq.y - th, finishMat('w', 'paint|' + (flat ? '#f7f3ec' : TRIM)));
        if (flat) b.box(dx ? 0.1 : 0.6, 0.3, dz ? 0.1 : 0.6, x + 0.25 + dx * 0.25, top + 0.05, z + 0.25 + dz * 0.25, TRIM, 0);
      } else if (at(D, i + dx, j + dz) && (s === 'gx' || s === 'gz')) {
        const nh = corners(i + dx, j + dz), map = { 0: { 0: 3, 1: 2 }, 1: { 1: 0, 2: 3 }, 2: { 3: 0, 2: 1 }, 3: { 0: 1, 3: 2 } }[dz < 0 ? 0 : dx > 0 ? 1 : dz > 0 ? 2 : 3];
        const ya = nh[map[a]], yq = nh[map[q]];
        if (pa.y - ya > 0.02 || pq.y - yq > 0.02) side(Math.min(ya, pa.y), Math.min(yq, pq.y), extM);
      }
      if (!flat && at(R, i, j) && !at(R, i + dx, j + dz) && !at(U, i + dx, j + dz) && (pa.y > top + 0.03 || pq.y > top + 0.03)) {
        const ya = pa.y - 0.02, yq = pq.y - 0.02, ox = dx * T / 2, oz = dz * T / 2; // 和下方外牆切齊
        faces.quad(extM, V(pa.x + ox, ya, pa.z + oz), V(pq.x + ox, yq, pq.z + oz), V(pq.x + ox, top - 0.02, pq.z + oz), V(pa.x + ox, top - 0.02, pa.z + oz), n, [pa.x + pa.z, ya], [pq.x + pq.z, yq], [pq.x + pq.z, top], [pa.x + pa.z, top]);
      }
    });
    if (at(R, i, j)) ceil.box(0.5, 0.02, 0.5, x + 0.25, top - 0.03, z + 0.25, TRIM, 0);
  }
  if (ch && peak.h > 0) {
    const x = peak.x + 0.25, z = peak.z + 0.25, base = Math.max(top, peak.h - 0.8);
    b.box(0.5, peak.h - base + 0.65, 0.5, x, base, z, 'brick:#c39a88', 0, null, 0).box(0.6, 0.1, 0.6, x, peak.h + 0.62, z, TRIM, 0.015).lathe([[0, 0], [0.13, 0], [0.12, 0.05], [0.1, 0.18], [0.115, 0.21], [0.09, 0.21], [0.08, 0.1], [0, 0.1]], x, peak.h + 0.71, z, 'enamel:#b98f7c', { seg: 22 });
  }
  faces.into(root); meshesFrom(b, root); meshesFrom(ceil, root, false);
  root.userData.roof = true;
  return root;
}
