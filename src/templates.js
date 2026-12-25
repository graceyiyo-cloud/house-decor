import { newHouse, newFloor, room, balcony, setOpening, addWalls, paint, attach, nid, removeEdge, cleanup, enclosed, pe } from './model.js';
import { ITEMS } from './items.js';
import { OPENINGS } from './openings.js';

const R = (x0, z0, x1, z1) => ({ x0, z0, x1, z1 });
const kit = (F) => ({
  put: (t, x, z, r = 0, c) => F.i.push({ id: nid(), t, x, z, r, c: c || ITEMS[t].c }),
  hang: (t, k, side, along, c) => { const it = { id: nid(), t, x: 0, z: 0, r: 0, c: c || ITEMS[t].c }; attach(it, k, side, along); F.i.push(it); },
  open: (k, t, c) => setOpening(F, k, t, OPENINGS[t].len, c || OPENINGS[t].c),
  tiles: (r, fin) => { for (let x = r.x0; x < r.x1; x++) for (let z = r.z0; z < r.z1; z++) F.t[x + ',' + z] = fin; },
  line: (keys, kind) => addWalls(F, keys, kind),
});
const hs = (x0, x1, z) => Array.from({ length: x1 - x0 }, (_, i) => `h,${x0 + i},${z}`);
const vs = (z0, z1, x) => Array.from({ length: z1 - z0 }, (_, i) => `v,${x},${z0 + i}`);

// 一間房：座標以左上角為原點。n s w e 背貼牆擺放，at 自由擺放，art 掛牆，hole 開門窗
function spot(F, [x0, z0, x1, z1]) {
  const k = kit(F), off = (t) => 0.08 + ITEMS[t].d / 2, edge = (d, i) => (d === 'n' ? `h,${x0 + i},${z0}` : d === 's' ? `h,${x0 + i},${z1}` : `v,${d === 'w' ? x0 : x1},${z0 + i}`);
  const o = {
    at: (t, x, z, r = 0, c) => { k.put(t, x0 + x, z0 + z, r, c); return o; },
    n: (t, x, c) => o.at(t, x, off(t), 0, c), s: (t, x, c) => o.at(t, x, z1 - z0 - off(t), 4, c),
    w: (t, z, c) => o.at(t, off(t), z, 2, c), e: (t, z, c) => o.at(t, x1 - x0 - off(t), z, 6, c),
    art: (d, t, a, c) => { k.hang(t, edge(d, Math.floor(a)), 'nw'.includes(d) ? 'b' : 'a', ('ns'.includes(d) ? x0 : z0) + a, c); return o; },
    hole: (d, i, t, c) => { if (!k.open(edge(d, i), t, c)) console.warn('門窗放不下', d, i, t); return o; },
  };
  return o;
}
const named = (F, r, n) => { (F.n ||= {})[r[0] + ',' + r[1]] = n; return spot(F, r); };
const space = (F, n, r, floor, wall) => { room(F, R(...r), floor, wall); return named(F, r, n); };
const deck = (F, n, r, rail, fin) => { balcony(F, R(...r), rail, fin); return named(F, r, n); };
// 外牆：沒有圍起來的那一側都換成同一種
const skin = (F, fin) => { const enc = enclosed(F); for (const k in F.w) { const w = F.w[k], e = pe(k); if (w.k !== 'wall') continue; if (!enc.has(e.x + ',' + e.z)) w.b = fin; if (!enc.has(e.o === 'h' ? e.x + ',' + (e.z - 1) : e.x - 1 + ',' + e.z)) w.a = fin; } };
// 圍籬：前面 gap 那幾格留出口
const yard = (F, [x0, z0, x1, z1], kind, gap) => addWalls(F, [...hs(x0, x1, z0), ...hs(x0, x1, z1).filter((k) => !gap.includes(pe(k).x)), ...vs(z0, z1, x0), ...vs(z0, z1, x1)], kind);

