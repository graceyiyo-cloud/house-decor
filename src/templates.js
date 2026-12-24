import { newHouse, newFloor, room, balcony, setEdge, setOpening, addWalls, paint, attach, nid, removeEdge, cleanup, pe } from './model.js';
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

function family() {
  const S = newHouse('陽台小屋'); S.floors.push(newFloor()); S.roof.ch = 1;
  const A = S.floors[0], a = kit(A), B = S.floors[1], b = kit(B);
  room(A, R(6, 5, 11, 11)); room(A, R(11, 5, 14, 8), 'checker|#dbe2d8'); room(A, R(11, 8, 14, 11), 'tile|#a9c0cb');
  for (const [k, s] of [...hs(6, 11, 5).map((k) => [k, 'b']), ...hs(6, 14, 11).map((k) => [k, 'b']), ...vs(5, 11, 6).map((k) => [k, 'a']), ...vs(5, 11, 14).map((k) => [k, 'b']), ...hs(6, 14, 5).map((k) => [k, 'a'])]) A.w[k][s] = 'siding|#f7f3ec';
  paint(A, 'h,8,5', 'b', 'panel|#dde3d5', true); paint(A, 'h,12,5', 'b', 'subway|#f7f3ec', true); paint(A, 'h,12,8', 'b', 'tile|#dfe8ea', true);
  a.open('h,7,11', 'doora'); a.open('h,9,11', 'wide'); a.open('h,12,11', 'round'); a.open('v,6,9', 'grid'); a.open('v,14,6', 'fbox'); a.open('v,14,9', 'win'); a.open('h,7,5', 'grid');
  a.open('v,11,6', 'passa'); a.open('v,11,9', 'doorw');
  a.put('stair', 6.5, 7.5); a.put('rug', 9.2, 6.7); a.put('sofa2', 9.2, 5.55); a.put('coffee', 9.2, 6.8); a.put('tea', 9.2, 6.8); a.put('egg', 10.45, 8.1, 6); a.put('plant', 10.6, 5.45); a.put('lamp', 7.85, 5.4); a.put('cat', 8.3, 7.3, 1);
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
  b.put('bed2', 9.25, 6.1); b.put('night', 8.1, 5.35); b.put('tlamp', 8.1, 5.35); b.put('night', 10.4, 5.35); b.put('books', 10.4, 5.35); b.put('rug2', 9.2, 7.6); b.put('pouf', 10.4, 8.3, 5);
  b.put('desk', 12.5, 5.5); b.put('laptop', 12.4, 5.5, 4); b.put('ochair', 12.5, 6.2, 4); b.put('shelf', 11.25, 6, 2); b.put('cattree', 13.5, 8.4, 6); b.put('dog', 12.5, 7.6, 1);
  b.put('lounge', 12.9, 10.1, 6); b.put('topiary', 6.5, 10.5); b.put('bench', 9.6, 9.5 + 0.1); b.put('bedf', 9.6, 10.65);
  a.tiles(R(7, 11, 8, 18), 'paving|#cfcac0');
  a.line([...hs(2, 7, 18), ...hs(8, 18, 18), ...vs(3, 18, 2), ...hs(2, 18, 3)], 'fence'); a.line(vs(3, 18, 18), 'hedge');
  a.put('cherry', 4, 14.5); a.put('tree', 16.2, 5); a.put('pine', 4, 4.8); a.put('bush', 5.2, 11.7); a.put('bush', 11.3, 11.7); a.put('lav', 9.3, 11.55); a.put('tulip', 10.2, 11.5); a.put('tulip', 5.9, 17.3); a.put('daisy', 9.3, 17.2);
  a.put('parasol', 13.6, 14.6); a.put('mail', 8.5, 17.4); a.put('slamp', 6.5, 13.6); a.put('swing', 4.3, 9, 2); a.put('veg', 16.2, 9.5, 2); a.put('fount', 10.6, 14.6); a.put('doghouse', 16.5, 16.5, 7);
  cleanup(S); return S;
}

function cottage() {
  const S = newHouse('森林平房'); S.roof = { s: 'gz', p: 'clay', c: '#6f8a72', ch: 1 }; S.ground = 'autumn';
  const F = S.floors[0], a = kit(F);
  room(F, R(7, 6, 13, 12), 'plank|#b98f68');
  for (const k of hs(7, 13, 6)) F.w[k].a = 'brick|#cdb59a'; for (const k of hs(7, 13, 12)) F.w[k].b = 'brick|#cdb59a'; for (const k of vs(6, 12, 7)) F.w[k].a = 'brick|#cdb59a'; for (const k of vs(6, 12, 13)) F.w[k].b = 'brick|#cdb59a';
  paint(F, 'h,8,6', 'b', 'check|#e6d8c3', true);
  a.open('h,9,12', 'double'); a.open('h,7,12', 'shut'); a.open('h,12,12', 'shut'); a.open('v,13,8', 'bay'); a.open('v,7,9', 'arch'); a.open('h,8,6', 'win');
  a.put('fire', 10.6, 6.3); a.put('rug2', 10.6, 8); a.put('sofa1', 9.1, 8, 2); a.put('sofa1', 12.1, 8, 6); a.put('bed1', 7.75, 7.2); a.put('shelf', 12.5, 6.3); a.put('dine', 9.9, 10.2); a.put('chair', 9.5, 9.6); a.put('chair', 10.3, 9.6); a.put('chair', 9.5, 10.8, 4); a.put('chair', 10.3, 10.8, 4); a.put('candle', 9.6, 10.2); a.put('cake', 10.2, 10.2); a.put('pend2', 9.9, 10.2); a.put('plant', 7.5, 11.4);
  a.tiles(R(8, 12, 12, 14), 'deck|#b99878'); a.tiles(R(9, 14, 11, 20), 'gravel|#d3cec4');
  a.put('camp', 5.2, 15.5); a.put('gtent', 3.6, 12.4, 1); a.put('pine', 4, 5); a.put('pine', 15.8, 5.5); a.put('pine', 16.8, 9); a.put('apple', 15.5, 14.8); a.put('sunf', 13.7, 12.6); a.put('bike', 14.2, 13.5, 1); a.put('slamp', 8.5, 15); a.put('rock', 12.2, 16.2);
  cleanup(S); return S;
}

export const TEMPLATES = [
  { n: '陽台小屋', d: '兩層樓、庭院', f: family },
  { n: '森林平房', d: '一層樓、壁爐', f: cottage },
  { n: '空地', d: '從第一面牆開始', f: () => newHouse('我的房子') },
];
