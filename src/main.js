import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ICONS } from './icons.js';
import { Builder, MATS, meshesFrom } from './builder.js';
import { Still, makeEnv, envLevel, material, lazyMats, bakeMore, baking, CASTS, RECEIVES } from './look.js';
import { PALETTE, WALLS, FLOORS, ROOFS, GROUNDS, swatch, isDeck } from './finish.js';
import { landParts } from './land.js';
import { ITEMS, GROUPS, styleOf } from './items.js';
import { OPENINGS } from './openings.js';
import { buildFloor, buildRoof } from './house.js';
import { sprite, styled, preload } from './thumbs.js';
import * as M from './model.js';
import { TEMPLATES } from './templates.js';
import { place, keepIn, runAt, runKeys, runsOf } from './place.js';

const { N, H, T } = M;
const $ = (s) => document.querySelector(s);
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- 存檔 ---------- */
const KEY = 'house-decor.v1';
let store = { cur: null, list: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.list) store = s; } catch { /* 壞掉的存檔略過 */ }
let S, hist = [], hi = -1, saveBad = false;
const ui = { room: null, face: null, bare: false, seen: false, view: 'in', f: 0, tab: null, tool: null, time: 'day', cut: true, sel: null, walk: false, grp: { build: '', deck: 'yard', open: 'door', floor: 'in', indoor: 'living', garden: 'green', roof: 's' }, wall: 'paint', wallC: '#a9bba0', whole: true, floor: 'plank', floorC: null, openC: null, railC: null };
try { const u = JSON.parse(localStorage.getItem(KEY + '.ui')); if (u) { ui.view = u.v === 2 && u.view === 'out' ? 'out' : 'in'; ui.seen = !!u.seen; ui.f = u.f | 0; ui.time = ['day', 'dusk', 'night'].includes(u.time) ? u.time : 'day'; ui.cut = u.cut !== false; } } catch { /* 略 */ }

function save() {
  store.list[store.cur] = { ...store.list[store.cur], s: S, at: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(store)); saveBad = false; } catch { if (!saveBad) tip('儲存空間已滿，請先匯出並刪除不用的房子'); saveBad = true; }
}
const saveUI = () => { try { localStorage.setItem(KEY + '.ui', JSON.stringify({ v: 2, seen: ui.seen, view: ui.view, f: ui.f, time: ui.time, cut: ui.cut })); } catch { /* 略 */ } };

/* ---------- 場景 ---------- */
const canvas = $('#c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch { document.body.innerHTML = '<p style="padding:40px">這個瀏覽器無法顯示 3D，請改用新版 Chrome 或 Samsung Internet。</p>'; throw new Error('no webgl'); }
const LO = Math.min(devicePixelRatio, 2), HI = Math.min(devicePixelRatio, 2.75); renderer.setPixelRatio(LO);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.CustomToneMapping; makeEnv(renderer);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#dbe7e3');
const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 200);
const controls = new OrbitControls(camera, canvas.parentNode ? canvas : undefined);
const hemi = new THREE.HemisphereLight('#ffffff', '#dcd9d2', 2), sun = new THREE.DirectionalLight('#fff4e2', 2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 });
sun.position.set(N / 2 + 9, 24, N / 2 + 14); sun.target.position.set(N / 2, 0, N / 2);
scene.add(hemi, sun, sun.target);
const lamps = Array.from({ length: 6 }, () => { const l = new THREE.PointLight('#ffd59a', 0, 6, 1.6); scene.add(l); return l; });

const land = new THREE.Group(); scene.add(land);
const world = new THREE.Group(); scene.add(world);
const base = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.12 })); base.receiveShadow = true; base.visible = false; scene.add(base);
const grid = new THREE.GridHelper(N, N, '#ffffff', '#ffffff'); grid.material.transparent = true; grid.material.opacity = 0.55; grid.position.set(N / 2, 0, N / 2); grid.visible = false; scene.add(grid);
const pre = new THREE.Group(); scene.add(pre);
const preMat = new THREE.MeshBasicMaterial({ color: '#7d9a83', transparent: true, opacity: 0.55, depthTest: false }), delMat = new THREE.MeshBasicMaterial({ color: '#cf7f79', transparent: true, opacity: 0.6, depthTest: false }), unit = new THREE.BoxGeometry(1, 1, 1);
const selBox = new THREE.LineSegments(new THREE.EdgesGeometry(unit), new THREE.LineBasicMaterial({ color: '#c26f69', depthTest: false, transparent: true })); selBox.visible = false; selBox.renderOrder = 9; scene.add(selBox);

/* 畫面停下來後，慢慢疊出柔和的光影 */
const gl = renderer.getContext(), still = new Still(renderer), buf = new THREE.Vector2(), light = { sun, hemi, base, casters: null };
let ready = false, soft = false, quiet = 0, fadeAt = 0, shown = 0, fence = null, sent = 0, per = 1, full = 48, old = null;
const gain = () => (ui.walk ? 1.2 : 1.18);
const shell = () => { const l = []; for (const g of [...roofs, ...built.map((b) => b.root)]) g.traverse((o) => { if (o.isMesh && o.castShadow) l.push(o); }); return l; }; // 走進屋內時，牆與屋頂不擋天光
const waiting = () => { if (!fence) return false; if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return true; gl.deleteSync(fence); fence = null; return false; };
function refine(now) {
  if (!soft || !still.ok || (still.n >= full && shown === 1) || now - quiet < 140 || baking() || waiting()) return;
  if (still.n < full) { // 依顯示晶片的速度決定一次疊幾張
    const t = now - sent; if (still.n) { per = t < 36 ? Math.min(8, per + 1) : t > 62 ? Math.max(1, per >> 1) : per; full = t > 140 && per === 1 ? 18 : t < 62 ? 48 : full; }
    renderer.getDrawingBufferSize(buf); still.size(buf.x, buf.y); for (let i = 0; i < per && still.n < full; i++) still.sample(scene, camera, light, buf.x, buf.y);
    sent = now; fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  }
  if (still.n < 12) return;
  if (still.n >= full && !fine && per > 7 && HI > LO + 0.2) fine = 1;
  if (!fadeAt) { fadeAt = now; if (!calm) { renderer.render(scene, camera); if (old?.image.width !== buf.x || old.image.height !== buf.y) { old?.dispose(); old = new THREE.FramebufferTexture(buf.x, buf.y); } renderer.copyFramebufferToTexture(old); } }
  shown = calm ? 1 : Math.min(1, (now - fadeAt) / 360); still.show(scene.background, shown, old, gain());
}
// 顯示晶片夠快就提高清晰度（下次轉動時才換，看不出切換）；轉動變得不順就退回去。fine：0 還沒、1 等著換、2 已提高、3 不再提高
let fine = 0, lag = 0;
const sharp = (v) => { renderer.setPixelRatio(v); renderer.setSize(innerWidth, innerHeight, false); };
function clarity(dt) {
  if (fine === 1) { fine = 2; lag = 0; sharp(HI); } else if (fine === 2 && (lag = Math.max(0, lag + (dt > 0.024 ? 1 : -0.3))) > 14) { fine = 3; sharp(LO); }
}
// 先在背景準備好著色程式，畫面才不會卡住
async function warm() {
  const g = new THREE.Group(), b = new Builder(), wait = (p) => Promise.race([p, new Promise((r) => setTimeout(r, 6000))]); for (const l of ['solid', 'sheet', 'tuft', 'fire', 'glass']) b.box(0.01, 0.01, 0.01, 0, 0, 0, l + ':#ffffff', 0); meshesFrom(b, g); g.visible = false; scene.add(g);
  await wait(renderer.compileAsync(scene, camera)); ready = true; shadow();
  if (still.ok) { renderer.setRenderTarget(still.a); const p = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); await wait(p); } soft = true;
}
canvas.addEventListener('webglcontextrestored', () => { fence = null; makeEnv(renderer); shadow(); });

let dirty = true, animUntil = 0;
const draw = () => { dirty = true; };
const shadow = () => { renderer.shadowMap.needsUpdate = true; dirty = true; };
const disposeGroup = (g) => g.traverse((o) => { if (o.isMesh && !o.userData.shared) o.geometry.dispose(); });

function buildLand() {
  disposeGroup(land); land.clear();
  land.add(...landParts(S.ground));
}

let built = [], roofs = [], nodes = new Map();
const geoCache = new Map(), lookOf = (it) => it.t + '/' + (it.v || 0) + it.c;
function itemGroup(it) {
  const t = it.t, k = lookOf(it); let gs = geoCache.get(k);
  if (gs) geoCache.delete(k); else { const b = new Builder(it.c); styleOf(it)[1](b); gs = b.geometries(); }
  geoCache.set(k, gs); const g = new THREE.Group();
  for (const l in gs) { const m = new THREE.Mesh(gs[l], MATS[l]); m.userData.shared = 1; m.userData.l = l; m.castShadow = CASTS(l) && !ITEMS[t].flat; m.receiveShadow = RECEIVES(l); g.add(m); }
  return g;
}
/* ---------- 空間：rooms 是全部房間，room 是正在裝潢的那一間 ---------- */
let rooms = [], room = null;
const solo = () => !!room && room.k !== 'yard' && !ui.walk; // 只顯示這一間
function locate() {
  const q = ui.room; rooms = M.spaces(S);
  room = q ? rooms.find((r) => (q.k === 'yard' ? r.k === 'yard' : r.f === q.f && r.cells?.has(q.c))) || null : null;
  if (!room?.cells) return;
  const F = S.floors[room.f]; room.edges = new Map(); // 四周的牆與欄杆，以及朝房間的那一面
  for (const c of room.cells) { const [x, z] = c.split(',').map(Number); for (const [k, sd] of [[M.ek('h', x, z), 'b'], [M.ek('h', x, z + 1), 'a'], [M.ek('v', x, z), 'b'], [M.ek('v', x + 1, z), 'a']]) if (F.w[k]) room.edges.set(k, (room.edges.get(k) || '') + sd); }
}
const below = (it, f) => f === room.f - 1 && !!ITEMS[it.t].stair, here = (it, f) => (f === room.f || below(it, f)) && room.cells.has(M.cellOf(it)); // 樓下上來的樓梯也要看得到
// 從樓上看下去的樓梯只畫靠近洞口的一段
const well = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), CUT = lazyMats((k) => { const m = material(k); m.clippingPlanes = [well]; return m; }); renderer.localClippingEnabled = true;
function rebuild() {
  M.cleanup(S); locate(); const one = solo();
  built.forEach((b) => { disposeGroup(b.root); world.remove(b.root); }); built = [];
  S.floors.forEach((_, f) => { if (one && f !== room.f) return; const b = buildFloor(S, f, one ? room.cells : null); b.root.userData.f = f; world.add(b.root); built[f] = b; });
  if (!one) buildRoofs();
  aimSun(one); syncItems(); applyView();
}
function aimSun(one) {
  const [x, y, z, r] = one ? [(room.x0 + room.x1) / 2, room.f * H, (room.z0 + room.z1) / 2, Math.max(room.x1 - room.x0, room.z1 - room.z0) / 2 + 4] : [N / 2, 0, N / 2, 16];
  sun.target.position.set(x, y, z); sun.position.set(x + 9, y + 24, z + 14); Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r }); sun.shadow.camera.updateProjectionMatrix();
}
function buildRoofs() {
  for (const r of roofs) { disposeGroup(r); world.remove(r); }
  roofs = []; let ch = true; // 煙囪只加在最高的屋頂
  for (let f = S.floors.length - 1; f >= 0; f--) { const r = buildRoof(S, f, ch); if (r.children.length) ch = false; world.add(r); roofs[f] = r; }
}
function placeNode(n, f, it) { n.position.set(it.x, M.itemY(S, f, it), it.z); n.rotation.y = it.r * Math.PI / 4; }
function syncItems() {
  const live = new Set();
  S.floors.forEach((F, f) => F.i.forEach((it) => {
    live.add(it.id); let n = nodes.get(it.id);
    if (n && n.userData.k !== lookOf(it)) { world.remove(n); n = null; }
    if (!n) { n = itemGroup(it); n.userData.k = lookOf(it); nodes.set(it.id, n); world.add(n); }
    n.userData.item = it; n.userData.f = f; placeNode(n, f, it);
  }));
  for (const [id, n] of nodes) if (!live.has(id)) { world.remove(n); nodes.delete(id); }
  if (geoCache.size > 150) { const used = new Set([...nodes.values()].map((n) => n.userData.k)); for (const [k, gs] of geoCache) { if (geoCache.size <= 110) break; if (used.has(k)) continue; for (const l in gs) gs[l].dispose(); geoCache.delete(k); } } // 試過很多樣式和顏色後，放掉最久沒用的
}