function studio() {
  const S = newHouse('小套房'), F = S.floors[0], W = '#dcc09a', C = '#f7f3ec', G = '#a9bba0'; S.roof = { s: 'gx', p: 'metal', c: '#a3b09c', ch: 0 }; S.ground = 'meadow';
  space(F, '套房', [6, 4, 11, 11], 'plank|#dcc09a', 'paint|#f4ecdf')
    .hole('n', 2, 'arch').n('bed2', 1.15, '#e6d8c3').n('night', 2.3, W).at('tlamp', 2.3, 0.3, 0, G).n('ward', 4.1, C).art('n', 'paint1', 1.15, W)
    .e('sink', 2.65, '#cdb59a').e('stove', 3.65, '#cdb59a').e('fridge', 4.62, C).art('e', 'cup', 2.65, '#cdb59a').art('e', 'hood', 3.65)
    .hole('w', 3, 'wide').w('sofa2', 4, '#cdb59a').at('rug', 1.95, 4, 2, C).at('coffee', 1.85, 4, 0, W).at('tea', 1.85, 4, 0, G).at('pouf', 2.95, 4.75, 5, G).at('cat', 2.75, 3.2, 7)
    .w('desk', 6.1, W).at('laptop', 0.42, 6.3, 2).at('ochair', 1.12, 6.1, 6, G).art('w', 'wshelf', 6.1, W).at('fig', 4.55, 6.5, 0, C).at('pend2', 2.6, 3)
    .hole('e', 5, 'doorg', '#b98f68').hole('s', 2, 'door', '#b98f68').hole('s', 0, 'grid', '#b98f68').hole('s', 4, 'grid', '#b98f68');
  space(F, '浴室', [11, 4, 13, 7], 'tile|#ddd2c3', 'tile|#efe8dc')
    .hole('n', 0, 'strip', '#b98f68').at('shower', 0.56, 0.56).n('toilet', 1.55).e('basin', 1.55, W).art('e', 'mirror', 1.55, W).e('wash', 2.5).art('w', 'towel', 2.5, G).hole('w', 1, 'doorw', W);
  deck(F, '陽台', [11, 7, 13, 11], 'rail', 'deck|#c9a985').at('lounge', 1.45, 1.15, 0, G).at('topiary', 0.42, 0.45).at('bedf', 1, 3.65);
  skin(F, 'siding|#f3ead9');
  const a = kit(F); a.tiles(R(8, 11, 9, 18), 'paving|#d8d2c6'); yard(F, [3, 2, 16, 18], 'fence', [8]);
  a.put('tree', 4.4, 5); a.put('cherry', 4.6, 14.8); a.put('bush', 5.2, 11.6); a.put('lav', 7.1, 11.55); a.put('tulip', 9.8, 11.55); a.put('daisy', 10.2, 16.6); a.put('bike', 14.6, 12.8, 1); a.put('slamp', 7.4, 14.6); a.put('mail', 9.5, 17.3); a.put('apple', 14.2, 15.6);
  cleanup(S); return S;
}

function oneBed() {
  const S = newHouse('一房一廳'), F = S.floors[0], W = '#dcc3a8', C = '#f7f3ec', P = '#e3bdb8'; S.roof = { s: 'steep', p: 'shingle', c: '#98a0ad', ch: 0 };
  space(F, '客廳', [5, 4, 10, 11], 'herring|#d5b591', 'panel|#f6efe7')
    .hole('n', 3, 'arch').n('fridge', 0.5, '#ecdfda').n('sink', 1.42, C).n('stove', 2.42, C).n('counter', 3.42, C).art('n', 'cup', 1.42, C).art('n', 'hood', 2.42).at('cake', 3.45, 0.38).at('plant', 4.5, 0.5, 0, P)
    .at('round', 1.5, 2.45).at('vase', 1.5, 2.45, 0, P).at('chair', 0.75, 2.45, 2, P).at('chair', 2.25, 2.45, 6, P).at('chair', 1.5, 3.18, 4, P).at('pend', 1.5, 2.45)
    .hole('w', 4, 'wide').art('w', 'curtain', 5, '#ecd0cb').w('sofa3', 5, P).at('rug', 1.95, 5, 2, '#f0e2da').at('coffee2', 1.9, 5, 2, W).at('tea', 1.9, 4.8, 2, P).at('lamp', 0.4, 3.5).at('pouf', 2, 6.5, 4, '#bdb2cb')
    .hole('e', 2, 'doorw', C).e('tv', 3.95, C).hole('e', 5, 'doorw', C).art('e', 'photo', 6.5, '#cfa85a').art('n', 'clock', 4.5, '#cfa85a')
    .hole('s', 3, 'doora', '#c98f8a').hole('s', 0, 'arch').hole('s', 1, 'arch').hole('s', 4, 'arch');
  space(F, '臥室', [10, 4, 14, 8], 'herring|#d5b591', 'flower|#f2ded9')
    .hole('n', 0, 'arch').hole('n', 3, 'arch').n('canopy', 2, P).n('night', 0.82, C).n('night', 3.18, C).at('tlamp', 0.82, 0.3, 0, P).at('books', 3.18, 0.3)
    .e('ward', 1.42, C).e('dresser', 2.85, C).at('rug2', 1.85, 2.9, 0, '#ecd0cb').at('bunny', 1.35, 2.85, 1).art('w', 'paint1', 1.1, '#cfa85a').hole('s', 2, 'doorg', C);
  space(F, '浴室', [10, 8, 12, 11], 'checker|#f0e4e1', 'tile|#f3e4e0')
    .n('tub', 1).e('toilet', 1.4).e('basin', 2.3, P).art('e', 'mirror', 2.3, '#cfa85a').art('w', 'towel', 2.5, P).hole('s', 0, 'round', C);
  deck(F, '陽台', [12, 8, 14, 11], 'iron', 'deck|#cbb197').at('bench', 1.62, 1.55, 6, C).at('topiary', 0.42, 2.55).at('lav', 1.35, 2.65);
  skin(F, 'paint|#f5e6e0');
  const a = kit(F); a.tiles(R(8, 11, 9, 18), 'redbrick|#d9b3a4'); yard(F, [3, 2, 17, 18], 'hedge', [8]);
  a.put('arch', 8.5, 14.6); a.put('topiary', 7.6, 11.5); a.put('topiary', 9.4, 11.5); a.put('fount', 12.8, 14.4); a.put('cherry', 5, 15.4); a.put('cherry', 15.6, 5.6); a.put('tulip', 6.3, 11.5); a.put('tulip', 5.4, 11.5, 0, '#ebd59b'); a.put('daisy', 7.2, 16.6); a.put('lav', 10.2, 16.8); a.put('slamp', 9.6, 16.4, 0, '#55534f'); a.put('parasol', 15, 16);
  cleanup(S); return S;
}

