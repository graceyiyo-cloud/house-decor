// 房子的資料與編輯規則（不含繪圖）
import { FLOORS, isOut, isDeck } from './finish.js';
import { ITEMS } from './items.js';

export const N = 20, H = 2.6, T = 0.12, MAXF = 3;
export const IN0 = 'paint|#f7f3ec', OUT0 = 'siding|#f7f3ec';
export const RAILS = {
  wall: { n: '牆' }, half: { n: '矮牆' }, rail: { n: '木欄杆' }, iron: { n: '鐵欄杆' }, glass: { n: '玻璃欄杆' }, fence: { n: '木柵欄' }, hedge: { n: '樹籬' },
};
const RAILC = { rail: '#f7f3ec', iron: '#55534f', glass: '#cdb59a', fence: '#f7f3ec', hedge: '#8fa983', half: '#f7f3ec' };

export const newFloor = () => ({ t: {}, w: {}, i: [] });
export const newHouse = (name) => ({ v: 1, name, floors: [newFloor()], roof: { s: 'hip', p: 'shingle', c: '#c98f8a', ch: 0 }, ground: 'grass' });

let uid = Date.now() % 1e7;
export const nid = () => (++uid).toString(36);
export const ek = (o, x, z) => `${o},${x},${z}`;
export const pe = (k) => { const [o, x, z] = k.split(','); return { o, x: +x, z: +z }; };
export const inLot = (x, z) => x >= 0 && z >= 0 && x < N && z < N;
export const edgeOk = (o, x, z) => (o === 'h' ? x >= 0 && x < N && z >= 0 && z <= N : z >= 0 && z < N && x >= 0 && x <= N);
export const nextEdge = (k, d = 1) => { const e = pe(k); return e.o === 'h' ? ek('h', e.x + d, e.z) : ek('v', e.x, e.z + d); };
export const mainEdge = (F, k) => (F.w[k]?.p ? nextEdge(k, -1) : k);
const isWall = (F, o, x, z) => F.w[ek(o, x, z)]?.k === 'wall';

// 從某格往外擴散，遇到牆停止
export function region(F, x0, z0) {
  const seen = new Set([x0 + ',' + z0]), q = [[x0, z0]];
  let out = false;
  while (q.length) {
    const [x, z] = q.pop();
    if (!inLot(x, z)) out = true;
    const go = (a, b, blocked) => {
      if (blocked || a < -1 || b < -1 || a > N || b > N) return;
      const k = a + ',' + b;
      if (!seen.has(k)) { seen.add(k); q.push([a, b]); }
    };
    go(x + 1, z, isWall(F, 'v', x + 1, z)); go(x - 1, z, isWall(F, 'v', x, z));
    go(x, z + 1, isWall(F, 'h', x, z + 1)); go(x, z - 1, isWall(F, 'h', x, z));
  }
  return { cells: seen, out };
}
// 沒有圍起來的地方：相連且同花樣的地板視為一塊
export function sameTiles(F, c) {
  const fin = F.t[c], seen = new Set([c]), q = [c];
  if (!fin) return seen;
  const add = (x, z, wall) => { const k = x + ',' + z; if (!wall && F.t[k] === fin && !seen.has(k)) { seen.add(k); q.push(k); } };
  while (q.length) { const [x, z] = q.pop().split(',').map(Number); add(x + 1, z, isWall(F, 'v', x + 1, z)); add(x - 1, z, isWall(F, 'v', x, z)); add(x, z + 1, isWall(F, 'h', x, z + 1)); add(x, z - 1, isWall(F, 'h', x, z)); }
  return seen;
}
export function enclosed(F) {
  const o = region(F, -1, -1).cells, s = new Set();
  for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) if (!o.has(x + ',' + z)) s.add(x + ',' + z);
  return s;
}