/* 檢視狀態：室內時隱藏屋頂與樓上，並降下擋住視線的牆 */
let camKey = '';
function applyView() {
  const inn = ui.view === 'in' && !ui.walk, one = solo(), cut = ui.cut || one;
  land.visible = !one; base.visible = one; if (one) { base.position.y = room.f * H - (room.f ? 0.09 : 0.03); well.constant = 1.1 - room.f * H; }
  const dx = camera.position.x - controls.target.x, dz = camera.position.z - controls.target.z;
  camKey = (dx > 0 ? 1 : 0) + ',' + (dz > 0 ? 1 : 0);
  built.forEach((b, f) => {
    b.root.visible = !inn || f <= ui.f;
    for (const c of b.classes) {
      const lowOn = inn && cut && f === ui.f && ((c.o === 'h' ? dz : dx) > 0 ? c.nf : c.pf);
      c.full.visible = !lowOn; c.low.visible = !!lowOn; c.isLow = !!lowOn;
    }
  });
  roofs.forEach((r) => { r.visible = !inn; });
  for (const n of nodes.values()) {
    const it = n.userData.item, f = n.userData.f;
    let v = one ? here(it, f) : !inn || f <= ui.f;
    if (v && inn && cut && f === ui.f && it.e) { const e = M.pe(it.e), b = built[f], nf = b.inside(...(e.o === 'h' ? [e.x, e.z - 1] : [e.x - 1, e.z])) ? 1 : 0, pf = b.inside(e.x, e.z) ? 1 : 0; if ((e.o === 'h' ? dz : dx) > 0 ? nf : pf) v = false; }
    if (ui.sel?.id === it.id) v = true;
    n.visible = v; if (ITEMS[it.t].stair) n.children.forEach((m) => { m.material = (one && f < room.f ? CUT : MATS)[m.userData.l]; });
  }
  light.casters = ui.walk ? shell() : null;
  grid.position.y = ui.f * H + 0.1; grid.visible = !ui.walk && !!ui.tool && DRAW.has(ui.tool.k);
  lightUp(); showSel(); drawTags(); shadow();
}
const TIMES = {
  day: { bg: '#dbe7e3', h: 1.6, hc: '#fbfdff', s: 3.2, sc: '#fffaf2', glow: 0.1, env: 1, n: '白天', i: 'sun' },
  dusk: { bg: '#ecd6cc', h: 1.25, hc: '#ffe9dc', s: 2, sc: '#ffceaa', glow: 0.55, env: 0.75, n: '黃昏', i: 'sunset' },
  night: { bg: '#435064', h: 0.65, hc: '#aebfdc', s: 0.5, sc: '#b9c9ea', glow: 1, env: 0.35, n: '夜晚', i: 'moon' },
};
function lightUp() {
  const t = TIMES[ui.time];
  scene.background.set(t.bg); hemi.intensity = t.h * (ui.walk ? 1.85 : 1); light.ao = ui.walk ? 0.75 : 0.88; hemi.color.set(t.hc); sun.intensity = t.s; sun.color.set(t.sc);
  envLevel(t.env); MATS.glow.emissiveIntensity = t.glow; MATS.glass.emissive.set('#ffd48c'); MATS.glass.emissiveIntensity = ui.time === 'night' && ui.view === 'out' ? 0.75 : ui.time === 'dusk' ? 0.2 : 0;
  grid.material.opacity = ui.time === 'night' ? 0.25 : 0.55;
  document.querySelector('meta[name=theme-color]').content = t.bg;
  const c = ui.walk ? camera.position : controls.target, on = [];
  if (ui.time !== 'day') for (const n of nodes.values()) { const l = ITEMS[n.userData.item.t].light; if (l != null && n.visible) on.push([n.position.x, n.position.y + l, n.position.z]); }
  on.sort((a, b) => Math.hypot(a[0] - c.x, a[1] - c.y, a[2] - c.z) - Math.hypot(b[0] - c.x, b[1] - c.y, b[2] - c.z));
  lamps.forEach((l, i) => { if (on[i]) { l.position.set(...on[i]); l.intensity = ui.time === 'night' ? 7 : 3; } else l.intensity = 0; });
}

/* ---------- 編輯紀錄 ---------- */
function commit() {
  hist = hist.slice(0, hi + 1); hist.push(JSON.stringify(S)); if (hist.length > 80) hist.shift(); hi = hist.length - 1;
  delete store.list[store.cur]?.tpl; save(); bars(); // 動過的房子，換房型時會保留
}
const edit = (fn) => { fn(S.floors[ui.f]); rebuild(); commit(); };
const looks = () => { const F = S.floors[room.f]; return JSON.stringify([F.i.filter((i) => room.cells.has(M.cellOf(i))), [...room.cells].map((c) => F.t[c]), [...room.edges.keys()].map((k) => F.w[k])]); };
function travel(d) {
  if (!hist[hi + d]) return;
  const was = solo() && looks(); hi += d; const g = S.ground, nf = S.floors.length; S = JSON.parse(hist[hi]); ui.f = Math.min(ui.f, S.floors.length - 1);
  if (S.floors.length > nf && !ui.room) ui.f = S.floors.length - 1;
  ui.sel = null; ui.face = null;
  if (g !== S.ground) buildLand();
  rebuild(); save(); if (ui.room && !room) return leave();
  bars(); tray(); layers();
  if (was && was === looks()) tip(`${d < 0 ? '復原' : '重做'}的是別處的改動`);
}
function load(id) {
  store.cur = id; S = store.list[id].s; ui.f = clamp(ui.f, 0, S.floors.length - 1); ui.sel = ui.tool = ui.room = ui.face = null;
  hist = [JSON.stringify(S)]; hi = 0; buildLand(); rebuild(); save(); bars(); tray(); fit(false);
}
function create(s, tpl) { const id = M.nid(); store.list[id] = { s, at: Date.now(), ...(tpl ? { tpl: 1 } : {}) }; ui.f = 0; load(id); }

/* ---------- 鏡頭 ---------- */
let dockH = 0, tween = null, off = null, slide = null;
const WIDE = matchMedia('(min-width:900px),(min-width:640px) and (max-height:480px)'), wideUI = () => WIDE.matches, open = () => !!(ui.tab || ui.sel);
// 沒有被按鈕和面板蓋住的範圍；面板高度取固定值，選取物件時畫面才不會跳動
function free() {
  const w = innerWidth, h = innerHeight, top = $('#top').getBoundingClientRect().bottom; if (wideUI()) return { l: $('#dock').getBoundingClientRect().right + 12, r: Math.min(w, $('#time').getBoundingClientRect().left || w) - 10, t: top + 10, b: h - (h > 480 ? 22 : 10) };
  const bar = $('#dock').offsetHeight - $('#tray').offsetHeight, t = top + 6;
  return { l: 8, r: w - 8, t, b: Math.max(t + 100, h - bar - (open() ? (h < 480 ? 176 : 190) : 0) - 8) };
}
function setOff() { ui.walk ? camera.clearViewOffset() : camera.setViewOffset(innerWidth, innerHeight, off[0], off[1], innerWidth, innerHeight); camera.updateProjectionMatrix(); draw(); }
let sized = '';
function resize() {
  const w = innerWidth, h = innerHeight, k = w + 'x' + h, q = free();
  if (k !== sized) { renderer.setSize(w, h, false); camera.aspect = w / h; }
  dockH = ui.walk ? 0 : $('#dock').offsetHeight;
  const css = document.documentElement.style; css.setProperty('--dock', dockH + 'px'); css.setProperty('--bar', Math.max(h - q.b, wideUI() ? 0 : dockH) + 'px');
  const to = [w / 2 - (q.l + q.r) / 2, h / 2 - (q.t + q.b) / 2], from = slide?.b || off;
  if (!off || ui.walk || calm || k !== sized) { off = to; slide = null; } else if (Math.hypot(to[0] - from[0], to[1] - from[1]) > 1) slide = { t: performance.now(), a: off.slice(), b: to };
  sized = k; setOff();
}
// 找出能把這些點都放進可用範圍的最近鏡頭
const TAN = Math.tan(THREE.MathUtils.degToRad(16));
function frame(pts, y, az, el) {
  const q = free(), ky = TAN * (q.b - q.t) / innerHeight, kx = TAN * Math.max(100, q.r - q.l) / innerHeight;
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)), right = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az)), up = new THREE.Vector3().crossVectors(dir, right);
  const P = pts.map((p) => { const v = new THREE.Vector3(...p); return [v.dot(right), v.dot(up), v.dot(dir)]; });
  const span = (D, i, k) => { let a = -1e9, b = 1e9; for (const p of P) { const m = k * (D - p[2]); if (m <= 0) return [1, 0]; a = Math.max(a, p[i] - m); b = Math.min(b, p[i] + m); } return [a, b]; };
  let lo = -40, hi = 160; for (let i = 0; i < 28; i++) { const D = (lo + hi) / 2, x = span(D, 0, kx), v = span(D, 1, ky); if (x[0] <= x[1] && v[0] <= v[1]) hi = D; else lo = D; }
  const x = span(hi, 0, kx), v = span(hi, 1, ky), pos = new THREE.Vector3().addScaledVector(right, (x[0] + x[1]) / 2).addScaledVector(up, (v[0] + v[1]) / 2).addScaledVector(dir, hi);
  const at = pos.clone().addScaledVector(dir, -(pos.y - y) / dir.y); return { pos, at, d: pos.distanceTo(at) };
}
// 房間外框：地板加上遠側牆面的高度；sx、sz 是鏡頭在哪一側
function outline(r, sx, sz) {
  const F = S.floors[r.f], y = r.f * H, p = [];
  for (const c of r.cells) {
    const [x, z] = c.split(',').map(Number); p.push([x, y, z], [x + 1, y, z], [x, y, z + 1], [x + 1, y, z + 1]);
    for (const [k, far] of [[M.ek('h', x, z), sz > 0], [M.ek('h', x, z + 1), sz < 0], [M.ek('v', x, z), sx > 0], [M.ek('v', x + 1, z), sx < 0]]) { const w = F.w[k]; if (!w) continue; const e = M.pe(k), h = y + (w.k !== 'wall' ? 1 : far ? H : 0.34); p.push([e.x, h, e.z], e.o === 'h' ? [e.x + 1, h, e.z] : [e.x, h, e.z + 1]); }
  }
  return p;
}
const heading = () => Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
function homeBox() { const l = rooms.filter((r) => r.cells); return l.length ? [Math.min(...l.map((r) => r.x0)), Math.min(...l.map((r) => r.z0)), Math.max(...l.map((r) => r.x1)), Math.max(...l.map((r) => r.z1))] : [6, 6, 14, 14]; }
function fit(anim = true, turn = 0) {
  const inn = ui.view === 'in', Q = Math.PI / 2, y = inn ? ui.f * H : 0; let az = anim || room ? heading() : 0.5, best = null;
  const list = room?.cells ? [room] : inn ? rooms.filter((r) => r.f === ui.f && r.cells) : [];
  if (list.length) { // 同一個方位裡挑能放最大的角度
    const q = Math.floor(az / Q + 1e-6) + turn, sx = Math.sin(q * Q + 0.7), sz = Math.cos(q * Q + 0.7), pts = list.flatMap((r) => outline(r, sx, sz)); let bs = 0;
    for (const a of [17, 24, 31, 38, 45]) { const u = a * Math.PI / 180, v = frame(pts, y, q * Q + u, 0.94), k = (0.93 + 0.07 * Math.sin(2 * u)) / v.d; if (k > bs) { bs = k; best = v; } }
  } else if (room) { // 庭院：放大一側，轉向時繞著房子走
    const p = ui.room.p, [x0, z0, x1, z1] = homeBox(); let c = p;
    if (!p || turn) { const s = ((Math.round((az - 0.4) / Q) + turn) % 4 + 4) % 4; az = s * Q + 0.4; c = [[(x0 + x1) / 2, (z1 + N) / 2], [(x1 + N) / 2, (z0 + z1) / 2], [(x0 + x1) / 2, z0 / 2], [x0 / 2, (z0 + z1) / 2]][s]; }
    const r = 3.3, cx = clamp(c[0], r - 1, N - r + 1), cz = clamp(c[1], r - 1, N - r + 1); best = frame([-r, r].flatMap((i) => [-r, r].flatMap((j) => [[cx + i, 0, cz + j], [cx + i * 0.6, 1.6, cz + j * 0.6]])), 0, az, 0.7);
  } else if (inn) best = frame([[5, y, 5], [15, y, 5], [5, y, 15], [15, y, 15]], y, az, 0.94);
  else { const [x0, z0, x1, z1] = homeBox(), g = 2.2, h = S.floors.length * H + 1.6; best = frame([[x0 - g, 0, z0 - g], [x1 + g, 0, z0 - g], [x0 - g, 0, z1 + g], [x1 + g, 0, z1 + g], [x0, h, z0], [x1, h, z0], [x0, h, z1], [x1, h, z1]], S.floors.length * H * 0.3, az, 0.5); }
  controls.minDistance = 3; controls.maxDistance = room ? best.d * 1.5 : 80; resize();
  if (!anim || calm) { tween = null; if (slide) { off = slide.b; slide = null; setOff(); } controls.target.copy(best.at); camera.position.copy(best.pos); controls.update(); applyView(); } else tween = { t: performance.now(), a: camera.position.clone(), b: best.pos, c: controls.target.clone(), d: best.at };
}
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, minDistance: 3, maxDistance: 80, maxPolarAngle: 1.45, screenSpacePanning: false });
controls.addEventListener('change', () => { draw(); if (tween) return; const t = controls.target, [x0, z0, x1, z1] = solo() ? [room.x0 - 1, room.z0 - 1, room.x1 + 1, room.z1 + 1] : [0, 0, N, N]; t.x = clamp(t.x, x0, x1); t.z = clamp(t.z, z0, z1); });
function setControls(draws) {
  controls.touches = { ONE: draws ? -1 : THREE.TOUCH.ROTATE, TWO: draws ? THREE.TOUCH.DOLLY_ROTATE : THREE.TOUCH.DOLLY_PAN };
  controls.mouseButtons = { LEFT: draws ? -1 : THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.PAN, RIGHT: draws ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN };
}