function twoBed() {
  const S = newHouse('兩房一廳'), F = S.floors[0], W = '#dcc3a0', C = '#f7f3ec', G = '#a9bba0'; S.roof = { s: 'gx', p: 'shingle', c: '#8b9d8c', ch: 0 };
  space(F, '廚房', [5, 3, 10, 6], 'checker|#dfe6d8', 'subway|#f7f3ec')
    .hole('n', 3, 'wide').n('fridge', 0.5, C).n('sink', 1.42).n('stove', 2.42).n('counter', 3.42).n('oven', 4.3).art('n', 'cup', 1.42).art('n', 'hood', 2.42).at('fruit', 3.35, 0.38).at('cactus', 4.3, 0.38)
    .at('island', 2, 1.95, 0, W).at('cake', 2.35, 1.95).at('stool', 1.55, 2.64, 4, G).at('stool', 2.45, 2.64, 4, G).hole('s', 3, 'passa', C);
  space(F, '客廳', [5, 6, 10, 12], 'plank|#dcc3a0', 'paint|#e7ece0')
    .n('tv', 1.3, W).at('fig', 2.62, 0.42, 0, C).at('rug', 1.5, 1.7, 0, C).at('coffee2', 1.5, 1.45, 0, '#cda780').at('tea', 1.5, 1.45).at('sofa3', 1.5, 2.75, 4, G).at('egg', 3.35, 1.8, 6, '#ebd59b')
    .at('dine', 1.75, 4.42, 0, '#cda780').at('vase', 1.75, 4.42).at('chair', 1.35, 3.84, 0, G).at('chair', 2.15, 3.84, 0, G).at('chair', 1.35, 5, 4, G).at('chair', 2.15, 5, 4, G).at('pend', 1.75, 4.42, 0, '#6f8a72').at('lamp', 0.4, 3.55)
    .hole('e', 0, 'doorw', W).art('e', 'clock', 1.5).hole('e', 2, 'doorw', W).art('e', 'photo', 3.5).hole('e', 4, 'doorw', W).art('e', 'paint1', 5.5)
    .hole('w', 1, 'wide').art('w', 'curtain', 2, G).hole('w', 4, 'grid').hole('s', 0, 'slide', C).hole('s', 3, 'doorg');
  space(F, '主臥', [10, 3, 14, 7], 'plank|#dcc3a0', 'panel|#e3e9db')
    .hole('n', 1, 'wide').art('n', 'curtain', 2, C).n('bed2', 2, G).n('night', 0.85, W).n('night', 3.15, W).at('tlamp', 0.85, 0.3, 0, C).at('books', 3.15, 0.3)
    .e('ward', 1.7, C).e('drawer', 3.1, W).at('record', 3.68, 3.1, 6).art('e', 'mirror', 3.1, W).art('w', 'paint2', 1.5).at('rug2', 1.9, 2.9, 0, '#eef1e8');
  space(F, '浴室', [10, 7, 14, 9], 'tile|#cfdacf', 'tile|#e6eee7')
    .n('wash', 0.45).n('basin', 1.27, W).art('n', 'mirror', 1.27, W).n('toilet', 1.98).n('tub', 3.05).art('n', 'towel', 3.05, G).hole('e', 0, 'strip', C);
  space(F, '兒童房', [10, 9, 14, 12], 'plank|#e6d2b3', 'check|#f7efda')
    .n('bunk', 3.36, '#ebd59b').n('desk', 1.8, W).at('globe', 1.45, 0.3).at('ochair', 1.8, 1.12, 4, '#a9c0cb').art('n', 'wshelf', 1.8, W).at('teddy', 0.5, 0.45).at('rug', 1.65, 2.1, 0, '#f0dfae').at('blocks', 1.3, 2.05).at('horse', 2.2, 2.2, 7).hole('s', 1, 'wide');
  deck(F, '門廊', [5, 12, 10, 14], 'rail', 'deck|#cdb08c').at('bench', 1, 1.6, 4).at('topiary', 2.45, 1.55).at('topiary', 4.55, 1.55); removeEdge(F, 'h,8,14');
  skin(F, 'siding|#dde5d5');
  const a = kit(F); a.tiles(R(8, 14, 9, 19), 'paving|#d8d2c6'); yard(F, [3, 1, 17, 19], 'fence', [8]);
  a.put('tree', 4, 4.4); a.put('pine', 15.7, 3.2); a.put('apple', 15.6, 14); a.put('bush', 10.8, 12.6); a.put('lav', 12.4, 12.5); a.put('sunf', 13.6, 12.5); a.put('veg', 12.4, 16.2); a.put('swing', 5.2, 16.6, 1); a.put('slamp', 9.5, 16); a.put('mail', 9.5, 18.3); a.put('tulip', 7.2, 14.5); a.put('laundry', 15.6, 8.6, 2);
  cleanup(S); return S;
}