function wallDefaults(F) {
  // 新牆沿用這層樓最常用的外牆花樣
  const c = {}; let best = OUT0, n = 0;
  for (const k in F.w) { const w = F.w[k]; if (w.k === 'wall') for (const f of [w.a, w.b]) if (!f.startsWith('paint')) { c[f] = (c[f] || 0) + 1; if (c[f] > n) { n = c[f]; best = f; } } }
  return best;
}
export function setEdge(F, k, kind, a, b) {
  const e = pe(k);
  if (!edgeOk(e.o, e.x, e.z)) return;
  const old = F.w[k];
  if (old && old.k === kind) return;
  if (old) clearOpening(F, k);
  const c = 'paint|' + (RAILC[kind] || '#f7f3ec');
  F.w[k] = { k: kind, a: a || (kind === 'wall' ? IN0 : c), b: b || (kind === 'wall' ? IN0 : c) };
}
export function removeEdge(F, k) { if (F.w[k]) { clearOpening(F, k); delete F.w[k]; } }
export function clearOpening(F, k) {
  k = mainEdge(F, k);
  const w = F.w[k]; if (!w) return;
  const n = nextEdge(k);
  if (F.w[n]?.p) delete F.w[n].p;
  delete w.o; delete w.oc;
}
export function setOpening(F, k, type, len, color) {
  if (F.w[k]?.k !== 'wall') return null;
  k = mainEdge(F, k);
  let at = k;
  if (len === 2) {
    const free = (e) => F.w[e]?.k === 'wall' && !(F.w[e].o && e !== k) && !(F.w[e].p && nextEdge(e, -1) !== k);
    if (!free(nextEdge(k))) { at = nextEdge(k, -1); if (!free(at)) return null; }
  }
  clearOpening(F, k); clearOpening(F, at);
  F.w[at].o = type; F.w[at].oc = color;
  if (len === 2) F.w[nextEdge(at)].p = 1;
  return at;
}

export const rectOf = (a, b) => ({ x0: Math.min(a.x, b.x), z0: Math.min(a.z, b.z), x1: Math.max(a.x, b.x), z1: Math.max(a.z, b.z) });
export function perimeter(r) {
  const o = [];
  for (let x = r.x0; x < r.x1; x++) { o.push([ek('h', x, r.z0), 'a']); o.push([ek('h', x, r.z1), 'b']); }
  for (let z = r.z0; z < r.z1; z++) { o.push([ek('v', r.x0, z), 'a']); o.push([ek('v', r.x1, z), 'b']); }
  return o; // [邊, 朝外的那一側]
}
export function room(F, r, fin = 'plank|#cda780', inner = IN0) {
  const ext = wallDefaults(F), before = enclosed(F);
  for (const [k, side] of perimeter(r)) {
    const e = pe(k), other = side === 'a' ? (e.o === 'h' ? [e.x, e.z - 1] : [e.x - 1, e.z]) : [e.x, e.z];
    const o = before.has(other.join(',')) ? IN0 : ext;
    if (!F.w[k]) setEdge(F, k, 'wall', side === 'a' ? o : inner, side === 'b' ? o : inner);
    else if (F.w[k].k !== 'wall') setEdge(F, k, 'wall', side === 'a' ? o : inner, side === 'b' ? o : inner);
    else F.w[k][side === 'a' ? 'b' : 'a'] = inner;
  }
  for (let x = r.x0; x < r.x1; x++) for (let z = r.z0; z < r.z1; z++) { const k = x + ',' + z; if (!F.t[k] || isOut(F.t[k])) F.t[k] = fin; }
}
export function balcony(F, r, rail = 'rail', fin = 'deck|#b99878') {
  const enc = enclosed(F);
  for (let x = r.x0; x < r.x1; x++) for (let z = r.z0; z < r.z1; z++) { const k = x + ',' + z; if (!enc.has(k) && !(F.t[k] && !isOut(F.t[k]))) F.t[k] = fin; }
  for (let x = r.x0; x < r.x1; x++) for (let z = r.z0; z < r.z1; z++) {
    if (enc.has(x + ',' + z)) continue;
    for (const [k, a, b] of [[ek('h', x, z), x, z - 1], [ek('h', x, z + 1), x, z + 1], [ek('v', x, z), x - 1, z], [ek('v', x + 1, z), x + 1, z]]) {
      if (F.t[a + ',' + b] || enc.has(a + ',' + b)) { if (F.w[k] && F.w[k].k !== 'wall' && !enc.has(a + ',' + b)) removeEdge(F, k); } else if (!F.w[k]) setEdge(F, k, rail);
    }
  }
}
export function wallLine(a, b) {
  const o = [];
  if (Math.abs(b.x - a.x) >= Math.abs(b.z - a.z)) for (let x = Math.min(a.x, b.x); x < Math.max(a.x, b.x); x++) o.push(ek('h', x, a.z));
  else for (let z = Math.min(a.z, b.z); z < Math.max(a.z, b.z); z++) o.push(ek('v', a.x, z));
  return o;
}
export function addWalls(F, keys, kind) {
  const enc = enclosed(F), ext = wallDefaults(F);
  for (const k of keys) {
    const e = pe(k), f = (x, z) => (enc.has(x + ',' + z) || (F.t[x + ',' + z] && !isOut(F.t[x + ',' + z])) ? IN0 : ext);
    if (kind === 'wall') setEdge(F, k, kind, e.o === 'h' ? f(e.x, e.z - 1) : f(e.x - 1, e.z), f(e.x, e.z));
    else setEdge(F, k, kind);
  }
}
// 粉刷：whole 為 true 時整間（或整層外牆）一起換
export function paintSpace(F, cells, fin) {
  const put = (k, s) => { if (F.w[k]?.k === 'wall') F.w[k][s] = fin; };
  for (const c of cells) { const [x, z] = c.split(',').map(Number); put(ek('h', x, z), 'b'); put(ek('h', x, z + 1), 'a'); put(ek('v', x, z), 'b'); put(ek('v', x + 1, z), 'a'); }
}
export function paint(F, k, side, fin, whole) {
  k = mainEdge(F, k);
  const w = F.w[k]; if (!w) return;
  if (w.k !== 'wall') {
    if (!whole) { w.a = w.b = fin; return; }
    for (const j in F.w) if (F.w[j].k === w.k) F.w[j].a = F.w[j].b = fin;
    return;
  }
  const put = (j, s) => { if (F.w[j]?.k === 'wall') F.w[j][s] = fin; };
  put(k, side); if (w.o && F.w[nextEdge(k)]?.p) put(nextEdge(k), side);
  if (!whole) return;
  const e = pe(k), c = side === 'b' ? [e.x, e.z] : e.o === 'h' ? [e.x, e.z - 1] : [e.x - 1, e.z];
  paintSpace(F, region(F, c[0], c[1]).cells, fin);
}