/* ---------- 點選判定 ---------- */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function aim(e) { ptr.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); camera.updateMatrixWorld(); ray.setFromCamera(ptr, camera); }
function ground(e, y) { aim(e); plane.constant = -y; return ray.ray.intersectPlane(plane, new THREE.Vector3()); }
function pick(e, skip) {
  aim(e); if (dirty) scene.updateMatrixWorld(); const list = [];
  world.traverseVisible((o) => { if (o.isMesh) list.push(o); });
  for (const h of ray.intersectObjects(list, false)) {
    let o = h.object, wall = false, slab = false;
    for (; o && o !== world; o = o.parent) {
      if (o.userData.item) { if (skip === 'item' || o.userData.item.id === skip || (solo() && o.userData.f !== room.f)) break; return { kind: 'item', f: o.userData.f, it: o.userData.item, p: h.point }; }
      if (o.userData.roof) return { kind: 'roof', p: h.point };
      if (o.userData.wall) wall = true; if (o.userData.slab) slab = true;
      if (o.userData.f != null && !o.userData.item) {
        const f = o.userData.f;
        if (slab) return { kind: 'floor', f, p: h.point };
        if (wall) { const k = nearEdge(S.floors[f], h.point.x, h.point.z, 0.6, true); if (!k) break; const ed = M.pe(k), n = h.face.normal, v = ed.o === 'h' ? n.z : n.x, cam = ed.o === 'h' ? camera.position.z - ed.z : camera.position.x - ed.x; const own = solo() && room.edges.get(k); return { kind: 'wall', f, k, side: own?.length === 1 ? own : (Math.abs(v) > 0.5 ? v : cam) > 0 ? 'b' : 'a', p: h.point }; }
      }
    }
  }
  if (solo()) return null;
  const g = ground(e, 0); return g ? { kind: 'ground', f: 0, p: g } : null;
}
// 手指點不準時往周圍找小東西；大型家具本來就好點，不用幫忙
function grab(e, skip) {
  const p = pick(e, skip); if (p?.kind === 'item' || e.pointerType === 'mouse') return p;
  const tiny = (t) => Math.max(ITEMS[t].w, ITEMS[t].d) < 0.8, l = []; for (const n of nodes.values()) if (n.visible && tiny(n.userData.item.t)) l.push(...n.children); if (!l.length) return p;
  for (const r of [9, 18]) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, o = { clientX: e.clientX + Math.cos(a) * r, clientY: e.clientY + Math.sin(a) * r }; aim(o); if (!ray.intersectObjects(l, false).length) continue; const q = pick(o, skip); if (q?.kind === 'item' && tiny(q.it.t)) return q; }
  return p;
}
function onSel(e) { // 已選取的物件：點在中心附近就算抓到
  const n = ui.sel?.id && nodes.get(ui.sel.id); if (!n) return false; const v = new THREE.Vector3(n.position.x, n.position.y + 0.15, n.position.z).project(camera);
  return Math.hypot((v.x + 1) / 2 * innerWidth - e.clientX, (1 - v.y) / 2 * innerHeight - e.clientY) < 28;
}
function nearEdge(F, x, z, max = 0.45, exist = false) {
  let best = null, bd = max;
  const X = Math.floor(x), Z = Math.floor(z);
  for (let i = X - 1; i <= X + 1; i++) for (let j = Z - 1; j <= Z + 1; j++) for (const o of ['h', 'v']) {
    if (!M.edgeOk(o, i, j) || (exist && (!F.w[M.ek(o, i, j)] || (solo() && !room.edges.has(M.ek(o, i, j)))))) continue;
    const d = o === 'h' ? Math.hypot(Math.max(i - x, 0, x - i - 1), z - j) : Math.hypot(Math.max(j - z, 0, z - j - 1), x - i);
    if (d < bd) { bd = d; best = M.ek(o, i, j); }
  }
  return best;
}

/* ---------- 工具 ---------- */
const DRAW = new Set(['room', 'balcony', 'edge', 'demo', 'floor', 'unfloor']);
function setTool(t) {
  ui.tool = t; if (ui.sel) { ui.sel = null; }
  setControls(t && DRAW.has(t.k)); applyView(); tray(); layers();
  if (t) hintFor(t);
}
const seenHint = {};
function hintFor(t) {
  const h = { room: '在地上拖曳，拉出房間大小', balcony: '沿著外牆拖曳，拉出陽台', edge: '沿格線拖曳；點一下放一格', demo: room ? '點圍籬或擺設拆除，拖曳可拆一整排' : '點牆、門窗或家具拆除；拖曳可拆一整排', open: '點牆面裝上', paint: ui.whole ? '點牆面，整間一起換' : '點牆面，只換一格', floor: room ? '點一格，或拖曳鋪範圍' : '點房間鋪滿，拖曳鋪範圍', unfloor: '拖曳移除地板' }[t.k];
  if (h && !seenHint[t.k]) { seenHint[t.k] = 1; tip(h + (DRAW.has(t.k) ? (matchMedia('(pointer:coarse)').matches ? '（雙指轉視角）' : '（右鍵轉視角）') : '')); }
}
const curRail = () => (['rail', 'iron', 'glass'].includes(ui.lastRail) ? ui.lastRail : 'rail');
const floorFin = () => ui.floor + '|' + (ui.floorC || FLOORS[ui.floor].c);
const pave = (F, k, fin) => { F.t[k] = isDeck(F.t[k]) && FLOORS[fin.split('|')[0] + '2'] ? fin.replace('|', '2|') : fin; }; // 露台換鋪面後還是露台
const wallFin = () => ui.wall + '|' + ui.wallC;