function threeBed() {
  const S = newHouse('三房兩廳'), F = S.floors[0], W = '#cfae86', C = '#f7f3ec', O = '#e6d8c3', T = '#cdb59a'; S.roof = { s: 'gx', p: 'metal', c: '#ab9079', ch: 0 };
  space(F, '餐廚', [8, 3, 13, 7], 'plank|#cfae86', 'paint|#f2e9dc')
    .hole('n', 3, 'wide', W).n('fridge', 0.5, C).n('sink', 1.42, O).n('stove', 2.42, O).n('counter', 3.42, O).n('oven', 4.3, O).art('n', 'cup', 1.42, O).art('n', 'hood', 2.42).at('cactus', 3.4, 0.35)
    .at('dine', 2.3, 2.5, 0, W).at('fruit', 2.3, 2.5).at('chair', 1.85, 1.9, 0, T).at('chair', 2.75, 1.9, 0, T).at('chair', 1.85, 3.1, 4, T).at('chair', 2.75, 3.1, 4, T).at('pend2', 2.3, 2.5)
    .hole('w', 3, 'door', W).hole('e', 1, 'doorw', W).e('drawer', 3.3, O).at('vase', 4.7, 3.3, 0, '#a9bba0').hole('s', 2, 'passa', C);
  space(F, '客廳', [8, 7, 13, 12], 'plank|#cfae86', 'paint|#f2e9dc')
    .w('sofa3', 1.95, O).art('w', 'paint2', 1.95).at('rug', 2, 1.95, 2, C).at('coffee2', 1.9, 1.95, 2, '#b98f68').at('tea', 1.9, 1.7, 2).at('books', 1.9, 2.25, 2).at('lamp', 0.4, 0.45).at('fig', 0.45, 3.55, 0, C).at('pouf', 1.4, 4.1, 4, T)
    .e('tv', 1, W).hole('e', 2, 'doorw', W).hole('e', 3, 'slide', C).hole('w', 4, 'doorw', W).hole('s', 2, 'door', '#b98f68').hole('s', 0, 'wide', W).hole('s', 3, 'wide', W);
  space(F, '主臥', [4, 3, 8, 8], 'plank|#cfae86', 'paint|#ebdfce')
    .n('bed2', 2, C).n('night', 0.85, W).n('night', 3.15, W).at('tlamp', 0.85, 0.3, 0, T).at('books', 3.15, 0.3).art('n', 'paint2', 2, W).hole('w', 1, 'wide', W).art('w', 'curtain', 2, O)
    .e('ward', 1.55, O).w('dresser', 3.7, W).at('rug', 2, 3.05, 0, C).at('plant', 3.45, 4.48, 0, C);
  space(F, '兒童房', [4, 8, 8, 12], 'plank|#dcc3a0', 'dots|#f6eedd')
    .n('bunk', 0.68, '#a9c0cb').n('desk', 2.5, W).at('globe', 2.12, 0.3).at('ochair', 2.5, 1.12, 4, '#ebd59b').art('n', 'wshelf', 2.5, W).e('lowshelf', 1.9, W).at('bunny', 3.72, 1.6, 6).at('teepee', 0.74, 3.05).at('rug2', 2.2, 2.75, 0, '#ebd59b').at('blocks', 1.95, 2.6).at('horse', 2.75, 2.8, 7)
    .hole('w', 2, 'win', W).hole('s', 1, 'wide', W);
  space(F, '書房', [13, 6, 16, 10], 'plank|#b98f68', 'paint|#e7ddcd')
    .n('pc', 0.85, W).at('ochair', 0.85, 1.2, 4).art('n', 'wshelf', 0.85, '#b98f68').n('shelf', 2.3, '#b98f68').hole('e', 1, 'wide', W).e('lowshelf', 1.9, '#b98f68').at('globe', 2.75, 1.6).at('record', 2.75, 2.1, 6).at('rug2', 1.35, 2.6, 0, O).at('sofa1', 2.32, 3.05, 6).at('lamp', 2.68, 3.72);
  space(F, '浴室', [13, 3, 16, 6], 'tile|#ded3c4', 'tile|#f0e8dc')
    .hole('n', 0, 'strip', W).n('tub', 1).n('toilet', 2.4).e('basin', 1.55, W).art('e', 'mirror', 1.55, W).e('wash', 2.5).art('w', 'towel', 2.5, T);
  deck(F, '陽台', [13, 10, 16, 12], 'glass', 'deck|#b99878').at('lounge', 2.45, 1, 0, C).at('topiary', 1.35, 0.42).at('lav', 1.35, 1.65);
  skin(F, 'paint|#efe2d0');
  const a = kit(F); a.tiles(R(10, 12, 11, 19), 'paving|#d8d0c2'); yard(F, [2, 1, 18, 19], 'fence', [10]);
  a.put('tree', 3.4, 14.4); a.put('apple', 16.6, 14.6); a.put('bush', 5, 12.6); a.put('lav', 6.6, 12.5); a.put('bush', 8.6, 12.6); a.put('tulip', 11.8, 12.5); a.put('daisy', 12.4, 17.6); a.put('parasol', 7, 16.4, 0, O); a.put('car', 14.4, 16.6, 0, '#e6d8c3'); a.put('slamp', 9.4, 15.4); a.put('mail', 11.5, 18.2);
  cleanup(S); return S;
}