/* ---------- 空間：房間、陽台、庭院 ---------- */
const KINDS = { living: '客廳', dining: '餐廳', kitchen: '廚房', bed: '臥室', kids: '兒童房', study: '書房', bath: '浴室', stair: '樓梯間', room: '房間', deck: '陽台', yard: '庭院' };
const ORDER = Object.keys(KINDS);
// 沒取名的房間依家具猜用途
const HINTS = {
  living: { sofa1: 2, sofa2: 4, sofa3: 5, sofaL: 5, tv: 4, fire: 3, piano: 2, egg: 1, coffee: 1, coffee2: 1 },
  dining: { dine: 3, round: 3, chair: 0.5 },
  kitchen: { sink: 4, stove: 4, fridge: 3, oven: 2, island: 2, counter: 1 },
  bed: { bed1: 6, bed2: 7, canopy: 7, ward: 2, night: 1, dresser: 1 },
  kids: { bunk: 8, crib: 7, teepee: 3, horse: 2, blocks: 1, teddy: 1 },
  study: { desk: 3, pc: 4, easel: 3, ochair: 1, shelf: 1, lowshelf: 1 },
  bath: { tub: 6, shower: 6, toilet: 6, basin: 3 },
};
const NAMED = [[/兒童|小孩/, 'kids'], [/臥|睡|衣|套房/, 'bed'], [/浴|廁|衛/, 'bath'], [/廚/, 'kitchen'], [/餐/, 'dining'], [/書|茶|工作/, 'study'], [/客|玄關|起居/, 'living'], [/樓梯/, 'stair']];
// 物件所在的格子；掛牆的以面對的那一側為準
export function cellOf(it) {
  if (!it.e) return Math.floor(it.x) + ',' + Math.floor(it.z);
  const e = pe(it.e); return it.s === 'b' ? e.x + ',' + e.z : e.o === 'h' ? e.x + ',' + (e.z - 1) : e.x - 1 + ',' + e.z;
}
// 某個範圍四周朝內的牆面
export function wallsOf(F, cells) {
  const o = [];
  for (const c of cells) { const [x, z] = c.split(',').map(Number); for (const [k, s] of [[ek('h', x, z), 'b'], [ek('h', x, z + 1), 'a'], [ek('v', x, z), 'b'], [ek('v', x + 1, z), 'a']]) if (F.w[k]?.k === 'wall') o.push([k, s]); }
  return o;
}
export function spaces(S) {
  const list = [];
  S.floors.forEach((F, f) => {
    const enc = enclosed(F), seen = new Set(), inn = (k) => enc.has(k) || (F.t[k] && !isOut(F.t[k])), deck = (k) => !inn(k) && F.t[k] && (f > 0 || isDeck(F.t[k]));
    for (const [k, ok] of [['room', inn], ['deck', deck]]) for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) {
      const c = x + ',' + z; if (seen.has(c) || !ok(c)) continue;
      const cells = new Set([c]), q = [[x, z]];
      while (q.length) {
        const [a, b] = q.pop();
        for (const [i, j, w] of [[a + 1, b, isWall(F, 'v', a + 1, b)], [a - 1, b, isWall(F, 'v', a, b)], [a, b + 1, isWall(F, 'h', a, b + 1)], [a, b - 1, isWall(F, 'h', a, b)]]) { const n = i + ',' + j; if (!w && inLot(i, j) && !cells.has(n) && ok(n)) { cells.add(n); q.push([i, j]); } }
      }
      cells.forEach((n) => seen.add(n)); list.push(describe(F, f, k, cells));
    }
  });
  list.sort((a, b) => a.f - b.f || ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || b.cells.size - a.cells.size);
  const n = {}; for (const s of list) { const q = s.f + s.name; n[q] = (n[q] || 0) + 1; if (n[q] > 1) s.name += ' ' + n[q]; } // 同一層同名才編號
  list.push({ k: 'yard', kind: 'yard', f: 0, name: KINDS.yard });
  return list;
}
function describe(F, f, k, cells) {
  const p = [...cells].map((c) => c.split(',').map(Number)), xs = p.map((c) => c[0]), zs = p.map((c) => c[1]);
  const mx = xs.reduce((a, b) => a + b, 0) / p.length, mz = zs.reduce((a, b) => a + b, 0) / p.length, far = (c) => Math.hypot(c[0] - mx, c[1] - mz);
  const at = p.reduce((a, b) => (far(b) < far(a) - 0.01 ? b : a)), s = { k, f, cells, c: at.join(','), x0: Math.min(...xs), z0: Math.min(...zs), x1: Math.max(...xs) + 1, z1: Math.max(...zs) + 1 };
  const own = Object.keys(F.n || {}).find((c) => cells.has(c)); if (own) s.own = F.n[own];
  let kind = k; const v = {}, inside = F.i.filter((i) => cells.has(cellOf(i)));
  for (const i of inside) for (const h in HINTS) if (HINTS[h][i.t]) v[h] = (v[h] || 0) + HINTS[h][i.t];
  if (k === 'room') { let top = 1.9; for (const h in HINTS) if (v[h] > top) { top = v[h]; kind = h; } if (kind === 'room' && inside.some((i) => ITEMS[i.t].stair)) kind = 'stair'; if (kind === 'bed' && v.kids > 4) kind = 'kids'; }
  const suite = k === 'room' && v.bed >= 6 && (kind === 'kitchen' || kind === 'living'); if (suite) kind = 'bed';
  s.name = s.own || (suite ? '套房' : k === 'deck' && !f ? '露台' : KINDS[kind]);
  if (s.own && k === 'room') kind = NAMED.find(([re]) => re.test(s.own))?.[1] || kind;
  s.kind = kind; return s;
}
export function nameSpace(F, s, name) { for (const c in F.n || {}) if (s.cells.has(c)) delete F.n[c]; if (name) (F.n ||= {})[s.c] = name; }

