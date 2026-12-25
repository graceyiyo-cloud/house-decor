// 單獨裝潢一間時，替新家具找合適的位置：
// 靠牆的貼牆、椅子圍著桌子、小物放上桌面、牆飾對準下方的家具
import { ITEMS } from './items.js';
import { OPENINGS } from './openings.js';
import { attach, cellOf, ek, nid, pe, riders, stairHoles } from './model.js';

const set = (s) => new Set(s.split(' '));
// 放在房間中間的，其餘一律背貼牆
const MID = set('coffee coffee2 egg pouf rug rug2 island dine round chair stool ochair easel dog teepee blocks horse teddy petbed gift snowman pillar parasol swing slide fount pool camp gtent car bike');
const CORNER = set('plant fig lamp xmas cattree topiary slamp fridge ward shelf');
const TALL = set('ward shelf fridge bunk canopy xmas'), PET = set('cat bunny pumpkin');
const SOFA = ['sofa3', 'sofa2', 'sofaL', 'sofa1'], BED = ['bed2', 'canopy', 'bed1'];
// 圍著誰擺：[左右, 前後, 轉向]，以對方的正面為準
const ROUND = {
  chair: { dine: [[-0.4, 0.62, 4], [0.4, 0.62, 4], [-0.4, -0.62, 0], [0.4, -0.62, 0], [-1.04, 0, 2], [1.04, 0, 6]], round: [[0, 0.76, 4], [0, -0.76, 0], [-0.76, 0, 2], [0.76, 0, 6]] },
  stool: { island: [[-0.45, 0.69, 4], [0.45, 0.69, 4], [0, 0.69, 4]] },
  ochair: { desk: [[0, 0.62, 4]], pc: [[0, 0.68, 4]] },
  pouf: { coffee2: [[0, 0.75, 4], [-1, 0, 2], [1, 0, 6]], coffee: [[0, 0.86, 4], [-0.86, 0, 2], [0.86, 0, 6]] },
};
const FRONT = { coffee: SOFA, coffee2: SOFA, rug: [...SOFA, ...BED], rug2: [...SOFA, ...BED] };
// 牆飾對準下方的家具；電視對著沙發
const ABOVE = { hood: ['stove'], cup: ['sink', 'counter', 'stove', 'oven'], mirror: ['basin', 'dresser', 'drawer'], wshelf: ['desk', 'pc'], towel: ['tub', 'wash'], paint1: [...BED, ...SOFA, 'drawer'], paint2: [...SOFA, ...BED], photo: [...SOFA, 'drawer', 'lowshelf'], garland: ['bunk', 'crib', ...BED] };
const OPPOSITE = { tv: SOFA, fire: SOFA, sofa2: ['tv', 'fire'], sofa3: ['tv', 'fire'], sofaL: ['tv', 'fire'] };

export const boxOf = (i) => { const d = ITEMS[i.t], a = i.r * Math.PI / 4, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), hx = (d.w * c + d.d * s) / 2, hz = (d.w * s + d.d * c) / 2; return [i.x - hx, i.z - hz, i.x + hx, i.z + hz]; };
const over = (a, b, g = 0.02) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > g && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > g;
const solid = (i) => { const d = ITEMS[i.t]; return !d.flat && !d.hang && d.wall == null && !d.small; };
const FACE = { hb: 0, ha: 4, vb: 2, va: 6 };