function washitsu() {
  const S = newHouse('日式平房'), F = S.floors[0], W = '#b98f68', D = '#8f6d52', C = '#f7f3ec', I = '#5f7688', M = '#6f8a72'; S.roof = { s: 'hip', p: 'clay', c: '#6d7985', ch: 0 };
  space(F, '廚房', [4, 3, 9, 6], 'plank|#b08a66', 'paint|#f6efe0')
    .hole('n', 3, 'win', W).n('fridge', 0.5, C).n('sink', 1.42, W).n('stove', 2.42, W).n('counter', 3.42, W).n('shelf', 4.42, W).art('n', 'cup', 1.42, W).art('n', 'hood', 2.42).at('cactus', 3.4, 0.35)
    .at('dine', 1.95, 1.9, 0, W).at('fruit', 1.95, 1.9).at('chair', 1.5, 2.5, 4, M).at('chair', 2.4, 2.5, 4, M).hole('e', 1, 'doorw', W).hole('s', 3, 'shoji', W);
  space(F, '客廳', [4, 6, 9, 11], 'tatami|#d3d3a8', 'paint|#f6efe0')
    .n('tv', 1.3, W).at('fig', 2.68, 0.42, 0, D).at('rug', 2.3, 2.5, 0, '#ece5cd').at('coffee2', 2.3, 2.5, 0, D).at('tea', 2.05, 2.5).at('fruit', 2.6, 2.5).at('pouf', 1.3, 2.5, 2, I).at('pouf', 3.3, 2.5, 6, I).at('pouf', 2.3, 3.3, 4, M).at('pend2', 2.3, 2.5)
    .hole('w', 2, 'round', D).w('drawer', 4.2, W).at('vase', 0.3, 4.2, 0, M).hole('e', 2, 'shoji', W).hole('s', 1, 'shoji', W).hole('s', 4, 'doorw', D);
  space(F, '臥室', [9, 6, 14, 11], 'tatami|#d3d3a8', 'paint|#f6efe0')
    .n('bed2', 1.55, I).art('n', 'paint1', 1.55, W).n('night', 2.68, W).at('tlamp', 2.68, 0.3, 0, C).hole('n', 3, 'shoji', W).e('ward', 1.6, W).hole('e', 3, 'wide', D).e('lowshelf', 3.7, W).at('globe', 4.75, 3.4).at('record', 4.75, 3.95, 6)
    .at('coffee', 2.6, 3.4, 0, D).at('tea', 2.6, 3.4, 0, I).at('pouf', 1.75, 3.4, 2, '#c98f8a').at('pouf', 3.45, 3.4, 6, '#c98f8a').hole('s', 1, 'shoji', W).hole('s', 3, 'wide', D);
  space(F, '浴室', [9, 3, 11, 6], 'tile|#c4c2bb', 'slat|#d3b08a')
    .hole('n', 0, 'strip', D).n('tub', 1, W).e('toilet', 1.4).e('basin', 2.3, D).art('e', 'mirror', 2.3, D).art('w', 'towel', 2.5, C);
  space(F, '茶室', [11, 3, 14, 6], 'tatami|#c9cf9f', 'paint|#ede6d2')
    .hole('n', 1, 'round', D).n('night', 0.4, D).at('vase', 0.4, 0.3, 0, I).at('topiary', 2.58, 0.42).at('coffee', 1.5, 1.55, 0, D).at('tea', 1.5, 1.55, 0, M).at('pouf', 0.68, 1.55, 2, M).at('pouf', 2.32, 1.55, 6, I).art('w', 'paint1', 1.6, D);
  kit(F).tiles(R(4, 11, 14, 13), 'deck|#b58d66'); named(F, [4, 11, 14, 13], '緣廊').at('bench', 9, 0.5, 0, D).at('topiary', 0.45, 0.45).at('cat', 5.2, 0.9, 1);
  skin(F, 'slat|#b9956f');
  const a = kit(F); a.tiles(R(8, 13, 9, 19), 'paving|#cfcac0'); a.tiles(R(10, 14, 16, 18), 'gravel|#dcd8ce'); a.tiles(R(4, 15, 7, 17), 'water|#9cc4cc'); yard(F, [2, 1, 17, 19], 'hedge', [8]);
  a.put('rock', 11.4, 15.2); a.put('rock', 12.5, 16.1, 3); a.put('rock', 14.6, 17); a.put('pine', 14.4, 15.2); a.put('rock', 7.1, 15.2, 2); a.put('rock', 3.9, 17, 1); a.put('tree', 3.4, 13, 0, '#cf9f7c'); a.put('cherry', 15.6, 11.6); a.put('pine', 3, 4); a.put('slamp', 9.6, 17.4, 0, '#8d8a83'); a.put('bush', 7.2, 17.8); a.put('bush', 15.4, 4);
  cleanup(S); return S;
}