export function footprint(it, pad = 0) {
  const d = ITEMS[it.t], a = it.r * Math.PI / 4;
  return (x, z) => {
    const dx = x - it.x, dz = z - it.z, c = Math.cos(a), s = Math.sin(a);
    return Math.abs(dx * c - dz * s) <= d.w / 2 + pad && Math.abs(dx * s + dz * c) <= d.d / 2 + pad;
  };
}
export function stairHoles(S, f) {
  const o = new Set();
  if (f > 0) for (const it of S.floors[f - 1].i) if (ITEMS[it.t]?.stair) { const hit = footprint(it); for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) if (hit(x + 0.5, z + 0.5)) o.add(x + ',' + z); }
  return o;
}
export const tileTop = (S, f, x, z) => { const t = S.floors[f].t[Math.floor(x) + ',' + Math.floor(z)]; return !t ? (f ? 0.08 : 0) : isOut(t) && f === 0 ? 0.03 : 0.08; };
export function itemY(S, f, it) {
  const d = ITEMS[it.t];
  if (d.wall != null) return f * H + d.wall + (it.y || 0);
  if (d.hang) return f * H + d.hang + (it.y || 0);
  let top = 0;
  if (d.small) for (const o of S.floors[f].i) { const od = ITEMS[o.t]; if (o !== it && od?.top && od.top > top && footprint(o)(it.x, it.z)) top = od.top; }
  return f * H + tileTop(S, f, it.x, it.z) + top + (d.flat ? 0.002 : 0);
}
export function riders(F, it) {
  if (!ITEMS[it.t].top) return [];
  const hit = footprint(it);
  return F.i.filter((o) => o !== it && ITEMS[o.t]?.small && hit(o.x, o.z));
}
// 掛牆物件對齊牆面
export function attach(it, k, side, along) {
  const e = pe(k), s = side === 'b' ? 1 : -1, off = s * (T / 2 + 0.004);
  if (e.o === 'h') { it.x = along; it.z = e.z + off; it.r = s > 0 ? 0 : 4; } else { it.z = along; it.x = e.x + off; it.r = s > 0 ? 2 : 6; }
  it.e = k; it.s = side;
}
export function cleanup(S) {
  for (const F of S.floors) F.i = F.i.filter((it) => ITEMS[it.t] && (ITEMS[it.t].wall == null || F.w[it.e]?.k === 'wall'));
}
export const defaultFloor = (id) => id + '|' + FLOORS[id].c;