// 房間四周的牆，連成一段一段：o 方向、at 位置、s 朝內的那一面、a–b 範圍
export function runsOf(F, cells, rails) {
  const m = new Map();
  for (const c of cells) {
    const [x, z] = c.split(',').map(Number);
    for (const [o, i, j, s, n] of [['h', x, z, 'b', [x, z - 1]], ['h', x, z + 1, 'a', [x, z + 1]], ['v', x, z, 'b', [x - 1, z]], ['v', x + 1, z, 'a', [x + 1, z]]]) {
      const w = F.w[ek(o, i, j)]; if (!w || (w.k !== 'wall' && !(rails && !cells.has(n.join())))) continue;
      const k = o + s + (o === 'h' ? j : i); (m.get(k) || m.set(k, []).get(k)).push(o === 'h' ? i : j);
    }
  }
  const out = [];
  for (const [k, v] of m) { v.sort((a, b) => a - b); let r; for (const p of v) if (r && p === r.b) r.b++; else out.push((r = { o: k[0], s: k[1], at: +k.slice(2), a: p, b: p + 1 })); }
  return out;
}
export const runAt = (F, cells, k, s) => { const e = pe(k), h = e.o === 'h'; return runsOf(F, cells).find((r) => r.o === e.o && r.s === s && r.at === (h ? e.z : e.x) && (h ? e.x : e.z) >= r.a && (h ? e.x : e.z) < r.b); };
export const runKeys = (r) => Array.from({ length: r.b - r.a }, (_, i) => (r.o === 'h' ? ek('h', r.a + i, r.at) : ek('v', r.at, r.a + i)));
const spot = (r, p, q) => { const g = r.s === 'b' ? q : -q; return r.o === 'h' ? { x: p, z: r.at + g } : { x: r.at + g, z: p }; };
const along = (r, i) => (r.o === 'h' ? i.x : i.z);
const depth = (r, i) => Math.abs((r.o === 'h' ? i.z : i.x) - r.at);