function townhouse() {
  const S = newHouse('透天厝'); S.floors.push(newFloor(), newFloor()); S.roof = { s: 'flat', p: 'slab', c: '#e6dfd3', ch: 0 };
  const [A, B, C] = S.floors, W = '#b98f68', L = '#f7f3ec', T = '#cdb59a', K = '#55534f', WALL = 'paint|#f4eee3';
  space(A, '餐廚', [7, 3, 12, 8], 'tile|#e8e1d5', WALL)
    .at('stair', 0.5, 2.5, 0, W).n('fridge', 1.5, '#b9b7b2').n('sink', 2.4, T).n('stove', 3.4, T).n('counter', 4.4, T).art('n', 'cup', 2.4, T).art('n', 'hood', 3.4).hole('n', 4, 'win', K).at('cactus', 4.5, 0.35)
    .at('round', 3.1, 2.8).at('fruit', 3.1, 2.8).at('chair', 2.36, 2.8, 2, '#a9bba0').at('chair', 3.84, 2.8, 6, '#a9bba0').at('chair', 3.1, 2.06, 0, '#a9bba0').at('chair', 3.1, 3.54, 4, '#a9bba0').at('pend', 3.1, 2.8).hole('e', 2, 'grid', K).hole('s', 3, 'passa', L);
  space(A, '客廳', [7, 8, 12, 13], 'tile|#e8e1d5', WALL)
    .n('sofaL', 1.4, '#b9b7b2').art('n', 'paint2', 1.4, W).at('rug', 1.6, 2.55, 0, L).at('coffee', 1.15, 2.4, 0, W).at('tea', 1.15, 2.4).e('tv', 1.85, W).at('lamp', 0.36, 2.15).at('plant', 4.45, 3.5, 0, L)
    .hole('w', 3, 'wide', K).w('lowshelf', 4, W).at('globe', 0.26, 3.7).at('record', 0.26, 4.25, 2).hole('s', 2, 'double', W).hole('s', 0, 'grid', K).hole('s', 1, 'grid', K).hole('s', 4, 'grid', K);
  space(B, '樓梯間', [7, 3, 9, 8], 'plank|#cfb08b', WALL).at('stair', 0.5, 2.5, 0, W).hole('n', 1, 'win', K).hole('e', 1, 'doorw', W).art('e', 'paint1', 3.5, W).hole('s', 1, 'doorw', W).hole('w', 4, 'win', K);
  space(B, '浴室', [9, 3, 12, 6], 'tile|#cfd9dc', 'tile|#e9efef')
    .hole('n', 0, 'strip', K).n('tub', 1).n('toilet', 2.4).e('basin', 1.55, W).art('e', 'mirror', 1.55, W).e('wash', 2.5).art('w', 'towel', 2.4, '#a9c0cb');
  space(B, '更衣室', [9, 6, 12, 8], 'plank|#cfb08b', 'paint|#efe7db').n('ward', 0.8, '#e6d8c3').n('ward', 2.2, '#e6d8c3').e('dresser', 1.4, L).hole('s', 1, 'doorw', W);
  space(B, '主臥', [7, 8, 12, 13], 'plank|#cfb08b', 'paint|#e6e2d8')
    .hole('e', 2, 'wide', K).e('bed2', 2.5, '#5f7688').e('night', 1.38, W).e('night', 3.62, W).at('tlamp', 4.7, 1.38, 0, L).at('books', 4.7, 3.62, 6).w('tv', 2.5, W).at('rug', 2.35, 2.5, 2, L).at('plant', 0.5, 4.4, 0, L).at('lamp', 4.6, 4.5)
    .hole('s', 2, 'slide', K).hole('s', 0, 'tall').hole('s', 4, 'tall');
  deck(B, '陽台', [7, 13, 12, 15], 'glass', 'deck|#b99878').at('lounge', 4.45, 1, 0, L).at('bedf', 1.2, 1.65).at('topiary', 0.42, 0.42);
  space(C, '樓梯間', [7, 3, 9, 8], 'plank|#cfb08b', WALL).e('lowshelf', 1.5, W).at('cactus', 1.75, 1.2).at('globe', 1.75, 1.8).hole('n', 1, 'win', K).hole('e', 3, 'doorg', K).hole('s', 1, 'doorw', W); addWalls(C, vs(4, 7, 8), 'rail');
  space(C, '兒童房', [7, 8, 12, 13], 'plank|#dcc3a0', 'paint|#e4ecee')
    .n('bunk', 4.32, '#a9c0cb').n('desk', 2.9, '#dcc3a0').at('globe', 2.5, 0.3).at('ochair', 2.9, 1.12, 4, '#ebd59b').art('n', 'wshelf', 2.9, W).w('lowshelf', 2.1, '#dcc3a0').at('bunny', 0.28, 1.8, 2).art('w', 'paint2', 2.1)
    .at('rug2', 2.5, 2.9, 0, '#ebd59b').at('blocks', 2.2, 2.7).at('horse', 3.1, 3.1, 7).at('teepee', 0.9, 4).at('teddy', 4.4, 4.3, 7).hole('e', 2, 'wide', K).hole('s', 1, 'wide', K).hole('s', 3, 'wide', K);
  deck(C, '露台', [9, 3, 12, 8], 'glass', 'deck|#b99878').at('laundry', 1.5, 0.6).at('veg', 2.3, 2.3, 2).at('bbq', 2.5, 3.8, 6).at('bench', 1.5, 4.5, 4);
  skin(A, 'stone|#dcd5c8'); skin(B, 'paint|#f4eee3'); skin(C, 'paint|#f4eee3'); for (const F of [B, C]) for (const k of hs(7, 12, 13)) F.w[k].b = 'slat|#c39d78';
  const a = kit(A); a.tiles(R(7, 13, 12, 19), 'paving|#d3cec4'); yard(A, [4, 1, 15, 19], 'fence', [7, 8, 9, 10, 11]);
  a.put('car', 8.1, 16.9, 0, '#f7f3ec'); a.put('topiary', 11.5, 13.5); a.put('mail', 12.5, 18.2); a.put('tree', 5.4, 4); a.put('bush', 6.2, 12.4); a.put('lav', 6.2, 14.5, 2); a.put('cherry', 13.6, 15.4); a.put('tulip', 12.8, 13.6); a.put('slamp', 12.6, 16.8, 0, K); a.put('bike', 5.6, 16.6, 0); a.put('pine', 13.6, 4);
  cleanup(S); return S;
}