let act = null; const ptrs = new Map();
canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') ptrs.set(e.pointerId, 1);
  tween = null;
  if (ui.walk) { act = { m: 'look', x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: e.timeStamp }; canvas.setPointerCapture(e.pointerId); return; }
  if (ptrs.size > 1) { cancelAct(); return; }
  if (e.button !== 0) return;
  act = { m: 'tap', id: e.pointerId, sx: e.clientX, sy: e.clientY, t: e.timeStamp };
  const t = ui.tool;
  if (t && DRAW.has(t.k)) { const g = ground(e, ui.f * H + 0.08); if (g) { act.m = 'draw'; act.a = g; act.b = g; } return; }
  setControls(false);
  if (!t && (ui.sel?.id || room)) {
    const mine = onSel(e), p = mine ? { kind: 'item', f: ui.sel.f, it: selItem() } : (room ? grab : pick)(e);
    if (p?.kind === 'item' && (p.it.id === ui.sel?.id || (room && !ITEMS[p.it.t].flat && !ITEMS[p.it.t].stair && (solo() || outdoor(p))))) {
      const it = p.it, y = ITEMS[it.t].wall != null ? null : nodes.get(it.id).position.y, g = y != null && ground(e, y);
      act.m = 'move'; act.it = it; act.f = p.f; act.y = y; act.off = g ? { x: it.x - g.x, z: it.z - g.z } : { x: 0, z: 0 };
      act.ride = M.riders(S.floors[p.f], it).map((o) => ({ o, x: o.x - it.x, z: o.z - it.z }));
      controls.touches.ONE = -1; controls.mouseButtons.LEFT = -1;
    }
  }
}, true);
canvas.addEventListener('pointermove', (e) => {
  if (!act) return;
  const far = Math.hypot(e.clientX - act.sx, e.clientY - act.sy) > 7; if (far) act.far = true;
  if (act.m === 'look') { const k = 0.0042; walkCam.yaw += (e.clientX - act.x) * k; walkCam.pitch = clamp(walkCam.pitch + (e.clientY - act.y) * k, -1.1, 1.1); act.x = e.clientX; act.y = e.clientY; draw(); return; }
  if (e.pointerId !== act.id) return;
  if (act.m === 'draw' && act.far) { const g = ground(e, ui.f * H + 0.08); if (g) { act.b = g; preview(e); } }
  if (act.m === 'move' && act.far) { if (ui.sel?.id !== act.it.id) select({ f: act.f, id: act.it.id }); moveItem(e); }
});
const finish = (e) => {
  ptrs.delete(e.pointerId);
  const a = act; if (!a || (a.id != null && a.id !== e.pointerId)) return;
  act = null; clearPre();
  if (e.type === 'pointercancel') { if (a.m === 'move') { S = JSON.parse(hist[hi]); rebuild(); } return; }
  const tap = !a.far && e.timeStamp - a.t < 600;
  if (a.m === 'look') { if (tap) walkTo(e); return; }
  if (a.m === 'draw') { a.far ? applyDraw(a) : tapDraw(e, a); return; }
  if (a.m === 'move') { setControls(false); if (a.far) { shadow(); lightUp(); commit(); } else if (tap && ui.sel?.id !== a.it.id) select({ f: a.f, id: a.it.id }); return; }
  if (tap) onTap(e);
};
canvas.addEventListener('pointerup', finish); canvas.addEventListener('pointercancel', finish);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('touchend', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // 不讓瀏覽器補送點擊，才不會按到剛打開的面板
function cancelAct() { if (act?.m === 'move' && act.far) { S = JSON.parse(hist[hi]); rebuild(); } act = null; clearPre(); }
function clearPre() { pre.clear(); $('#size').style.display = 'none'; draw(); }

const vert = (g) => ({ x: clamp(Math.round(g.x), 0, N), z: clamp(Math.round(g.z), 0, N) });
const cell = (g) => ({ x: clamp(Math.floor(g.x), 0, N - 1), z: clamp(Math.floor(g.z), 0, N - 1) });
const cellRect = (a, b) => { const r = M.rectOf(cell(a), cell(b)); r.x1++; r.z1++; return r; };
function edgesOf(a) { return M.wallLine(vert(a.a), vert(a.b)); }
function preview(e) {
  pre.clear(); const t = ui.tool, y = ui.f * H + 0.09, mat = t.k === 'demo' || t.k === 'unfloor' ? delMat : preMat;
  const box = (x, z, w, d, h) => { const m = new THREE.Mesh(unit, mat); m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); m.renderOrder = 8; pre.add(m); };
  const edge = (k, h) => { const p = M.pe(k); p.o === 'h' ? box(p.x + 0.5, p.z, 1, 0.14, h) : box(p.x, p.z + 0.5, 0.14, 1, h); };
  let label = '';
  if (t.k === 'room') { const r = M.rectOf(vert(act.a), vert(act.b)); M.perimeter(r).forEach(([k]) => edge(k, 0.9)); label = `${r.x1 - r.x0} × ${r.z1 - r.z0}`; } else if (t.k === 'edge' || t.k === 'demo') { const ks = edgesOf(act); ks.forEach((k) => edge(k, 0.9)); label = ks.length + ' 格'; } else { const r = cellRect(act.a, act.b); box((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, r.x1 - r.x0, r.z1 - r.z0, 0.05); label = `${r.x1 - r.x0} × ${r.z1 - r.z0}`; }
  const s = $('#size'); s.textContent = label; s.style.cssText = `display:block;left:${clamp(e.clientX, 50, innerWidth - 50)}px;top:${Math.max(e.clientY, 80)}px`; draw();
}
const own = (F, k) => !!room && F.w[k]?.k === 'wall'; // 在庭院裡不動到房子的牆和室內地板
function applyDraw(a) {
  const t = ui.tool, F = S.floors[ui.f], enc = room && M.enclosed(F); if (!t) return;
  if (t.k === 'room') { const r = M.rectOf(vert(a.a), vert(a.b)); if (r.x1 === r.x0 || r.z1 === r.z0) return tip('房間至少要 1 × 1 格'); edit((f) => M.room(f, r)); }
  if (t.k === 'balcony') edit((f) => M.balcony(f, cellRect(a.a, a.b), curRail()));
  if (t.k === 'edge') { const ks = edgesOf(a).filter((k) => !own(F, k)); if (ks.length) edit((f) => M.addWalls(f, ks, t.kind)); }
  if (t.k === 'demo') { const ks = edgesOf(a).filter((k) => F.w[k] && !own(F, k)); if (ks.length) edit((f) => ks.forEach((k) => M.removeEdge(f, k))); }
  if (t.k === 'floor' || t.k === 'unfloor') { const r = cellRect(a.a, a.b), fin = floorFin(); edit((f) => { for (let x = r.x0; x < r.x1; x++) for (let z = r.z0; z < r.z1; z++) if (!enc?.has(x + ',' + z)) t.k === 'floor' ? pave(f, x + ',' + z, fin) : delete f.t[x + ',' + z]; }); }
}
function tapDraw(e, a) {
  const t = ui.tool, F = S.floors[ui.f], g = a.a;
  if (t.k === 'room') return tip('拖曳拉出房間大小');
  if (!M.inLot(Math.floor(g.x), Math.floor(g.z)) && t.k !== 'demo') return;
  if (t.k === 'balcony') return edit((f) => M.balcony(f, cellRect(g, g), curRail()));
  if (t.k === 'edge') { const k = nearEdge(F, g.x, g.z, 0.5); if (k && !own(F, k)) edit((f) => M.addWalls(f, [k], t.kind)); return; }
  if (t.k === 'demo') {
    const p = pick(e); if (!p) return;
    if (p.kind === 'item') return edit(() => { const L = S.floors[p.f]; L.i = L.i.filter((i) => i !== p.it); });
    if (p.kind === 'wall' && own(S.floors[p.f], p.k)) return tip('拆房子的牆要回整棟');
    if (p.kind === 'wall') return edit(() => { const L = S.floors[p.f], m = M.mainEdge(L, p.k); L.w[m]?.o ? M.clearOpening(L, m) : M.removeEdge(L, p.k); });
    const k = nearEdge(F, g.x, g.z, 0.3, true); if (k && !own(F, k)) edit((f) => M.removeEdge(f, k)); return;
  }
  const c = Math.floor(g.x) + ',' + Math.floor(g.z), enc = M.enclosed(F); if (room && enc.has(c)) return tip('這裡是屋內');
  if (t.k === 'unfloor') return edit((f) => { delete f.t[c]; });
  const [x, z] = c.split(',').map(Number), cells = enc.has(c) ? M.region(F, x, z).cells : M.sameTiles(F, c);
  edit((f) => { for (const k of cells) pave(f, k, floorFin()); });
}
const outdoor = (p) => p.f === 0 && !rooms.some((r) => r.f === 0 && r.k === 'room' && r.cells.has(M.cellOf(p.it)));
function onTap(e) {
  const t = ui.tool, tag = !t && tagAt(e); if (tag) return enter(tag);
  const p = t ? pick(e, 'item') : room ? grab(e) : pick(e); if (!p) { if (ui.sel) select(null); return; }
  if (!t && !ui.sel && !room && zoomTo(p)) return;
  if (t?.k === 'open') {
    if (p.kind !== 'wall') return tip('請點在牆面上');
    const d = OPENINGS[t.id], L = S.floors[p.f];
    if (L.w[p.k]?.k !== 'wall') return tip('門窗要裝在牆上');
    const at = M.setOpening(L, p.k, t.id, d.len, ui.openC || d.c);
    if (!at) return tip('這裡需要連續兩格空牆');
    rebuild(); commit(); if (solo()) select({ f: p.f, k: at }); return;
  }
  if (t?.k === 'paint') { if (p.kind !== 'wall') return tip('請點在牆面上'); M.paint(S.floors[p.f], p.k, p.side, wallFin(), ui.whole); rebuild(); commit(); return; }
  if (p.kind === 'item') return select({ f: p.f, id: p.it.id });
  if (p.kind === 'wall') { const L = S.floors[p.f], m = M.mainEdge(L, p.k); if (L.w[m]?.o && !(room && !solo())) return select({ f: p.f, k: m }); }
  if (ui.sel) return select(null);
  if (room && !solo()) { if (p.kind === 'ground' || p.kind === 'floor') look(p.p); return; }
  if (!solo()) return;
  // 點牆換牆面、點地板換地板；已經在牆面分頁時，點哪面就只換那面
  if (p.kind === 'wall' && S.floors[p.f].w[p.k].k !== 'wall') { if (ui.tab !== 'rail') setTab('rail'); return; }
  if (p.kind === 'wall') { if (ui.tab !== 'wall') return setTab('wall'); ui.face = { k: p.k, s: p.side }; applyView(); tray(); layers(); }
  if (p.kind === 'floor' && ui.tab !== 'floor') setTab('floor');
}
// 整棟畫面：點哪裡就放大哪裡
function zoomTo(p) {
  const yard = () => { enter(rooms.find((r) => r.k === 'yard'), [p.p.x, p.p.z]); return true; };
  if (ui.view === 'out') {
    if (ui.tab && ui.tab !== 'garden') return false;
    if (p.kind === 'ground' || (p.kind === 'item' && outdoor(p))) return yard();
    if (ui.tab) return false;
    ui.f = p.kind === 'roof' ? S.floors.length - 1 : p.f; setView('in'); return true;
  }
  const at = (f, c) => rooms.find((r) => r.f === f && r.cells?.has(c)); let r;
  if (p.kind === 'item') r = at(p.f, M.cellOf(p.it));
  else if (p.kind === 'wall') { const e = M.pe(p.k), a = e.o === 'h' ? e.x + ',' + (e.z - 1) : e.x - 1 + ',' + e.z, b = e.x + ',' + e.z; r = p.side === 'b' ? at(p.f, b) || at(p.f, a) : at(p.f, a) || at(p.f, b); } else r = at(p.f, Math.floor(p.p.x) + ',' + Math.floor(p.p.z));
  r ||= rooms.find((q) => q.f === ui.f && q.cells && p.p.x > q.x0 - 0.7 && p.p.x < q.x1 + 0.7 && p.p.z > q.z0 - 0.7 && p.p.z < q.z1 + 0.7);
  if (r) { enter(r); return true; }
  return rooms.length > 1 && !ui.tab && p.kind !== 'wall' && p.f === 0 ? yard() : false;
}
function look(p) { const d = new THREE.Vector3(clamp(p.x, 1.5, N - 1.5) - controls.target.x, 0, clamp(p.z, 1.5, N - 1.5) - controls.target.z); tween = { t: performance.now(), a: camera.position.clone(), b: camera.position.clone().add(d), c: controls.target.clone(), d: controls.target.clone().add(d) }; draw(); }

/* ---------- 進出房間 ---------- */
const MATCH = { living: 'living', dining: 'kitchen', kitchen: 'kitchen', bed: 'bed', kids: 'kids', study: 'study', bath: 'bath', stair: 'deco', room: 'living' };
function enter(r, p) {
  const keep = ui.tab; ui.room = r.k === 'yard' ? { k: 'yard', p } : { k: r.k, f: r.f, c: r.c }; ui.sel = ui.tool = ui.face = null; setControls(false);
  if (r.k === 'yard') { ui.view = 'out'; ui.f = 0; } else { ui.view = 'in'; ui.f = r.f; ui.grp.indoor = MATCH[r.kind] || 'living'; }
  ui.tab = MODES[r.k].some((t) => t[0] === keep) ? keep : MODES[r.k][0][0]; if (!ui.seen) ui.seen = true;
  $('#tip').classList.remove('on'); rebuild(); bars(); saveUI(); tray(); fit(); layers();
}
function leave() { ui.room = ui.sel = ui.tool = ui.face = ui.tab = null; setControls(false); rebuild(); bars(); tray(); fit(); layers(); }
function step(d) { const i = rooms.indexOf(room); enter(rooms[(i + d + rooms.length) % rooms.length]); }

/* 整棟畫面的房名 */
const tags = el('div'); tags.id = 'tags'; document.body.insertBefore(tags, $('#top')); let tagKey = '';
function drawTags() {
  const list = ui.view === 'in' && !room && !ui.walk && !ui.tool && !ui.sel ? rooms.filter((r) => r.f === ui.f && r.cells) : [], k = list.map((r) => r.c + r.name).join('/');
  if (k !== tagKey) { tagKey = k; tags.innerHTML = ''; for (const r of list) { const b = el('button'); b.textContent = r.name; b.onclick = () => enter(b.r); tags.append(b); } }
  [...tags.children].forEach((b, i) => { b.r = list[i]; }); moveTags();
}
function moveTags() { for (const b of tags.children) { const r = b.r, c = [Math.floor((r.x0 + r.x1) / 2), Math.floor((r.z0 + r.z1) / 2)], [x, z] = r.cells.has(c.join()) ? [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2] : r.c.split(',').map((v) => +v + 0.5), v = new THREE.Vector3(x, r.f * H + 0.1, z).project(camera); b.style.transform = `translate(${(v.x + 1) / 2 * innerWidth}px,${(1 - v.y) / 2 * innerHeight}px) translate(-50%,-50%)`; } }
function tagAt(e) { for (const b of tags.children) { const q = b.getBoundingClientRect(); if (e.clientX > q.left - 8 && e.clientX < q.right + 8 && e.clientY > q.top - 8 && e.clientY < q.bottom + 8) return b.r; } return null; }

/* ---------- 選取與移動 ---------- */
const selItem = () => (ui.sel?.id ? S.floors[ui.sel.f].i.find((i) => i.id === ui.sel.id) : null);
function select(s) { const was = open(); ui.sel = s; if (s) { ui.tool = null; setControls(false); } applyView(); tray(); layers(); if (room && was !== open()) fit(); }
function showSel() {
  const s = ui.sel; selBox.visible = false; if (ui.walk) return;
  const r = !s && ui.face && solo() && runAt(S.floors[room.f], room.cells, ui.face.k, ui.face.s);
  if (r) { const h = r.o === 'h', m = (r.a + r.b) / 2; selBox.rotation.y = 0; selBox.scale.set(h ? r.b - r.a : 0.16, H, h ? 0.16 : r.b - r.a); selBox.position.set(h ? m : r.at, room.f * H + H / 2, h ? r.at : m); selBox.visible = true; }
  if (!s) return;
  const it = selItem();
  if (it) { const d = ITEMS[it.t], n = nodes.get(it.id); if (!n) return; const w = d.wall != null; selBox.scale.set(d.w + 0.1, w ? 0.6 : 0.03, w ? 0.1 : d.d + 0.1); selBox.position.copy(n.position); selBox.position.y += w ? 0.3 : d.hang ? 0 : 0.03; selBox.rotation.y = n.rotation.y; selBox.visible = true; } else if (s.k) { const w = S.floors[s.f].w[s.k]; if (!w?.o) { ui.sel = null; return; } const e = M.pe(s.k), L = OPENINGS[w.o]?.len || 1; selBox.rotation.y = 0; selBox.scale.set(e.o === 'h' ? L : 0.3, H, e.o === 'h' ? 0.3 : L); selBox.position.set(e.x + (e.o === 'h' ? L / 2 : 0), s.f * H + H / 2, e.z + (e.o === 'h' ? 0 : L / 2)); selBox.visible = true; }
}
const snap = (v) => Math.round(v * 8) / 8;
function moveItem(e) {
  const it = act.it, f = ui.sel.f, d = ITEMS[it.t], n = nodes.get(it.id);
  if (d.wall != null) {
    const p = pick(e, it.id); let k = null, side, pt = p?.p;
    if (p?.kind === 'wall' && p.f === f && S.floors[f].w[p.k].k === 'wall') { k = p.k; side = p.side; } else { const g = ground(e, f * H + 1); if (g) { k = nearEdge(S.floors[f], g.x, g.z, 1.2, true); pt = g; if (k && S.floors[f].w[k].k !== 'wall') k = null; if (k) { const q = M.pe(k); side = (q.o === 'h' ? camera.position.z - q.z : camera.position.x - q.x) > 0 ? 'b' : 'a'; } } }
    if (!k) return;
    let at = snap(M.pe(k).o === 'h' ? pt.x : pt.z);
    if (solo()) { const r = runAt(S.floors[f], room.cells, k, side), w = d.w / 2 + 0.03; if (!r) return; at = r.b - r.a > 2 * w ? clamp(at, r.a + w, r.b - w) : (r.a + r.b) / 2; const c = clamp(Math.floor(at), r.a, r.b - 1); k = r.o === 'h' ? M.ek('h', c, r.at) : M.ek('v', r.at, c); }
    M.attach(it, k, side, at);
  } else {
    const g = ground(e, act.y); if (!g) return;
    const ox = it.x, oz = it.z; it.x = clamp(snap(g.x + act.off.x), 0, N); it.z = clamp(snap(g.z + act.off.z), 0, N);
    if (d.stair) stairSnap(it); else if (solo()) keepIn(room, it);
    if (solo() && !room.cells.has(M.cellOf(it))) { it.x = ox; it.z = oz; return; }
    for (const r of act.ride) { r.o.x = it.x + r.x; r.o.z = it.z + r.z; placeNode(nodes.get(r.o.id), f, r.o); }
  }
  placeNode(n, f, it); showSel(); shadow();
  if (d.stair) act.stair = true;
}
function stairSnap(it) { const turned = it.r % 4 === 2; it.r -= it.r % 2; if (turned) { it.x = Math.floor(it.x) + 0.5; it.z = Math.floor(it.z) + 0.5; } else { it.x = Math.floor(it.x) + 0.5; it.z = Math.floor(it.z) + 0.5; } }
function rotateSel() {
  const it = selItem(); if (!it) return; const d = ITEMS[it.t], F = S.floors[ui.sel.f];
  if (d.wall != null) { const e = M.pe(it.e); M.attach(it, it.e, it.s === 'a' ? 'b' : 'a', e.o === 'h' ? it.x : it.z); } else {
    const rs = M.riders(F, it), st = d.stair ? 2 : 1, a = -st * Math.PI / 4;
    const ox = it.x, oz = it.z; it.r = (it.r + 8 - st) % 8; if (d.stair) stairSnap(it); else if (solo()) keepIn(room, it);
    for (const o of rs) { const x = o.x - ox, z = o.z - oz; o.x = it.x + x * Math.cos(a) + z * Math.sin(a); o.z = it.z - x * Math.sin(a) + z * Math.cos(a); o.r = (o.r + 8 - st) % 8; }
  }
  rebuild(); commit();
}
function removeSel() { const s = ui.sel; if (!s) return; const F = S.floors[s.f]; if (s.id) F.i = F.i.filter((i) => i.id !== s.id); else M.clearOpening(F, s.k); ui.sel = null; rebuild(); commit(); tray(); layers(); }
function addItem(t, color, v) {
  if (solo()) { // 單間：自動找適合的位置
    const q = place(S, room, t, { x: camera.position.x - controls.target.x, z: camera.position.z - controls.target.z }); if (!q) return tip('這裡沒有牆可以掛');
    if (color) q.it.c = color; if (v) q.it.v = v; S.floors[room.f].i.push(q.it); rebuild(); commit(); added(q.it, room.f); if (!q.ok) tip('空位不夠，先放在中間'); return;
  }
  const d = ITEMS[t], f = ui.view === 'out' && GROUPS.garden.some((g) => g[0] === d.g) ? 0 : ui.f, F = S.floors[f], c = controls.target;
  const it = { id: M.nid(), t, x: 0, z: 0, r: 0, c: d.c };
  if (d.wall != null) {
    let best = null, bd = 99; const inn = ui.view === 'in', b = built[f];
    for (const k in F.w) {
      if (F.w[k].k !== 'wall') continue; const e = M.pe(k), mx = e.x + (e.o === 'h' ? 0.5 : 0), mz = e.z + (e.o === 'v' ? 0.5 : 0);
      const pos = (e.o === 'h' ? camera.position.z - e.z : camera.position.x - e.x) > 0, low = inn && ui.cut && b.inside(...(pos ? (e.o === 'h' ? [e.x, e.z - 1] : [e.x - 1, e.z]) : [e.x, e.z]));
      const used = F.w[M.mainEdge(F, k)].o || F.i.some((i) => i.e === k), dd = Math.hypot(mx - c.x, mz - c.z) + (low ? 40 : 0) + (used && t !== 'curtain' ? 8 : 0);
      if (dd < bd) { bd = dd; best = [k, pos ? 'b' : 'a', e.o === 'h' ? mx : mz]; }
    }
    if (!best) return tip('先蓋一面牆，才能掛上去'); M.attach(it, ...best);
  } else {
    // 從畫面中央往外找空位
    const hit = (x, z) => F.i.some((o) => { const q = ITEMS[o.t]; return !q.flat && !q.hang && q.wall == null && Math.abs(o.x - x) < (Math.max(q.w, q.d) + d.w) / 2 && Math.abs(o.z - z) < (Math.max(q.w, q.d) + d.d) / 2; });
    const enc = M.enclosed(F), yard = GROUPS.garden.some((g) => g[0] === d.g);
    let sx = clamp(c.x, 1, N - 1), sz = clamp(c.z, 1, N - 1), ok = false;
    const good = (x, z) => x > 0.5 && z > 0.5 && x < N - 0.5 && z < N - 0.5 && (!enc.size || (yard && f === 0 ? ![[-1, -1], [1, -1], [-1, 1], [1, 1]].some(([a, q]) => enc.has(Math.floor(x + a * d.w / 2) + ',' + Math.floor(z + q * d.d / 2))) : [[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([a, q]) => enc.has(Math.floor(x + a * d.w * 0.45) + ',' + Math.floor(z + q * d.d * 0.45)))));
    for (let i = 0; i < 700 && !ok; i++) { const r = 0.24 * Math.sqrt(i), a = i * 2.4, x = snap(sx + Math.cos(a) * r), z = snap(sz + Math.sin(a) * r); if (good(x, z) && (d.flat || d.hang || !hit(x, z))) { it.x = x; it.z = z; ok = true; } }
    if (!ok) { it.x = snap(sx); it.z = snap(sz); }
    if (d.stair) stairSnap(it);
  }
  F.i.push(it); rebuild(); commit(); added(it, f);
}
function added(it, f) {
  select({ f, id: it.id });
  const p = new THREE.Vector3(it.x, f * H, it.z).project(camera), q = free(), px = (p.x + 1) / 2 * innerWidth, py = (1 - p.y) / 2 * innerHeight; // 不在畫面內就把鏡頭帶過去
  if (px < q.l || px > q.r || py < q.t || py > q.b) { const pb = tween?.b || camera.position, pd = tween?.d || controls.target, dl = new THREE.Vector3(it.x - pd.x, 0, it.z - pd.z); tween = { t: performance.now(), a: camera.position.clone(), b: pb.clone().add(dl), c: controls.target.clone(), d: pd.clone().add(dl) }; }
  pop(it);
  if (!seenHint.move) { seenHint.move = 1; tip('拖曳物件可以移動'); }
}

function pop(it) { if (calm) return; nodes.get(it.id).userData.pop = performance.now(); animUntil = performance.now() + 260; }

/* ---------- 選單小圖（tools/thumbs.mjs 拍好的） ---------- */
const itemPic = (t) => sprite(ITEMS[t].g, t), openPic = (t) => sprite(OPENINGS[t].g, t), railPic = (k) => sprite('rail', k), roofPic = (s) => sprite('roof', s);

/* ---------- 介面 ---------- */
const T4 = { wall: ['wall', '牆面', 'paint-roller'], floor: ['floor', '地板', 'grid-3x3'], open: ['open', '門窗', 'door-open'] };
const MODES = {
  house: [['build', '格局', 'brick-wall'], T4.open, T4.wall, T4.floor, ['indoor', '家具', 'sofa'], ['garden', '庭院', 'trees'], ['roof', '屋頂', 'house']],
  room: [['indoor', '家具', 'sofa'], T4.wall, T4.floor, T4.open],
  deck: [['deck', '擺設', 'armchair'], ['rail', '欄杆', 'fence'], T4.floor, T4.wall, T4.open],
  yard: [['garden', '庭院', 'trees'], ['floor', '鋪面', 'grid-3x3'], ['build', '圍籬', 'fence']],
};
let tipT;
function tip(s) { const t = $('#tip'); t.textContent = s; t.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => t.classList.remove('on'), 2600); }
const row = (cls = '') => el('div', 'row ' + cls);
function chip(r, label, on, fn, ic) { const b = el('button', 'chip', (ic ? icon(ic) : '') + label); b.setAttribute('aria-pressed', !!on); b.onclick = fn; r.append(b); }
function tile(r, label, inner, on, fn) { const b = el('button', 'tile'); const p = el('div', 'pic'); typeof inner === 'string' ? (p.innerHTML = inner) : p.append(inner); b.append(p, label); b.setAttribute('aria-pressed', !!on); b.onclick = fn; r.append(b); return b; }
function colors(cur, fn) {
  const r = row('cols'); r.dataset.keep = 'col';
  for (const c of PALETTE) { const b = el('button', 'sw'); b.style.background = c; b.setAttribute('aria-label', '顏色 ' + c); b.setAttribute('aria-pressed', c === cur); b.onclick = () => fn(c); r.append(b); }
  const a = el('label', 'sw any'); if (cur && !PALETTE.includes(cur)) { a.style.background = cur; a.setAttribute('aria-pressed', true); }
  const i = el('input'); i.type = 'color'; i.value = cur || '#ffffff'; i.setAttribute('aria-label', '自訂顏色'); i.onchange = () => fn(i.value); a.append(i); r.append(a); return r;
}
let lastTray = ''; const scope = el('div'); scope.id = 'scope'; scope.hidden = true; $('#dock').prepend(scope);
function pickFace() { // 先選正對鏡頭、最長的那面牆
  const v = camera.position.clone().sub(controls.target), far = (r) => ((r.o === 'h' ? v.z : v.x) > 0) === (r.s === 'b'), r = runsOf(S.floors[room.f], room.cells).sort((a, b) => far(b) - far(a) || b.b - b.a - (a.b - a.a))[0];
  if (!r) return; ui.face = { k: runKeys(r)[0], s: r.s }; applyView(); tray(); layers();
}
const most = (l) => { const n = {}; let b = null; for (const v of l) if (v) { n[v] = (n[v] || 0) + 1; if (!b || n[v] > n[b]) b = v; } return b; };
function tray() {
  const box = $('#tray'), key = ui.sel ? 'sel' + (ui.sel.id || ui.sel.k) : ui.tab + JSON.stringify(ui.grp);
  const keep = key === lastTray ? [...box.querySelectorAll('.row')].map((r) => r.scrollLeft) : []; const top = key === lastTray ? box.scrollTop : 0; lastTray = key;
  box.innerHTML = '';
  if (ui.sel) inspector(box); else if (ui.tab) PANELS[ui.tab](box);
  scope.hidden = !(solo() && ui.tab === 'wall' && !ui.sel); if (!scope.hidden) { scope.innerHTML = ''; chip(scope, '整間', !ui.face, () => { ui.face = null; applyView(); tray(); layers(); }); chip(scope, '單面', ui.face, () => { if (!ui.face) pickFace(); }); }
  box.querySelectorAll('.row').forEach((r, i) => { if (keep[i] != null) r.scrollLeft = keep[i]; else { const on = r.querySelector('[aria-pressed=true]'); if (on) r.scrollLeft = on.offsetLeft - (r.clientWidth - on.offsetWidth) / 2; } }); box.scrollTop = top;
  document.querySelectorAll('#tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.t === ui.tab));
  resize();
}
function inspector(box) {
  const it = selItem(), F = S.floors[ui.sel.f], w = !it && F.w[ui.sel.k]; if (!it && !w?.o) { ui.sel = null; return; }
  const hd = el('div', 'sel'), nm = el('b', '', it ? ITEMS[it.t].n : OPENINGS[w.o].n), a = el('div', 'acts'); if (it) nm.append(el('small', '', styleOf(it)[0])); hd.append(nm);
  const btn = (ic, lab, fn, c = '') => { const b = el('button', 'ic ' + c, icon(ic)); b.setAttribute('aria-label', lab); b.title = lab; b.onclick = fn; a.append(b); };
  if (it) {
    const d = ITEMS[it.t];
    if (d.wall != null || d.hang) for (const [ic, l, v] of [['arrow-up', '往上', 0.1], ['arrow-down', '往下', -0.1]]) btn(ic, l, () => { const base = d.wall ?? d.hang; it.y = clamp((it.y || 0) + v, 0.05 - base, 2.5 - base); rebuild(); commit(); });
    if (!d.hang) btn('rotate-cw', d.wall != null ? '換到牆的另一面' : '旋轉', rotateSel);
    btn('copy', '複製', () => { if (solo() && !d.stair) return addItem(it.t, it.c, it.v); const c = { ...it, id: M.nid() }; if (it.e) { const e = M.pe(it.e); M.attach(c, it.e, it.s, (e.o === 'h' ? it.x : it.z) + d.w * 0.6); } else { const s = d.stair ? 1 : 0.1 + d.w; c.x = clamp(it.x + s, 0.5, N - 0.5); } F.i.push(c); rebuild(); commit(); select({ f: ui.sel.f, id: c.id }); });
  }
  btn('trash-2', '刪除', removeSel); btn('check', '完成', () => select(null), 'ok'); hd.append(a); box.append(hd);
  if (it) { const r = row('styles'); ITEMS[it.t].v.forEach(([n], v) => { const b = tile(r, '', styled(it.t, v), v === (it.v || 0), () => restyle(it, v)); b.title = n; b.setAttribute('aria-label', '樣式 ' + n); }); box.append(r); }
  box.append(colors(it ? it.c : w.oc, (c) => { if (it) it.c = c; else w.oc = c; rebuild(); commit(); tray(); }));
}
// 換樣式：位置、方向、顏色都不變
function restyle(it, v) { if (v === (it.v || 0)) return; if (v) it.v = v; else delete it.v; rebuild(); commit(); tray(); pop(it); }
// 單間：選了就直接套用
function wallRoom(b) {
  const F = S.floors[room.f], r = ui.face && runAt(F, room.cells, ui.face.k, ui.face.s), keys = r ? runKeys(r).map((k) => [k, r.s]) : M.wallsOf(F, room.cells);
  if (!keys.length) return b.append(el('p', 'none', '這裡沒有牆'));
  const [p, c] = (most(keys.map(([k, s]) => F.w[k][s])) || M.IN0).split('|'), put = (v) => { edit(() => keys.forEach(([k, s]) => { F.w[k][s] = v; })); tray(); };
  const l = row(); for (const k in WALLS) tile(l, WALLS[k].n, swatch('w', k, c), p === k, () => put(k + '|' + c)); b.append(l, colors(c, (x) => put(p + '|' + x)));
}
function floorRoom(b) {
  const F = S.floors[room.f], cells = [...room.cells], [p0, c] = (most(cells.map((k) => F.t[k])) || M.defaultFloor('plank')).split('|'), out = room.k === 'deck', p = out && FLOORS[p0 + '2'] ? p0 + '2' : p0, put = (v) => { edit(() => cells.forEach((k) => { F.t[k] = v; })); tray(); };
  const l = row(); for (const k in FLOORS) if (out ? FLOORS[k].deck : !FLOORS[k].out) tile(l, FLOORS[k].n, swatch('f', k, p === k ? c : FLOORS[k].c), p === k, () => put(M.defaultFloor(k))); b.append(l, colors(c, (x) => put(p + '|' + x)));
}
const PANELS = {
  rail(b) { // 陽台四周的欄杆一起換
    const F = S.floors[room.f], rim = [], l = row(); for (const s of room.cells) { const [x, z] = s.split(',').map(Number); for (const [k, n] of [[M.ek('h', x, z), [x, z - 1]], [M.ek('h', x, z + 1), [x, z + 1]], [M.ek('v', x, z), [x - 1, z]], [M.ek('v', x + 1, z), [x + 1, z]]]) if (!room.cells.has(n.join()) && F.w[k]?.k !== 'wall') rim.push(k); }
    const has = rim.filter((k) => F.w[k]), cur = most(has.map((k) => F.w[k].k)), put = (fn) => { edit(() => fn(has.length ? has : rim)); tray(); };
    for (const k in M.RAILS) if (k !== 'wall') tile(l, M.RAILS[k].n, railPic(k), cur === k, () => put((q) => M.addWalls(F, q, k)));
    if (cur) tile(l, '不加', icon('x'), false, () => put(() => has.forEach((k) => M.removeEdge(F, k)))); b.append(l);
    if (cur) b.append(colors(most(has.map((k) => F.w[k].b)).split('|')[1], (c) => put(() => has.forEach((k) => { F.w[k].a = F.w[k].b = F.w[k].b.split('|')[0] + '|' + c; }))));
  },
  deck(b) { catalog(b, 'deck'); },
  build(b) {
    const r = row(), t = ui.tool, on = (k, kind) => t?.k === k && t.kind === kind, use = (k, kind) => () => setTool(on(k, kind) ? null : { k, kind });
    if (!room) { tile(r, '房間', icon('square-dashed'), on('room'), use('room')); tile(r, '陽台', railPic('rail'), on('balcony'), use('balcony')); }
    tile(r, '拆除', icon('eraser'), on('demo'), use('demo'));
    for (const k in M.RAILS) if (!room || k !== 'wall') tile(r, M.RAILS[k].n, railPic(k), on('edge', k), () => { ui.lastRail = k; use('edge', k)(); });
    if (!room) for (const k of ['stair', 'pillar']) tile(r, ITEMS[k].n, itemPic(k), false, () => addItem(k));
    b.append(r);
  },
  open(b) {
    const c = row(), g = ui.grp; chip(c, '門', g.open === 'door', () => { g.open = 'door'; tray(); }); chip(c, '窗', g.open === 'win', () => { g.open = 'win'; tray(); }); b.append(c);
    const r = row(); for (const k in OPENINGS) if (OPENINGS[k].g === g.open) tile(r, OPENINGS[k].n, openPic(k), ui.tool?.id === k, () => { ui.openC = null; setTool(ui.tool?.id === k ? null : { k: 'open', id: k }); }); b.append(r);
    if (ui.tool?.k === 'open' && !room) b.append(colors(ui.openC || OPENINGS[ui.tool.id].c, (x) => { ui.openC = x; tray(); }));
  },
  wall(b) {
    if (solo()) return wallRoom(b);
    const c = row(); chip(c, '整間換', ui.whole, () => { ui.whole = true; tray(); }); chip(c, '只換一格', !ui.whole, () => { ui.whole = false; tray(); }); b.append(c);
    const r = row(); for (const k in WALLS) tile(r, WALLS[k].n, swatch('w', k, ui.wallC), ui.tool?.k === 'paint' && ui.wall === k, () => { ui.wall = k; setTool({ k: 'paint' }); }); b.append(r);
    b.append(colors(ui.wallC, (x) => { ui.wallC = x; setTool({ k: 'paint' }); }));
  },
  floor(b) {
    if (solo()) return floorRoom(b);
    const g = ui.grp, c = row(); if (room) g.floor = 'out'; else chip(c, '室內', g.floor === 'in', () => { g.floor = 'in'; tray(); }); if (!room) { chip(c, '戶外', g.floor === 'out', () => { g.floor = 'out'; tray(); }); b.append(c); }
    const r = row(); for (const k in FLOORS) if (g.floor === 'out' ? FLOORS[k].out && (k === 'deck' || !FLOORS[k].deck) : !FLOORS[k].out) { const on = ui.tool?.k === 'floor' && ui.floor === k; tile(r, FLOORS[k].n, swatch('f', k, on && ui.floorC ? ui.floorC : FLOORS[k].c), on, () => { ui.floor = k; ui.floorC = null; setTool(on ? null : { k: 'floor' }); }); }
    tile(r, '移除', icon('eraser'), ui.tool?.k === 'unfloor', () => setTool(ui.tool?.k === 'unfloor' ? null : { k: 'unfloor' })); b.append(r);
    if (ui.tool?.k === 'floor') b.append(colors(ui.floorC || FLOORS[ui.floor].c, (x) => { ui.floorC = x; tray(); }));
  },
  indoor(b) { catalog(b, 'indoor'); },
  garden(b) { catalog(b, 'garden'); },
  roof(b) {
    const R = S.roof, go = () => { buildRoofs(); applyView(); commit(); tray(); };
    const r = row(); for (const [k, n] of [['hip', '四坡'], ['gx', '山形橫向'], ['gz', '山形直向'], ['steep', '尖頂'], ['flat', '平頂'], ['none', '不加']]) tile(r, n, k === 'none' ? icon('x') : roofPic(k), R.s === k, () => { R.s = k; go(); }); b.append(r);
    if (R.s === 'none') return;
    const m = row(); chip(m, '煙囪', R.ch, () => { R.ch = R.ch ? 0 : 1; go(); }, R.ch ? 'check' : 'plus'); for (const k in ROOFS) chip(m, ROOFS[k].n, R.p === k, () => { R.p = k; go(); }); b.append(m);
    b.append(colors(R.c, (x) => { R.c = x; go(); }));
  },
};
function catalog(b, set) {
  const c = row(), g = ui.grp; for (const [k, n] of set === 'deck' ? [...GROUPS.garden, ...GROUPS.indoor] : GROUPS[set]) chip(c, n, g[set] === k, () => { g[set] = k; tray(); });
  if (set === 'garden') chip(c, '地面', g.garden === 'ground', () => { g.garden = 'ground'; tray(); });
  b.append(c); const r = row();
  if (g[set] === 'ground') for (const k in GROUNDS) tile(r, GROUNDS[k].n, swatch('l', k, GROUNDS[k].c), S.ground === k, () => { S.ground = k; buildLand(); draw(); commit(); tray(); });
  else { for (const k in ITEMS) if (ITEMS[k].g === g[set]) tile(r, ITEMS[k].n, itemPic(k), false, () => addItem(k)); preload(g[set]); }
  b.append(r);
}
function setTab(t) {
  if (room) { const was = open(); ui.tab = ui.tab === t && !ui.sel ? null : t; ui.sel = ui.tool = ui.face = null; setControls(false); applyView(); tray(); layers(); if (was !== open()) fit(); return; }
  ui.tab = ui.tab === t && !ui.sel ? null : t; ui.sel = null; ui.tool = null; setControls(false);
  if (['build', 'floor', 'indoor'].includes(ui.tab)) setView('in'); if (['roof', 'garden'].includes(ui.tab)) setView('out');
  applyView(); tray(); layers();
}
function setView(v) { if (ui.view === v) return; ui.view = v; if (v === 'out' && S.floors[ui.f] && ui.tab === 'garden') ui.f = 0; bars(); saveUI(); applyView(); requestAnimationFrame(() => fit()); }
function setFloor(f) { ui.f = f; if (ui.sel) ui.sel = null; const y = f * H; if (ui.view === 'in') { const d = y - controls.target.y; controls.target.y = y; camera.position.y += d; } bars(); saveUI(); applyView(); tray(); layers(); }
const lab = (id, ic, text, aria) => { const b = $(id); b.innerHTML = icon(ic) + text; b.setAttribute('aria-label', aria || text); };
let tabMode = '';
function bars() {
  const mode = room ? room.k : 'house'; document.body.classList.toggle('room', !!room);
  if (mode !== tabMode) { tabMode = mode; $('#tabs').innerHTML = ''; for (const [t, n, i] of MODES[mode]) { const b = el('button', '', icon(i) + n); b.dataset.t = t; b.setAttribute('role', 'tab'); b.onclick = () => setTab(t); $('#tabs').append(b); } }
  $('#house').hidden = plansBtn.hidden = !!room; roomBar.hidden = !room; if (room) { roomName.textContent = room.name; roomName.setAttribute('aria-label', room.name + '，選擇其他房間'); }
  $('#house').innerHTML = icon('house'); const nm = el('span'); nm.textContent = S.name; $('#house').append(nm);
  $('#undo').disabled = hi <= 0; $('#redo').disabled = hi >= hist.length - 1;
  lab('#view', ui.view === 'in' ? 'sofa' : 'house', ui.view === 'in' ? '室內' : '外觀', ui.view === 'in' ? '目前室內，切換到外觀' : '目前外觀，切換到室內');
  lab('#cut', ui.cut ? 'brick-wall' : 'eye', ui.cut ? '透視' : '全牆', ui.cut ? '前牆已降低，切換成完整牆面' : '完整牆面，切換成降低前牆'); $('#cut').hidden = ui.view !== 'in';
  lab('#time', TIMES[ui.time].i, TIMES[ui.time].n); lab('#walk', 'footprints', '參觀'); lab('#shot', 'camera', '拍照'); lab('#turn', 'rotate-3d', '轉向');
  const s = $('#floors'); s.innerHTML = '';
  S.floors.forEach((_, f) => { const b = el('button', '', f + 1 + 'F'); b.setAttribute('aria-pressed', f === ui.f); b.setAttribute('aria-label', f + 1 + ' 樓'); b.onclick = () => setFloor(f); s.append(b); });
  if (S.floors.length < M.MAXF) { const b = el('button', '', icon('plus')); b.setAttribute('aria-label', '加蓋樓層'); b.onclick = askFloor; s.append(b); }
}

/* ---------- 視窗 ---------- */
let modalOn = false, focusBack;
function modal(title, fill) {
  const m = $('#modal'); m.innerHTML = ''; const s = el('div', 'sheet'); s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', title);
  const h = el('div', 'hd'); h.append(el('h2', '', title)); const x = el('button', 'ic', icon('x')); x.setAttribute('aria-label', '關閉'); x.onclick = closeModal; h.append(x); s.append(h); fill(s); m.append(s);
  if (!modalOn) focusBack = document.activeElement; m.hidden = false; modalOn = true; s.tabIndex = -1; s.focus({ preventScroll: true }); layers();
}
function closeModal() { $('#modal').hidden = true; modalOn = false; focusBack?.focus?.({ preventScroll: true }); layers(); }
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
function confirmBox(title, yes, fn) { modal(title, (s) => { const d = el('div', 'two'), n = el('button', 'wide', '取消'), y = el('button', 'wide bad', yes); n.onclick = closeModal; y.onclick = () => { closeModal(); fn(); }; d.append(n, y); s.append(d); }); }
function askFloor() {
  modal(`加蓋 ${S.floors.length + 1} 樓`, (s) => {
    const d = el('div', 'two'), a = el('button', 'wide main', '沿用樓下格局'), b = el('button', 'wide', '空白樓層');
    const add = (copy) => { const F = M.newFloor(), L = S.floors[S.floors.length - 1]; if (copy) { const enc = M.enclosed(L); enc.forEach((k) => { F.t[k] = 'plank|#cda780'; }); for (const k in L.w) { const w = L.w[k], e = M.pe(k); if (w.k !== 'wall') continue; const p = enc.has(e.x + ',' + e.z), n = enc.has(e.o === 'h' ? e.x + ',' + (e.z - 1) : e.x - 1 + ',' + e.z); if (p !== n) F.w[k] = { k: 'wall', a: n ? M.IN0 : w.a, b: p ? M.IN0 : w.b }; } } S.floors.push(F); ui.f = S.floors.length - 1; ui.view = 'in'; closeModal(); rebuild(); commit(); fit(); if (!copy) tip('用「房間」在格線上拉出範圍'); };
    a.onclick = () => add(true); b.onclick = () => add(false); d.append(b, a); s.append(d);
  });
}
// 拍下沒被按鈕和面板蓋住的範圍；沒給寬高就照畫面比例，短邊 1440
function snapshot(q, w, h) {
  const f = ui.walk ? { l: 0, r: innerWidth, t: 0, b: innerHeight } : free(); if (!wideUI()) { f.l = 0; f.r = innerWidth; }
  const fw = f.r - f.l, fh = f.b - f.t, s = 1440 / Math.min(fw, fh); w ||= Math.round(fw * s); h ||= Math.round(fh * s);
  const k = Math.max(w / fw, h / fh), pr = renderer.getPixelRatio(), p = Math.min(4, Math.max(k, pr)), size = (v) => { renderer.setPixelRatio(v); renderer.setSize(innerWidth, innerHeight, false); };
  const keep = p === pr && shown === 1 && !selBox.visible && !grid.visible; selBox.visible = grid.visible = false; if (p !== pr) size(p);
  if (still.ok) { if (!keep) { renderer.getDrawingBufferSize(buf); still.size(buf.x, buf.y); still.clear(); for (let i = w > 400 ? 48 : 12; i > 0; i--) still.sample(scene, camera, light, buf.x, buf.y); } still.show(scene.background, 1, null, gain()); } else renderer.render(scene, camera);
  const c = document.createElement('canvas'), sw = w / k * p, sh = h / k * p; c.width = w; c.height = h; c.getContext('2d').drawImage(canvas, (f.l + f.r) / 2 * p - sw / 2, (f.t + f.b) / 2 * p - sh / 2, sw, sh, 0, 0, w, h);
  if (p !== pr) size(pr); applyView(); return c.toDataURL('image/jpeg', q);
}
function download(url, name) { const a = el('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); }
// 空屋：只留樓梯、柱子和庭院
function strip(s) { const l = M.spaces(s).filter((r) => r.cells); s.floors.forEach((F, f) => { F.i = F.i.filter((i) => ITEMS[i.t].g === 'struct' || !l.some((r) => r.f === f && r.cells.has(M.cellOf(i)))); }); return s; }
function plans() {
  modal('房型', (s) => {
    const c = el('div', 'pickrow'); chip(c, '附家具', !ui.bare, () => { ui.bare = false; plans(); }); chip(c, '空屋', ui.bare, () => { ui.bare = true; plans(); }); s.append(c);
    const g = el('div', 'plans'); for (const t of TEMPLATES) {
      const b = el('button', '', t.im === 'empty' ? `<i>${icon('square-dashed')}</i>` : `<img src="img/${t.im}${ui.bare ? '-0' : ''}.webp" alt="" draggable="false">`); b.append(t.n, el('small', '', t.d));
      b.onclick = () => {
        closeModal(); if (store.list[store.cur]?.tpl) delete store.list[store.cur]; // 沒動過的房型直接換掉
        ui.view = 'in'; ui.tab = null; create(ui.bare ? strip(t.f()) : t.f(), true); layers();
        if (t.im === 'empty') { setTab('build'); setTool({ k: 'room' }); } else hello();
      };
      g.append(b);
    }
    s.append(g);
  });
}
const hello = () => { if (!ui.seen) tip('點房間，放大裝潢'); };
function roomList() {
  modal('房間', (s) => {
    const many = S.floors.length > 1, box = (l) => { const o = el('div', 'opts'); for (const r of l) { const b = el('button'); b.textContent = r.name; if (r === room) b.setAttribute('aria-current', 'true'); b.onclick = () => { closeModal(); if (r !== room) enter(r); }; o.append(b); } s.append(o); };
    S.floors.forEach((_, f) => { const l = rooms.filter((r) => r.f === f && r.cells); if (many && l.length) s.append(el('h3', '', f + 1 + 'F')); box(f ? l : many ? l : rooms); }); if (many) { s.append(el('h3', '', '戶外')); box(rooms.filter((r) => r.k === 'yard')); }
    if (!room.cells) return;
    const w = el('div', 'two'), a = el('button', 'wide', icon('pencil') + '改名'), b = el('button', 'wide', icon('eraser') + '清空'); w.style.marginTop = '20px'; a.onclick = renameRoom; b.onclick = () => { closeModal(); clearRoom(); }; w.append(a, b); s.append(w);
  });
}
function renameRoom() {
  modal('房間名稱', (s) => { const i = el('input'); i.type = 'text'; i.maxLength = 8; i.value = room.own || room.name; i.setAttribute('aria-label', '房間名稱'); const b = el('button', 'wide', '儲存'), go = () => { M.nameSpace(S.floors[room.f], room, i.value.trim()); closeModal(); rebuild(); commit(); }; b.onclick = go; i.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) go(); }; s.append(i, b); });
}
function clearRoom() { const F = S.floors[room.f], n = F.i.length; F.i = F.i.filter((i) => ITEMS[i.t].stair || !room.cells.has(M.cellOf(i))); if (n === F.i.length) return tip('已經是空的'); ui.sel = null; rebuild(); commit(); tray(); layers(); tip('已清空，可按復原還原'); }
function houses() {
  try { store.list[store.cur].im = snapshot(0.7, 252, 186); } catch { /* 略 */ }
  modal('我的房子', (s) => {
    Object.entries(store.list).sort((a, b) => b[1].at - a[1].at).forEach(([id, h]) => {
      const cur = id === store.cur, d = el('div', 'house' + (cur ? ' cur' : '')), g = el('button', 'go'); if (h.im) { const i = el('img'); i.src = h.im; i.alt = ''; g.append(i); } else g.append(el('div', 'no'));
      const n = el('span'); n.textContent = h.s.name; g.append(n); g.onclick = () => { closeModal(); if (!cur) load(id); }; d.append(g);
      const btn = (ic, l, fn) => { const b = el('button', 'ic', icon(ic)); b.setAttribute('aria-label', l); b.onclick = fn; d.append(b); };
      btn('pencil', '改名', () => rename(id)); if (!cur) btn('trash-2', '刪除', () => confirmBox(`刪除「${h.s.name.replace(/[<>&]/g, '')}」？無法復原`, '刪除', () => { delete store.list[id]; save(); houses(); })); s.append(d);
    });
    const o = el('button', 'wide main', icon('layout-panel-left') + '挑房型，蓋新的'); o.style.marginTop = '12px'; o.onclick = plans; s.append(o);
    s.append(el('h3', '', '備份')); const w = el('div', 'two'), ex = el('button', 'wide', icon('download') + '匯出這間'), im = el('button', 'wide', icon('upload') + '匯入'); ex.onclick = () => { const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); download(u, S.name + '.json'); setTimeout(() => URL.revokeObjectURL(u), 5000); }; im.onclick = () => $('#file').click(); w.append(ex, im); s.append(w);
    if (S.floors.length > 1) { const b = el('button', 'wide', icon('trash-2') + `拆掉 ${S.floors.length} 樓`); b.style.marginTop = '8px'; b.onclick = () => { closeModal(); S.floors.pop(); ui.f = Math.min(ui.f, S.floors.length - 1); ui.sel = null; rebuild(); commit(); tray(); tip('已拆除，可按復原還原'); }; s.append(b); }
  });
}
function rename(id) { const h = store.list[id]; modal('房子名稱', (s) => { const i = el('input'); i.type = 'text'; i.maxLength = 20; i.value = h.s.name; i.setAttribute('aria-label', '房子名稱'); const b = el('button', 'wide', '儲存'); const go = () => { const v = i.value.trim(); if (!v) return i.focus(); if (id === store.cur) { S.name = v; commit(); } else { h.s.name = v; save(); } closeModal(); }; b.onclick = go; i.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) go(); }; s.append(i, b); }); }
$('#file').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let s = null; try { s = M.sanitize(JSON.parse(await f.text())); } catch { /* 格式錯誤 */ } if (!s) return tip('這不是小屋日和的備份檔'); closeModal(); create(s); tip('已匯入'); };