// dir：鏡頭在房間的哪一側（x、z 正負），被降低的牆盡量不放
export function place(S, room, t, dir) {
  const F = S.floors[room.f], d = ITEMS[t], it = { id: nid(), t, x: 0, z: 0, r: 0, c: d.c }, deck = room.k === 'deck';
  const holes = stairHoles(S, room.f), here = F.i.filter((i) => room.cells.has(cellOf(i))), solids = here.filter(solid);
  const runs = runsOf(F, room.cells, deck), near = (r) => ((r.o === 'h' ? dir.z : dir.x) > 0) === (r.s === 'a');
  const mid = [...room.cells].reduce((m, c) => { const [x, z] = c.split(',').map(Number); return [m[0] + (x + 0.5) / room.cells.size, m[1] + (z + 0.5) / room.cells.size]; }, [0, 0]);
  const holesOn = runs.map((r) => runKeys(r).flatMap((k, i) => { const w = F.w[k]; if (!w.o) return []; const D = OPENINGS[w.o]; return [{ g: D.g, a: r.a + i + D.r[0], b: r.a + i + D.r[1], y: D.r }]; }));
  const doors = runs.flatMap((r, i) => holesOn[i].filter((h) => h.g === 'door').map((h) => { const p = spot(r, h.a, 0), q = spot(r, h.b, 0.65); return [Math.min(p.x, q.x), Math.min(p.z, q.z), Math.max(p.x, q.x), Math.max(p.z, q.z)]; }));
  const inside = (b, m = deck ? 0 : 0.05) => { const nx = Math.ceil((b[2] - b[0] + 2 * m) / 0.8), nz = Math.ceil((b[3] - b[1] + 2 * m) / 0.8); for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const c = Math.floor(b[0] - m + (b[2] - b[0] + 2 * m) * i / nx) + ',' + Math.floor(b[1] - m + (b[3] - b[1] + 2 * m) * j / nz); if (!room.cells.has(c) || holes.has(c)) return false; } return true; };
  let best = null, bs = 1e9; const list = [];
  const offer = (x, z, r, s) => { if (s < bs) list.push([s, x, z, r]); };
  const settle = (ok) => { list.sort((a, b) => a[0] - b[0]); for (const [s, x, z, r] of list) { if (s >= bs) break; Object.assign(it, { x, z, r }); if (ok(boxOf(it))) { bs = s; best = [x, z, r]; break; } } list.length = 0; };
  const clear = (tuck) => (b) => inside(b) && !solids.some((o) => o !== tuck && over(b, boxOf(o))) && (tuck || !doors.some((z) => over(b, z)));
  const round = (o, dx, dz) => { const a = o.r * Math.PI / 4; return [o.x + dx * Math.cos(a) + dz * Math.sin(a), o.z - dx * Math.sin(a) + dz * Math.cos(a)]; };

  if (d.wall != null) {
    const hung = here.filter((i) => i.e); let win = null;
    runs.forEach((r, n) => {
      const c = (r.a + r.b) / 2, face = FACE[r.o + r.s], hs = here.filter((i) => ABOVE[t]?.includes(i.t) && i.r === face && depth(r, i) < 1.3), same = hung.filter((i) => i.r === face && depth(r, i) < 0.1);
      const ps = [...hs.map((i) => [along(r, i), -6]), ...(t === 'curtain' ? holesOn[n].filter((h) => h.g === 'win').map((h) => [(h.a + h.b) / 2, -6]) : [])];
      for (let p = r.a + 0.08 + d.w / 2; p <= r.b - 0.08 - d.w / 2 + 1e-6; p += 0.125) ps.push([p, 0]);
      for (const [p, bonus] of ps) {
        const a = p - d.w / 2, b = p + d.w / 2; if (a < r.a + 0.03 || b > r.b - 0.03) continue;
        if (t !== 'curtain' && holesOn[n].some((h) => h.b > a && h.a < b && h.y[3] > d.wall - 0.1 && h.y[2] < d.wall + 0.55)) continue;
        if (same.some((i) => Math.abs(along(r, i) - p) < (ITEMS[i.t].w + d.w) / 2 && (t === 'curtain' ? i.t === 'curtain' : i.t !== 'curtain' && Math.abs(ITEMS[i.t].wall - d.wall) < 0.6))) continue;
        if (d.wall < 2 && solids.some((i) => TALL.has(i.t) && depth(r, i) < 0.6 && Math.abs(along(r, i) - p) < ((i.r % 4 ? ITEMS[i.t].d : ITEMS[i.t].w) + d.w) / 2)) continue;
        const s = bonus + (near(r) ? 5 : 0) + Math.abs(p - c) * 0.3; if (s < bs) { bs = s; win = [r, p]; }
      }
    });
    const [r, p] = win || [runs.find((q) => !near(q)) || runs[0]]; if (!r) return null;
    const at = p ?? (r.a + r.b) / 2; attach(it, r.o === 'h' ? ek('h', Math.min(r.b - 1, Math.floor(at)), r.at) : ek('v', r.at, Math.min(r.b - 1, Math.floor(at))), r.s, at);
    return { it, ok: !!win };
  }
  if (d.small && !PET.has(t)) {
    for (const o of here) if (ITEMS[o.t].top) { const q = ITEMS[o.t], on = riders(F, o); for (const u of [0, -0.3, 0.3, -0.15, 0.15]) for (const v of q.d > 0.7 ? [0, 0.22, -0.22] : [0]) { const [x, z] = round(o, u * q.w, v), b = [x - d.w / 2, z - d.d / 2, x + d.w / 2, z + d.d / 2]; if (!on.some((i) => over(b, boxOf(i), 0)) && Math.abs(u * q.w) + d.w / 2 <= q.w / 2 + 0.02) offer(x, z, o.r, Math.hypot(o.x - mid[0], o.z - mid[1]) + on.length * 1.5 + Math.abs(u) + Math.abs(v)); } }
    settle(() => true);
  }
  if (d.hang) {
    for (const o of here) if (['dine', 'round', 'island', 'coffee', 'coffee2'].includes(o.t)) offer(o.x, o.z, 0, o.t.startsWith('coffee') ? 1 : 0);
    for (const u of [0, -1.2, 1.2]) for (const v of [0, -1.2, 1.2]) offer(mid[0] + u, mid[1] + v, 0, 2 + Math.abs(u) + Math.abs(v));
    settle((b) => inside(b) && !here.some((o) => ITEMS[o.t].hang && over(b, boxOf(o))));
  } else if (!best) {
    for (const o of solids) for (const [dx, dz, r] of ROUND[t]?.[o.t] || []) { const [x, z] = round(o, dx, dz); offer(x, z, (o.r + r) % 8, -9 + Math.hypot(o.x - mid[0], o.z - mid[1]) * 0.1); settle(clear(o)); }
    for (const o of here) if (FRONT[t]?.includes(o.t)) { const [x, z] = round(o, 0, d.flat ? (BED.includes(o.t) ? 0.7 : ITEMS[o.t].d / 2 + d.d / 2 - 0.25) : ITEMS[o.t].d / 2 + 0.35 + d.d / 2); offer(x, z, o.r, -8); }
    if (!MID.has(t) && !d.small) runs.forEach((r, n) => {
      const face = FACE[r.o + r.s], q = (deck ? 0.1 : 0.08) + d.d / 2, c = (r.a + r.b) / 2, m = deck ? 0.06 : 0.08, side = solids.filter((i) => i.r === face && depth(r, i) < ITEMS[i.t].d / 2 + 0.2), opp = solids.filter((i) => OPPOSITE[t]?.includes(i.t) && i.r === (face + 4) % 8);
      const ps = [...opp.map((i) => along(r, i)), ...side.flatMap((i) => [-1, 1].map((g) => along(r, i) + g * (ITEMS[i.t].w + d.w) / 2))];
      for (let p = r.a + m + d.w / 2; p <= r.b - m - d.w / 2 + 1e-6; p += 0.125) ps.push(p); ps.push(r.b - m - d.w / 2);
      for (const p of ps) {
        const { x, z } = spot(r, p, q), beside = side.some((i) => ITEMS[i.t].g === d.g && Math.abs(Math.abs(along(r, i) - p) - (ITEMS[i.t].w + d.w) / 2) < 0.03), faced = opp.some((i) => Math.abs(along(r, i) - p) < 0.4);
        const window = TALL.has(t) && holesOn[n].some((h) => h.g === 'win' && h.b > p - d.w / 2 && h.a < p + d.w / 2);
        offer(x, z, face, (near(r) ? 5 : 0) + (CORNER.has(t) ? Math.min(p - d.w / 2 - r.a, r.b - p - d.w / 2) : Math.abs(p - c)) * 0.5 - (beside ? 3 : 0) - (faced ? 4 : 0) + (window ? 4 : 0));
      }
    });
    const look = Math.abs(dir.x) > Math.abs(dir.z) ? (dir.x > 0 ? 2 : 6) : dir.z > 0 ? 0 : 4;
    for (let x = room.x0 + 0.25; x < room.x1; x += 0.25) for (let z = room.z0 + 0.25; z < room.z1; z += 0.25) for (const r of d.w === d.d ? [look] : [look, (look + 2) % 8]) offer(x, z, r, 12 + Math.hypot(x - mid[0], z - mid[1]) + (r === look ? 0 : 0.1));
    settle(d.flat ? (b) => inside(b) && !here.some((o) => ITEMS[o.t].flat && over(b, boxOf(o), 0.5)) : clear());
  }
  const [x, z, r] = best || [mid[0], mid[1], 0]; Object.assign(it, { x, z, r });
  if (!best && !room.cells.has(cellOf(it))) { const [i, j] = room.c.split(',').map(Number); it.x = i + 0.5; it.z = j + 0.5; }
  return { it, ok: !!best };
}

// 拖曳、旋轉後留在房間裡，靠近牆就貼齊
export function keepIn(room, it) {
  const b = boxOf(it), m = room.k === 'deck' ? 0.02 : 0.08, hx = (b[2] - b[0]) / 2 + m, hz = (b[3] - b[1]) / 2 + m, fit = (v, a, c, h) => (c - a < 2 * h ? (a + c) / 2 : Math.min(c - h, Math.max(a + h, v)));
  it.x = fit(it.x, room.x0, room.x1, hx); it.z = fit(it.z, room.z0, room.z1, hz);
}