function family() {
  const S = newHouse('陽台小屋'); S.floors.push(newFloor()); S.roof.ch = 1;
  const A = S.floors[0], a = kit(A), B = S.floors[1], b = kit(B);
  room(A, R(6, 5, 11, 11)); room(A, R(11, 5, 14, 8), 'checker|#dbe2d8'); room(A, R(11, 8, 14, 11), 'tile|#a9c0cb');
  for (const [k, s] of [...hs(6, 11, 5).map((k) => [k, 'b']), ...hs(6, 14, 11).map((k) => [k, 'b']), ...vs(5, 11, 6).map((k) => [k, 'a']), ...vs(5, 11, 14).map((k) => [k, 'b']), ...hs(6, 14, 5).map((k) => [k, 'a'])]) A.w[k][s] = 'siding|#f7f3ec';
  paint(A, 'h,8,5', 'b', 'panel|#dde3d5', true); paint(A, 'h,12,5', 'b', 'subway|#f7f3ec', true); paint(A, 'h,12,8', 'b', 'tile|#dfe8ea', true);
  a.open('h,7,11', 'doora'); a.open('h,9,11', 'wide'); a.open('h,12,11', 'round'); a.open('v,6,9', 'grid'); a.open('v,14,6', 'fbox'); a.open('v,14,9', 'win'); a.open('h,7,5', 'grid');
  a.open('v,11,6', 'passa'); a.open('v,11,9', 'doorw');
  a.put('stair', 6.5, 7.5); a.put('rug', 9.2, 6.7); a.put('sofa2', 9.2, 5.55); a.put('coffee', 9.2, 6.8); a.put('tea', 9.2, 6.8); a.put('egg', 10.4, 8.55, 6); a.put('plant', 10.55, 5.45); a.put('lamp', 7.85, 5.4); a.put('cat', 8.3, 7.3, 1);
  a.hang('paint2', 'h,9,5', 'b', 9.2); a.put('round', 8.9, 9.5); a.put('vase', 8.9, 9.5); a.put('pend', 8.9, 9.5);
  a.put('chair', 8.9, 8.8); a.put('chair', 8.9, 10.2, 4); a.put('chair', 8.2, 9.5, 2); a.put('chair', 9.6, 9.5, 6);
  a.put('fridge', 11.5, 5.42); a.put('sink', 12.4, 5.39); a.put('stove', 13.4, 5.39); a.hang('cup', 'h,12,5', 'b', 12.4); a.hang('hood', 'h,13,5', 'b', 13.4); a.put('island', 12.7, 6.9); a.put('fruit', 12.4, 6.9); a.put('stool', 12.3, 7.6, 4); a.put('stool', 13.1, 7.6, 4);
  a.put('tub', 13.5, 9.85, 2); a.put('toilet', 11.55, 8.45); a.put('basin', 12.4, 8.35); a.hang('mirror', 'h,12,8', 'b', 12.4); a.put('rug2', 12.3, 9.8, 0, '#f7f3ec'); A.i.pop();
  room(B, R(6, 5, 11, 9), 'herring|#c39a72'); room(B, R(11, 5, 14, 9), 'plank|#e6d8c3');
  for (const [k, s] of [...hs(6, 14, 5).map((k) => [k, 'a']), ...hs(6, 14, 9).map((k) => [k, 'b']), ...vs(5, 9, 6).map((k) => [k, 'a']), ...vs(5, 9, 14).map((k) => [k, 'b'])]) B.w[k][s] = 'siding|#f7f3ec';
  paint(B, 'h,8,5', 'b', 'flower|#ecd6d2', true); paint(B, 'h,12,5', 'b', 'paint|#d5dfe2', true);
  balcony(B, R(6, 9, 14, 11));
  b.open('h,8,9', 'slide'); b.open('h,12,9', 'doorg'); b.open('v,11,7', 'door'); b.open('v,6,5', 'win'); b.open('h,9,5', 'wide'); b.open('v,14,6', 'arch'); b.open('h,12,5', 'arch');
  b.line(vs(6, 9, 7), 'rail');
  b.put('bed2', 9.25, 6.1); b.put('night', 8.1, 5.35); b.put('tlamp', 8.1, 5.35); b.put('night', 10.4, 5.35); b.put('books', 10.4, 5.35); b.put('rug2', 9.2, 7.6); b.put('pouf', 10.4, 8.45, 5);
  b.put('desk', 12.5, 5.5); b.put('laptop', 12.4, 5.5, 4); b.put('ochair', 12.5, 6.2, 4); b.put('shelf', 11.25, 6, 2); b.put('cattree', 13.5, 8.4, 6); b.put('dog', 12.5, 7.6, 1);
  b.put('lounge', 12.9, 10.1, 6); b.put('topiary', 6.5, 10.5); b.put('bench', 10.95, 9.5); b.put('bedf', 9.6, 10.65);
  a.tiles(R(7, 11, 8, 18), 'paving|#cfcac0');
  a.line([...hs(2, 7, 18), ...hs(8, 18, 18), ...vs(3, 18, 2), ...hs(2, 18, 3)], 'fence'); a.line(vs(3, 18, 18), 'hedge');
  a.put('cherry', 4, 14.5); a.put('tree', 16.2, 5); a.put('pine', 4, 4.8); a.put('bush', 5.2, 11.7); a.put('bush', 11.3, 11.7); a.put('lav', 9.3, 11.55); a.put('tulip', 10.2, 11.5); a.put('tulip', 5.9, 17.3); a.put('daisy', 9.3, 17.2);
  a.put('parasol', 13.6, 14.6); a.put('mail', 8.5, 17.4); a.put('slamp', 6.5, 13.6); a.put('swing', 4.3, 9, 2); a.put('veg', 16.2, 9.5, 2); a.put('fount', 10.6, 14.6); a.put('doghouse', 16.5, 16.5, 7);
  A.n = { '6,5': '客廳', '11,5': '廚房', '11,8': '浴室' }; B.n = { '6,5': '臥室', '11,5': '書房', '6,9': '陽台' };
  cleanup(S); return S;
}