/* ---------- 走進去參觀 ---------- */
const walkCam = { yaw: 0, pitch: 0, to: null }, EYE = 1.5; let before = null; const keys = new Set();
function startWalk() {
  before = { p: camera.position.clone(), t: controls.target.clone() };
  ui.walk = true; ui.sel = ui.tool = ui.face = tween = slide = null; if (room) rebuild(); controls.enabled = false; document.body.classList.add('walking'); $('#walkbar').hidden = false;
  camera.fov = innerWidth < innerHeight ? 78 : 62; camera.near = 0.05;
  // 站到房間中離牆最遠的位置
  const F = S.floors[ui.f], enc = M.enclosed(F); let best = null, bs = -1;
  (room?.cells || enc).forEach((k) => { const [x, z] = k.split(',').map(Number); const free = !F.i.some((i) => !ITEMS[i.t].flat && !ITEMS[i.t].hang && ITEMS[i.t].wall == null && M.footprint(i, 0.25)(x + 0.5, z + 0.5)); const sc = M.region(F, x, z).cells.size + (free ? 50 : 0) + z * 0.3; if (sc > bs) { bs = sc; best = [x + 0.5, z + 0.5]; } });
  const [x, z] = best || [N / 2, N - 2]; camera.position.set(x, ui.f * H + 0.08 + EYE, z);
  const c = new THREE.Vector3(N / 2, 0, N / 2); if (best) { c.set(0, 0, 0); const q = [...M.region(F, Math.floor(x), Math.floor(z)).cells]; q.forEach((k) => { const [i, j] = k.split(",").map(Number); c.x += (i + 0.5) / q.length; c.z += (j + 0.5) / q.length; }); } walkCam.yaw = Math.atan2(x - c.x, z - c.z); if (Math.hypot(x - c.x, z - c.z) < 0.8) walkCam.yaw = 0; walkCam.pitch = -0.1; walkCam.to = null;
  resize(); applyView(); layers(); walkBtns(); tip('拖曳轉頭，點地板走過去');
}
function endWalk() { ui.walk = false; keys.clear(); controls.enabled = true; document.body.classList.remove('walking'); $('#walkbar').hidden = true; camera.fov = 32; camera.near = 0.5; camera.position.copy(before.p); controls.target.copy(before.t); if (room) { ui.f = room.f || 0; rebuild(); bars(); } resize(); controls.update(); applyView(); layers(); }
function walkBtns() { $('#wup').hidden = ui.f >= S.floors.length - 1; $('#wdown').hidden = ui.f <= 0; }
function walkFloor(d) { ui.f += d; const F = S.floors[ui.f], enc = [...M.enclosed(F)], h = M.stairHoles(S, ui.f); let k = Math.floor(camera.position.x) + ',' + Math.floor(camera.position.z); if (ui.f && (!F.t[k] || h.has(k))) { const c = enc.filter((q) => F.t[q] && !h.has(q)); if (c.length) k = c[c.length >> 1]; const [x, z] = k.split(',').map(Number); camera.position.x = x + 0.5; camera.position.z = z + 0.5; } camera.position.y = ui.f * H + 0.08 + EYE; walkCam.to = null; walkBtns(); applyView(); bars(); }
function walkTo(e) {
  const p = pick(e, 'item'); if (!p) return; const o = camera.position; let x = p.p.x, z = p.p.z;
  if (p.kind === 'wall') { const L = S.floors[p.f], m = M.mainEdge(L, p.k), w = L.w[m], q = M.pe(m); const through = w.o && OPENINGS[w.o].g === 'door' ? 0.9 : -0.6; if (through > 0) { const mid = OPENINGS[w.o].len / 2; q.o === 'h' ? (x = q.x + mid, z = q.z + Math.sign(q.z - o.z) * through) : (z = q.z + mid, x = q.x + Math.sign(q.x - o.x) * through); } else q.o === 'h' ? (z = q.z + Math.sign(q.z - o.z) * through) : (x = q.x + Math.sign(q.x - o.x) * through); }
  if (p.kind === 'roof') return; x = clamp(x, 0.2, N - 0.2); z = clamp(z, 0.2, N - 0.2);
  walkCam.to = { a: o.clone(), b: new THREE.Vector3(x, ui.f * H + (ui.f ? 0.08 : 0.05) + EYE, z), t: performance.now(), d: calm ? 1 : clamp(Math.hypot(x - o.x, z - o.z) * 260, 250, 1600) }; draw();
}