export function sanitize(o) {
  if (!o || !Array.isArray(o.floors) || !o.floors.length) return null;
  const S = newHouse(String(o.name || '我的房子').slice(0, 20));
  const fin = (s) => typeof s === 'string' && /^\w+\|#[0-9a-f]{6}$/i.test(s);
  const hex = (s) => /^#[0-9a-f]{6}$/i.test(s);
  S.floors = o.floors.slice(0, MAXF).map((f) => {
    const F = newFloor();
    for (const k in f.t || {}) { const [x, z] = k.split(',').map(Number); if (inLot(x, z) && fin(f.t[k])) F.t[x + ',' + z] = f.t[k]; }
    for (const k in f.w || {}) { const e = pe(k), w = f.w[k]; if ((e.o === 'h' || e.o === 'v') && edgeOk(e.o, e.x, e.z) && RAILS[w.k] && fin(w.a) && fin(w.b)) { F.w[ek(e.o, e.x, e.z)] = { k: w.k, a: w.a, b: w.b, ...(w.o ? { o: String(w.o), oc: hex(w.oc) ? w.oc : '#f7f3ec' } : {}), ...(w.p ? { p: 1 } : {}) }; } }
    for (const k in f.n || {}) { const [x, z] = k.split(',').map(Number), n = String(f.n[k]).trim().slice(0, 8); if (inLot(x, z) && n) (F.n ||= {})[x + ',' + z] = n; }
    F.i = (f.i || []).filter((i) => ITEMS[i.t] && isFinite(i.x) && isFinite(i.z)).map((i) => ({ id: nid(), t: i.t, x: +i.x, z: +i.z, r: (i.r | 0) & 7, c: hex(i.c) ? i.c : ITEMS[i.t].c, ...(i.v > 0 && ITEMS[i.t].v[i.v] ? { v: +i.v } : {}), ...(i.y ? { y: +i.y } : {}), ...(i.e ? { e: String(i.e), s: i.s === 'a' ? 'a' : 'b' } : {}) }));
    return F;
  });
  Object.assign(S.roof, { s: o.roof?.s || 'hip', p: o.roof?.p || 'shingle', c: hex(o.roof?.c) ? o.roof.c : '#c98f8a', ch: o.roof?.ch ? 1 : 0 });
  S.ground = o.ground || 'grass';
  cleanup(S);
  return S;
}