function cottage() {
  const S = newHouse('森林平房'); S.roof = { s: 'gz', p: 'clay', c: '#6f8a72', ch: 1 }; S.ground = 'autumn';
  const F = S.floors[0], a = kit(F);
  room(F, R(7, 6, 13, 12), 'plank|#b98f68');
  for (const k of hs(7, 13, 6)) F.w[k].a = 'brick|#cdb59a'; for (const k of hs(7, 13, 12)) F.w[k].b = 'brick|#cdb59a'; for (const k of vs(6, 12, 7)) F.w[k].a = 'brick|#cdb59a'; for (const k of vs(6, 12, 13)) F.w[k].b = 'brick|#cdb59a';
  paint(F, 'h,8,6', 'b', 'check|#e6d8c3', true);
  a.open('h,9,12', 'double'); a.open('h,7,12', 'shut'); a.open('h,12,12', 'shut'); a.open('v,13,8', 'bay'); a.open('v,7,9', 'arch'); a.open('h,8,6', 'win');
  a.put('fire', 10.6, 6.3); a.put('rug2', 10.6, 8); a.put('sofa1', 9.1, 8, 2); a.put('sofa1', 12.1, 8, 6); a.put('bed1', 7.75, 7.2); a.put('shelf', 12.4, 6.3); a.put('dine', 9.9, 10.2); a.put('chair', 9.5, 9.6); a.put('chair', 10.3, 9.6); a.put('chair', 9.5, 10.8, 4); a.put('chair', 10.3, 10.8, 4); a.put('candle', 9.6, 10.2); a.put('cake', 10.2, 10.2); a.put('pend2', 9.9, 10.2); a.put('plant', 7.5, 11.4);
  a.tiles(R(8, 12, 12, 14), 'deck|#b99878'); a.tiles(R(9, 14, 11, 20), 'gravel|#d3cec4');
  a.put('camp', 5.2, 15.5); a.put('gtent', 3.6, 12.4, 1); a.put('pine', 4, 5); a.put('pine', 15.8, 5.5); a.put('pine', 16.8, 9); a.put('apple', 15.5, 14.8); a.put('sunf', 13.7, 12.6); a.put('bike', 13.6, 15, 1); a.put('slamp', 8.5, 15); a.put('rock', 12.2, 16.2);
  F.n = { '7,6': '小木屋', '8,12': '露台' };
  cleanup(S); return S;
}

// im：img/ 裡的縮圖檔名
export const TEMPLATES = [
  { im: 'studio', n: '小套房', d: '奶油木質', f: studio },
  { im: 'one', n: '一房一廳', d: '霧粉法式', f: oneBed },
  { im: 'two', n: '兩房一廳', d: '鼠尾草綠', f: twoBed },
  { im: 'three', n: '三房兩廳', d: '奶茶原木', f: threeBed },
  { im: 'wa', n: '日式平房', d: '榻榻米、緣廊', f: washitsu },
  { im: 'town', n: '透天厝', d: '三層樓、停車位', f: townhouse },
  { im: 'family', n: '陽台小屋', d: '兩層樓、庭院', f: family },
  { im: 'cottage', n: '森林平房', d: '壁爐木屋', f: cottage },
  { im: 'empty', n: '空地', d: '從第一面牆開始', f: () => newHouse('我的房子') },
];