/* ---------- 返回鍵：逐層關閉 ---------- */
let guard = !!history.state?.guard, ignore = false;
const topLayer = () => (modalOn ? closeModal : ui.walk ? endWalk : ui.sel ? () => select(null) : ui.tool ? () => setTool(null) : ui.face ? () => { ui.face = null; applyView(); tray(); layers(); } : ui.room ? leave : ui.tab ? () => { ui.tab = null; tray(); layers(); } : null);
function layers() { if (ignore) return; const need = !!topLayer(); if (need && !guard) { history.pushState({ guard: 1 }, ''); guard = true; } else if (!need && guard) { ignore = true; history.back(); } }
addEventListener('popstate', () => { guard = !!history.state?.guard; if (ignore) { ignore = false; layers(); return; } const t = topLayer(); if (t) { t(); layers(); } });

/* ---------- 綁定 ---------- */
const plansBtn = el('button', 'pill', icon('layout-panel-left') + '房型'); plansBtn.id = 'plans'; plansBtn.onclick = plans; $('#house').after(plansBtn);
const roomBar = el('div'), roomName = el('button', 'nm'); roomBar.id = 'roombar'; roomBar.hidden = true; $('#top').prepend(roomBar);
{ const back = el('button', 'pill', icon('house') + '整棟'), nav = el('div', 'grp'), go = (ic, l, d) => { const b = el('button', 'ic', icon(ic)); b.setAttribute('aria-label', l); b.onclick = () => step(d); return b; }; back.onclick = leave; roomName.onclick = roomList; nav.append(go('chevron-left', '上一間', -1), roomName, go('chevron-right', '下一間', 1)); roomBar.append(back, nav); }
{ const b = el('button', 'ic lab'); b.id = 'turn'; b.onclick = () => fit(true, 1); $('#side').prepend(b); }
$('#undo').innerHTML = icon('undo-2'); $('#redo').innerHTML = icon('redo-2'); $('#undo').onclick = () => travel(-1); $('#redo').onclick = () => travel(1);
$('#house').onclick = houses; $('#view').onclick = () => { if (ui.sel) select(null); setView(ui.view === 'in' ? 'out' : 'in'); };
$('#cut').onclick = () => { ui.cut = !ui.cut; bars(); saveUI(); applyView(); };
$('#time').onclick = () => { ui.time = { day: 'dusk', dusk: 'night', night: 'day' }[ui.time]; bars(); saveUI(); applyView(); };
$('#walk').onclick = startWalk; $('#wexit').onclick = endWalk; $('#wup').innerHTML = icon('chevron-up'); $('#wdown').innerHTML = icon('chevron-down'); $('#wup').onclick = () => walkFloor(1); $('#wdown').onclick = () => walkFloor(-1);
$('#shot').onclick = () => { download(snapshot(0.92), S.name + (room ? '-' + room.name : '') + '.jpg'); tip('照片已儲存'); };
addEventListener('keydown', (e) => {
  if (e.target.matches?.('input')) return; const k = e.key.toLowerCase();
  if (ui.walk) { if (k === 'escape') endWalk(); else { keys.add(k); draw(); } return; }
  if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); travel(e.shiftKey ? 1 : -1); } else if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); travel(1); } else if (k === 'escape') topLayer()?.(); else if (modalOn) return; else if (k === 'r') rotateSel(); else if (k === 'delete' || k === 'backspace') removeSel();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear());
addEventListener('resize', resize);

const ease = (t) => 1 - (1 - t) ** 3; let last = 0;
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (ui.walk) {
    if (keys.size) { let f = 0, s = 0; if (keys.has('w') || keys.has('arrowup')) f = 1; if (keys.has('s') || keys.has('arrowdown')) f = -1; if (keys.has('a')) s = -1; if (keys.has('d')) s = 1; if (keys.has('arrowleft')) walkCam.yaw += dt * 1.6; if (keys.has('arrowright')) walkCam.yaw -= dt * 1.6; const y = walkCam.yaw, v = dt * 2.6; camera.position.x = clamp(camera.position.x + (-Math.sin(y) * f + Math.cos(y) * s) * v, 0.2, N - 0.2); camera.position.z = clamp(camera.position.z + (-Math.cos(y) * f - Math.sin(y) * s) * v, 0.2, N - 0.2); walkCam.to = null; dirty = true; }
    const t = walkCam.to; if (t) { const k = Math.min(1, (now - t.t) / t.d); camera.position.lerpVectors(t.a, t.b, k * k * (3 - 2 * k)); if (k === 1) { walkCam.to = null; lightUp(); } dirty = true; }
    camera.rotation.set(walkCam.pitch, walkCam.yaw, 0, 'YXZ');
  } else {
    if (tween) { const k = clamp((now - tween.t) / 520, 0, 1), q = ease(k); camera.position.lerpVectors(tween.a, tween.b, q); controls.target.lerpVectors(tween.c, tween.d, q); if (k === 1) tween = null; dirty = true; }
    if (slide) { const k = clamp((now - slide.t) / 420, 0, 1), q = ease(k); off = [0, 1].map((i) => slide.a[i] + (slide.b[i] - slide.a[i]) * q); if (k === 1) slide = null; setOff(); }
    controls.update();
    const key = (camera.position.x - controls.target.x > 0 ? 1 : 0) + ',' + (camera.position.z - controls.target.z > 0 ? 1 : 0); if (key !== camKey) applyView();
  }
  if (now < animUntil + 60) { for (const n of nodes.values()) if (n.userData.pop) { const k = clamp((now - n.userData.pop) / 240, 0, 1); n.scale.setScalar(0.7 + 0.3 * ease(k)); if (k === 1) n.userData.pop = 0; } shadow(); }
  if (bakeMore(ready && !ui.walk && !tween ? 12 : 4)) draw();
  if (!dirty) refine(now); else if (ready) { dirty = false; if (now - quiet < 60) clarity(dt); renderer.render(scene, camera); moveTags(); still.clear(); shown = fadeAt = 0; quiet = now; }
}

setControls(false);
for (const id in store.list) { const s = M.sanitize(store.list[id].s); if (s) store.list[id].s = s; else delete store.list[id]; }
if (store.list[store.cur]) load(store.cur); else if (Object.keys(store.list).length) load(Object.keys(store.list)[0]); else { create(TEMPLATES[2].f(), true); plans(); }
if (!modalOn && ui.view === 'in') hello();
layers(); warm(); requestAnimationFrame(loop);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
