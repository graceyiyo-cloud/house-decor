import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ICONS } from './icons.js';
import { Builder, MATS, meshesFrom } from './builder.js';
import { PALETTE, WALLS, FLOORS, ROOFS, GROUNDS, swatch } from './finish.js';
import { ITEMS, GROUPS } from './items.js';
import { OPENINGS } from './openings.js';
import { buildFloor, buildRoof, buildRail } from './house.js';
import * as M from './model.js';
import { TEMPLATES } from './templates.js';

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
const ui = { view: 'out', f: 0, tab: null, tool: null, time: 'day', cut: true, sel: null, walk: false, grp: { build: '', open: 'door', floor: 'in', indoor: 'living', garden: 'green', roof: 's' }, wall: 'paint', wallC: '#a9bba0', whole: true, floor: 'plank', floorC: null, openC: null, railC: null };
try { const u = JSON.parse(localStorage.getItem(KEY + '.ui')); if (u) { ui.view = u.view === 'in' ? 'in' : 'out'; ui.f = u.f | 0; ui.time = ['day', 'dusk', 'night'].includes(u.time) ? u.time : 'day'; ui.cut = u.cut !== false; } } catch { /* 略 */ }

function save() {
  store.list[store.cur] = { ...store.list[store.cur], s: S, at: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(store)); saveBad = false; } catch { if (!saveBad) tip('儲存空間已滿，請先匯出並刪除不用的房子'); saveBad = true; }
}
const saveUI = () => { try { localStorage.setItem(KEY + '.ui', JSON.stringify({ view: ui.view, f: ui.f, time: ui.time, cut: ui.cut })); } catch { /* 略 */ } };

/* ---------- 場景 ---------- */
const canvas = $('#c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch { document.body.innerHTML = '<p style="padding:40px">這個瀏覽器無法顯示 3D，請改用新版 Chrome 或 Samsung Internet。</p>'; throw new Error('no webgl'); }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#dbe7e3');
const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 200);
const controls = new OrbitControls(camera, canvas.parentNode ? canvas : undefined);
const hemi = new THREE.HemisphereLight('#ffffff', '#d9d2c4', 2), sun = new THREE.DirectionalLight('#fff4e2', 2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 });
sun.position.set(N / 2 + 9, 24, N / 2 + 14); sun.target.position.set(N / 2, 0, N / 2);
scene.add(hemi, sun, sun.target);
const lamps = Array.from({ length: 6 }, () => { const l = new THREE.PointLight('#ffd59a', 0, 6, 1.6); scene.add(l); return l; });

const land = new THREE.Group(); scene.add(land);
const world = new THREE.Group(); scene.add(world);
const grid = new THREE.GridHelper(N, N, '#ffffff', '#ffffff'); grid.material.transparent = true; grid.material.opacity = 0.55; grid.position.set(N / 2, 0, N / 2); grid.visible = false; scene.add(grid);
const pre = new THREE.Group(); scene.add(pre);
const preMat = new THREE.MeshBasicMaterial({ color: '#7d9a83', transparent: true, opacity: 0.55, depthTest: false }), delMat = new THREE.MeshBasicMaterial({ color: '#cf7f79', transparent: true, opacity: 0.6, depthTest: false }), unit = new THREE.BoxGeometry(1, 1, 1);
const selBox = new THREE.LineSegments(new THREE.EdgesGeometry(unit), new THREE.LineBasicMaterial({ color: '#c26f69', depthTest: false, transparent: true })); selBox.visible = false; selBox.renderOrder = 9; scene.add(selBox);

let dirty = true, animUntil = 0;
const draw = () => { dirty = true; };
const shadow = () => { renderer.shadowMap.needsUpdate = true; dirty = true; };
const disposeGroup = (g) => g.traverse((o) => { if (o.isMesh && !o.userData.shared) o.geometry.dispose(); });

function buildLand() {
  disposeGroup(land); land.clear();
  const g = GROUNDS[S.ground] || GROUNDS.grass;
  const top = new THREE.Mesh(new RoundedBoxGeometry(N + 2.4, 0.5, N + 2.4, 4, 0.24), new THREE.MeshLambertMaterial({ color: g.c })); top.position.set(N / 2, -0.251, N / 2); top.receiveShadow = true;
  const soil = new THREE.Mesh(new RoundedBoxGeometry(N + 1.9, 1.1, N + 1.9, 4, 0.5), new THREE.MeshLambertMaterial({ color: g.side })); soil.position.set(N / 2, -0.8, N / 2);
  land.add(top, soil);
  const tuft = new THREE.InstancedMesh(new THREE.ConeGeometry(0.045, 0.05, 5), new THREE.MeshLambertMaterial({ color: new THREE.Color(g.c).multiplyScalar(0.86) }), 260), m = new THREE.Matrix4();
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) tuft.setMatrixAt(i, m.makeTranslation(r() * N, 0.018, r() * N));
  land.add(tuft);
}

let built = [], roofs = [], nodes = new Map();
const geoCache = new Map();
function itemGroup(t, c) {
  const k = t + c;
  if (!geoCache.has(k)) { const b = new Builder(c); ITEMS[t].b(b); geoCache.set(k, b.geometries()); }
  const g = new THREE.Group(), gs = geoCache.get(k);
  for (const l in gs) { const m = new THREE.Mesh(gs[l], MATS[l]); m.userData.shared = 1; m.castShadow = l !== 'glass' && !ITEMS[t].flat; m.receiveShadow = l === 'solid'; g.add(m); }
  return g;
}
function rebuild() {
  M.cleanup(S);
  for (const b of built) { disposeGroup(b.root); world.remove(b.root); }
  for (const r of roofs) { disposeGroup(r); world.remove(r); }
  built = S.floors.map((_, f) => { const b = buildFloor(S, f); b.root.userData.f = f; world.add(b.root); return b; });
  buildRoofs(); syncItems(); applyView();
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
    if (n && n.userData.k !== it.t + it.c) { world.remove(n); n = null; }
    if (!n) { n = itemGroup(it.t, it.c); n.userData.k = it.t + it.c; nodes.set(it.id, n); world.add(n); }
    n.userData.item = it; n.userData.f = f; placeNode(n, f, it);
  }));
  for (const [id, n] of nodes) if (!live.has(id)) { world.remove(n); nodes.delete(id); }
}

/* 檢視狀態：室內時隱藏屋頂與樓上，並降下擋住視線的牆 */
let camKey = '';
function applyView() {
  const inn = ui.view === 'in' && !ui.walk;
  const dx = camera.position.x - controls.target.x, dz = camera.position.z - controls.target.z;
  camKey = (dx > 0 ? 1 : 0) + ',' + (dz > 0 ? 1 : 0);
  built.forEach((b, f) => {
    b.root.visible = !inn || f <= ui.f;
    for (const c of b.classes) {
      const lowOn = inn && ui.cut && f === ui.f && ((c.o === 'h' ? dz : dx) > 0 ? c.nf : c.pf);
      c.full.visible = !lowOn; c.low.visible = !!lowOn; c.isLow = !!lowOn;
    }
  });
  roofs.forEach((r) => { r.visible = !inn; });
  for (const n of nodes.values()) {
    const it = n.userData.item, f = n.userData.f;
    let v = !inn || f <= ui.f;
    if (v && inn && ui.cut && f === ui.f && it.e) { const e = M.pe(it.e), b = built[f], nf = b.inside(...(e.o === 'h' ? [e.x, e.z - 1] : [e.x - 1, e.z])) ? 1 : 0, pf = b.inside(e.x, e.z) ? 1 : 0; if ((e.o === 'h' ? dz : dx) > 0 ? nf : pf) v = false; }
    if (ui.sel?.id === it.id) v = true;
    n.visible = v;
  }
  grid.position.y = ui.f * H + 0.1; grid.visible = !ui.walk && !!ui.tool && DRAW.has(ui.tool.k);
  lightUp(); showSel(); shadow();
}
const TIMES = {
  day: { bg: '#dbe7e3', h: 2.45, hc: '#ffffff', s: 1.9, sc: '#fff3df', glow: 0.1, n: '白天', i: 'sun' },
  dusk: { bg: '#ecd6cc', h: 1.55, hc: '#ffe9dc', s: 1.5, sc: '#ffc49a', glow: 0.55, n: '黃昏', i: 'sunset' },
  night: { bg: '#435064', h: 0.75, hc: '#aebfdc', s: 0.4, sc: '#b9c9ea', glow: 1, n: '夜晚', i: 'moon' },
};
function lightUp() {
  const t = TIMES[ui.time];
  scene.background.set(t.bg); hemi.intensity = t.h; hemi.color.set(t.hc); sun.intensity = t.s; sun.color.set(t.sc);
  MATS.glow.emissiveIntensity = t.glow; MATS.glass.emissive.set('#ffd48c'); MATS.glass.emissiveIntensity = ui.time === 'night' && ui.view === 'out' ? 0.75 : ui.time === 'dusk' ? 0.2 : 0;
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
  save(); bars();
}
const edit = (fn) => { fn(S.floors[ui.f]); rebuild(); commit(); };
function travel(d) {
  if (!hist[hi + d]) return;
  hi += d; const g = S.ground, nf = S.floors.length; S = JSON.parse(hist[hi]); ui.f = Math.min(ui.f, S.floors.length - 1);
  if (S.floors.length > nf) ui.f = S.floors.length - 1;
  if (ui.sel) select(null);
  if (g !== S.ground) buildLand();
  rebuild(); save(); bars(); tray();
}
function load(id) {
  store.cur = id; S = store.list[id].s; ui.f = clamp(ui.f, 0, S.floors.length - 1); ui.sel = null; ui.tool = null;
  hist = [JSON.stringify(S)]; hi = 0; buildLand(); rebuild(); save(); bars(); tray(); fit(false);
}
function create(s) { const id = M.nid(); store.list[id] = { s, at: Date.now() }; ui.f = 0; load(id); }

/* ---------- 鏡頭 ---------- */
let dockH = 0, tween = null; const DOCK = 210; // 固定預留高度，選取物件時畫面才不會跳動
const wideUI = () => innerWidth >= 900;
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  dockH = ui.walk ? 0 : $('#dock').offsetHeight;
  document.documentElement.style.setProperty('--dock', dockH + 'px');
  if (ui.walk) camera.clearViewOffset(); else if (wideUI()) camera.setViewOffset(w, h, -180, 0, w, h); else camera.setViewOffset(w, h, w < 600 ? 26 : 0, DOCK / 2 - 20, w, h);
  camera.updateProjectionMatrix(); draw();
}
function bounds() {
  const b = new THREE.Box3(), F = ui.view === 'in' ? [S.floors[ui.f]] : S.floors;
  F.forEach((f) => { for (const k in f.t) { const [x, z] = k.split(',').map(Number); b.expandByPoint(new THREE.Vector3(x, 0, z)); b.expandByPoint(new THREE.Vector3(x + 1, 0, z + 1)); } for (const k in f.w) if (f.w[k].k === 'wall') { const e = M.pe(k); b.expandByPoint(new THREE.Vector3(e.x, 0, e.z)); } });
  if (b.isEmpty() || b.max.x - b.min.x < 3) b.set(new THREE.Vector3(5, 0, 5), new THREE.Vector3(15, 0, 15));
  return b;
}
function fit(anim = true) {
  const inn = ui.view === 'in', b = bounds(), c = b.getCenter(new THREE.Vector3());
  let size = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
  if (inn) { // 室內只框住房間
    const enc = M.enclosed(S.floors[ui.f]); if (enc.size) { const q = new THREE.Box3(); enc.forEach((k) => { const [x, z] = k.split(',').map(Number); q.expandByPoint(new THREE.Vector3(x, 0, z)); q.expandByPoint(new THREE.Vector3(x + 1, 0, z + 1)); }); q.getCenter(c); size = Math.max(q.max.x - q.min.x, q.max.z - q.min.z) + 1; }
  } else { size = Math.max(size, 15); c.set(N / 2, 0, N / 2); }
  const free = wideUI() ? Math.min((innerWidth - 420) / innerHeight, 1.1) : Math.min(1, innerWidth / innerHeight * 0.95);
  const dist = size * (inn ? 1.15 : 1.05) / (2 * Math.tan(THREE.MathUtils.degToRad(16)) * Math.min(1, free)) * 1.12;
  const dir = new THREE.Vector3().subVectors(camera.position, controls.target); let az = Math.atan2(dir.x, dir.z); if (!anim) az = 0.6;
  const el = inn ? 0.95 : 0.5;
  c.y = ui.view === 'in' ? ui.f * H : S.floors.length * H * 0.4;
  const p = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(clamp(dist, 8, 72)).add(c);
  if (!anim || calm) { controls.target.copy(c); camera.position.copy(p); controls.update(); applyView(); } else tween = { t: performance.now(), a: camera.position.clone(), b: p, c: controls.target.clone(), d: c };
}
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, minDistance: 4, maxDistance: 80, maxPolarAngle: 1.5, screenSpacePanning: false });
controls.addEventListener('change', () => { draw(); const t = controls.target; t.x = clamp(t.x, 0, N); t.z = clamp(t.z, 0, N); });
function setControls(draws) {
  controls.touches = { ONE: draws ? -1 : THREE.TOUCH.ROTATE, TWO: draws ? THREE.TOUCH.DOLLY_ROTATE : THREE.TOUCH.DOLLY_PAN };
  controls.mouseButtons = { LEFT: draws ? -1 : THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.PAN, RIGHT: draws ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN };
}

/* ---------- 點選判定 ---------- */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function aim(e) { ptr.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); camera.updateMatrixWorld(); ray.setFromCamera(ptr, camera); }
function ground(e, y) { aim(e); plane.constant = -y; return ray.ray.intersectPlane(plane, new THREE.Vector3()); }
function pick(e, skip) {
  aim(e); const list = [];
  world.traverseVisible((o) => { if (o.isMesh) list.push(o); });
  for (const h of ray.intersectObjects(list, false)) {
    let o = h.object, wall = false, slab = false;
    for (; o && o !== world; o = o.parent) {
      if (o.userData.item) { if (skip === 'item' || o.userData.item.id === skip) break; return { kind: 'item', f: o.userData.f, it: o.userData.item, p: h.point }; }
      if (o.userData.roof) return { kind: 'roof', p: h.point };
      if (o.userData.wall) wall = true; if (o.userData.slab) slab = true;
      if (o.userData.f != null && !o.userData.item) {
        const f = o.userData.f;
        if (slab) return { kind: 'floor', f, p: h.point };
        if (wall) { const k = nearEdge(S.floors[f], h.point.x, h.point.z, 0.6, true); if (!k) break; const ed = M.pe(k), n = h.face.normal, v = ed.o === 'h' ? n.z : n.x, cam = ed.o === 'h' ? camera.position.z - ed.z : camera.position.x - ed.x; return { kind: 'wall', f, k, side: (Math.abs(v) > 0.5 ? v : cam) > 0 ? 'b' : 'a', p: h.point }; }
      }
    }
  }
  const g = ground(e, 0); return g ? { kind: 'ground', f: 0, p: g } : null;
}
function nearEdge(F, x, z, max = 0.45, exist = false) {
  let best = null, bd = max;
  const X = Math.floor(x), Z = Math.floor(z);
  for (let i = X - 1; i <= X + 1; i++) for (let j = Z - 1; j <= Z + 1; j++) for (const o of ['h', 'v']) {
    if (!M.edgeOk(o, i, j) || (exist && !F.w[M.ek(o, i, j)])) continue;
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
  const h = { room: '在地上拖曳，拉出房間大小', balcony: '沿著外牆拖曳，拉出陽台', edge: '沿格線拖曳；點一下放一格', demo: '點牆、門窗或家具拆除；拖曳可拆一整排', open: '點牆面裝上', paint: ui.whole ? '點牆面，整間一起換' : '點牆面，只換一格', floor: '點房間鋪滿，拖曳鋪範圍', unfloor: '拖曳移除地板' }[t.k];
  if (h && !seenHint[t.k]) { seenHint[t.k] = 1; tip(h + (DRAW.has(t.k) ? (matchMedia('(pointer:coarse)').matches ? '（雙指轉視角）' : '（右鍵轉視角）') : '')); }
}
const curRail = () => (['rail', 'iron', 'glass'].includes(ui.lastRail) ? ui.lastRail : 'rail');
const floorFin = () => ui.floor + '|' + (ui.floorC || FLOORS[ui.floor].c);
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
  if (!t && ui.sel?.id) {
    const p = pick(e);
    if (p?.kind === 'item' && p.it.id === ui.sel.id) {
      const it = p.it, y = ITEMS[it.t].wall != null ? null : nodes.get(it.id).position.y, g = y != null && ground(e, y);
      act.m = 'move'; act.it = it; act.y = y; act.off = g ? { x: it.x - g.x, z: it.z - g.z } : { x: 0, z: 0 };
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
  if (act.m === 'move' && act.far) moveItem(e);
});
const finish = (e) => {
  ptrs.delete(e.pointerId);
  const a = act; if (!a || (a.id != null && a.id !== e.pointerId)) return;
  act = null; clearPre();
  if (e.type === 'pointercancel') { if (a.m === 'move') { S = JSON.parse(hist[hi]); rebuild(); } return; }
  const tap = !a.far && e.timeStamp - a.t < 600;
  if (a.m === 'look') { if (tap) walkTo(e); return; }
  if (a.m === 'draw') { a.far ? applyDraw(a) : tapDraw(e, a); return; }
  if (a.m === 'move') { setControls(false); if (a.far) { shadow(); lightUp(); commit(); } return; }
  if (tap) onTap(e);
};
canvas.addEventListener('pointerup', finish); canvas.addEventListener('pointercancel', finish);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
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
function applyDraw(a) {
  const t = ui.tool, F = S.floors[ui.f]; if (!t) return;
  if (t.k === 'room') { const r = M.rectOf(vert(a.a), vert(a.b)); if (r.x1 === r.x0 || r.z1 === r.z0) return tip('房間至少要 1 × 1 格'); edit((f) => M.room(f, r)); }
  if (t.k === 'balcony') edit((f) => M.balcony(f, cellRect(a.a, a.b), curRail()));
  if (t.k === 'edge') { const ks = edgesOf(a); if (ks.length) edit((f) => M.addWalls(f, ks, t.kind)); }
  if (t.k === 'demo') { const ks = edgesOf(a).filter((k) => F.w[k]); if (ks.length) edit((f) => ks.forEach((k) => M.removeEdge(f, k))); }
  if (t.k === 'floor' || t.k === 'unfloor') { const r = cellRect(a.a, a.b), fin = floorFin(); edit((f) => { for (let x = r.x0; x < r.x1; x++) for (let z = r.z0; z < r.z1; z++) t.k === 'floor' ? (f.t[x + ',' + z] = fin) : delete f.t[x + ',' + z]; }); }
}
function tapDraw(e, a) {
  const t = ui.tool, F = S.floors[ui.f], g = a.a;
  if (t.k === 'room') return tip('拖曳拉出房間大小');
  if (!M.inLot(Math.floor(g.x), Math.floor(g.z)) && t.k !== 'demo') return;
  if (t.k === 'balcony') return edit((f) => M.balcony(f, cellRect(g, g), curRail()));
  if (t.k === 'edge') { const k = nearEdge(F, g.x, g.z, 0.5); if (k) edit((f) => M.addWalls(f, [k], t.kind)); return; }
  if (t.k === 'demo') {
    const p = pick(e); if (!p) return;
    if (p.kind === 'item') return edit(() => { const L = S.floors[p.f]; L.i = L.i.filter((i) => i !== p.it); });
    if (p.kind === 'wall') return edit(() => { const L = S.floors[p.f], m = M.mainEdge(L, p.k); L.w[m]?.o ? M.clearOpening(L, m) : M.removeEdge(L, p.k); });
    const k = nearEdge(F, g.x, g.z, 0.3, true); if (k) edit((f) => M.removeEdge(f, k)); return;
  }
  const c = Math.floor(g.x) + ',' + Math.floor(g.z), enc = M.enclosed(F);
  if (t.k === 'unfloor') return edit((f) => { delete f.t[c]; });
  const [x, z] = c.split(',').map(Number), cells = enc.has(c) ? M.region(F, x, z).cells : M.sameTiles(F, c);
  edit((f) => { for (const k of cells) f.t[k] = floorFin(); });
}
function onTap(e) {
  const t = ui.tool, p = pick(e, t ? 'item' : null); if (!p) return;
  if (t?.k === 'open') {
    if (p.kind !== 'wall') return tip('請點在牆面上');
    const d = OPENINGS[t.id], L = S.floors[p.f];
    if (L.w[p.k]?.k !== 'wall') return tip('門窗要裝在牆上');
    const at = M.setOpening(L, p.k, t.id, d.len, ui.openC || d.c);
    if (!at) return tip('這裡需要連續兩格空牆');
    rebuild(); commit(); return;
  }
  if (t?.k === 'paint') { if (p.kind !== 'wall') return tip('請點在牆面上'); M.paint(S.floors[p.f], p.k, p.side, wallFin(), ui.whole); rebuild(); commit(); return; }
  if (p.kind === 'item') return select({ f: p.f, id: p.it.id });
  if (p.kind === 'wall') { const L = S.floors[p.f], m = M.mainEdge(L, p.k); if (L.w[m]?.o) return select({ f: p.f, k: m }); }
  if (ui.sel) select(null);
}

/* ---------- 選取與移動 ---------- */
const selItem = () => (ui.sel?.id ? S.floors[ui.sel.f].i.find((i) => i.id === ui.sel.id) : null);
function select(s) { ui.sel = s; if (s) { ui.tool = null; setControls(false); } applyView(); tray(); layers(); }
function showSel() {
  const s = ui.sel; selBox.visible = false; if (!s || ui.walk) return;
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
    M.attach(it, k, side, snap(M.pe(k).o === 'h' ? pt.x : pt.z));
  } else {
    const g = ground(e, act.y); if (!g) return;
    it.x = clamp(snap(g.x + act.off.x), 0, N); it.z = clamp(snap(g.z + act.off.z), 0, N);
    if (d.stair) stairSnap(it);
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
    it.r = (it.r + 8 - st) % 8; if (d.stair) stairSnap(it);
    for (const o of rs) { const x = o.x - it.x, z = o.z - it.z; o.x = it.x + x * Math.cos(a) + z * Math.sin(a); o.z = it.z - x * Math.sin(a) + z * Math.cos(a); o.r = (o.r + 8 - st) % 8; }
  }
  rebuild(); commit();
}
function removeSel() { const s = ui.sel; if (!s) return; const F = S.floors[s.f]; if (s.id) F.i = F.i.filter((i) => i.id !== s.id); else M.clearOpening(F, s.k); ui.sel = null; rebuild(); commit(); tray(); layers(); }
function addItem(t) {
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
  F.i.push(it); rebuild(); commit(); select({ f, id: it.id });
  const p = new THREE.Vector3(it.x, f * H, it.z).project(camera); // 不在畫面內就把鏡頭帶過去
  if (Math.abs(p.x) > 0.8 || p.y > 0.85 || p.y < -1 + 2 * (dockH + 30) / innerHeight) { const pb = tween?.b || camera.position, pd = tween?.d || controls.target, dl = new THREE.Vector3(it.x - pd.x, 0, it.z - pd.z); tween = { t: performance.now(), a: camera.position.clone(), b: pb.clone().add(dl), c: controls.target.clone(), d: pd.clone().add(dl) }; }
  if (!calm) { nodes.get(it.id).userData.pop = performance.now(); animUntil = performance.now() + 260; }
  if (!seenHint.move) { seenHint.move = 1; tip('拖曳物件可以移動'); }
}

/* ---------- 縮圖 ---------- */
let tr, ts, tc; const thumbs = {};
function thumb(key, make) {
  if (thumbs[key]) return thumbs[key];
  if (!tr) {
    tr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); tr.setSize(168, 154, false);
    ts = new THREE.Scene(); ts.add(new THREE.HemisphereLight('#fff', '#e5ded2', 2.2)); const l = new THREE.DirectionalLight('#fff4e2', 1.8); l.position.set(2, 4, 3); ts.add(l); tc = new THREE.PerspectiveCamera(24, 168 / 154, 0.1, 60);
  }
  const g = make(); ts.add(g);
  const sp = new THREE.Box3().setFromObject(g).getBoundingSphere(new THREE.Sphere()), d = sp.radius / Math.sin(0.2);
  tc.position.copy(sp.center).add(new THREE.Vector3(0.5, 0.42, 1).normalize().multiplyScalar(d)); tc.lookAt(sp.center);
  tr.render(ts, tc); ts.remove(g);
  return (thumbs[key] = tr.domElement.toDataURL());
}
const pic = (src) => `<img src="${src}" alt="" draggable="false">`;
const itemPic = (t) => pic(thumb(t, () => itemGroup(t, ITEMS[t].c)));
const openPic = (t) => pic(thumb('o' + t, () => { const b = new Builder(OPENINGS[t].c); OPENINGS[t].b(b, 1); return meshesFrom(b, new THREE.Group()); }));
const railPic = (k) => pic(thumb('r' + k, () => { const b = new Builder(); if (k === 'wall') b.box(1.6, 1.5, 0.14, 0.5, 0, 0, '#f7f3ec', 0.01); else for (const i of [0, 1]) { b.base = new THREE.Matrix4().makeTranslation(i, 0, 0); buildRail(b, k, { hedge: '#8fa983', iron: '#55534f', glass: '#cdb59a' }[k] || '#dcc9b0'); } return meshesFrom(b, new THREE.Group()); }));
const roofPic = (s) => pic(thumb('f' + s, () => { const h = M.newHouse(''); M.room(h.floors[0], { x0: 7, z0: 8, x1: 13, z1: 12 }); h.roof = { s, p: 'shingle', c: '#c98f8a' }; const g = new THREE.Group(); const b = new Builder(); b.box(6, 2.6, 4, 10, 0, 10, '#f7f3ec', 0); meshesFrom(b, g); g.add(buildRoof(h, 0)); return g; }));

/* ---------- 介面 ---------- */
const TABS = [['build', '格局', 'brick-wall'], ['open', '門窗', 'door-open'], ['wall', '牆面', 'paint-roller'], ['floor', '地板', 'grid-3x3'], ['indoor', '家具', 'sofa'], ['garden', '庭院', 'trees'], ['roof', '屋頂', 'house']];
let tipT;
function tip(s) { const t = $('#tip'); t.textContent = s; t.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => t.classList.remove('on'), 2600); }
const row = (cls = '') => el('div', 'row ' + cls);
function chip(r, label, on, fn, ic) { const b = el('button', 'chip', (ic ? icon(ic) : '') + label); b.setAttribute('aria-pressed', !!on); b.onclick = fn; r.append(b); }
function tile(r, label, inner, on, fn) { const b = el('button', 'tile'); const p = el('div', 'pic'); typeof inner === 'string' ? (p.innerHTML = inner) : p.append(inner); b.append(p, label); b.setAttribute('aria-pressed', !!on); b.onclick = fn; r.append(b); }
function colors(cur, fn) {
  const r = row('cols'); r.dataset.keep = 'col';
  for (const c of PALETTE) { const b = el('button', 'sw'); b.style.background = c; b.setAttribute('aria-label', '顏色 ' + c); b.setAttribute('aria-pressed', c === cur); b.onclick = () => fn(c); r.append(b); }
  const a = el('label', 'sw any'); if (cur && !PALETTE.includes(cur)) { a.style.background = cur; a.setAttribute('aria-pressed', true); }
  const i = el('input'); i.type = 'color'; i.value = cur || '#ffffff'; i.setAttribute('aria-label', '自訂顏色'); i.onchange = () => fn(i.value); a.append(i); r.append(a); return r;
}
let lastTray = '';
function tray() {
  const box = $('#tray'), key = ui.sel ? 'sel' + (ui.sel.id || ui.sel.k) : ui.tab + JSON.stringify(ui.grp);
  const keep = key === lastTray ? [...box.querySelectorAll('.row')].map((r) => r.scrollLeft) : []; const top = key === lastTray ? box.scrollTop : 0; lastTray = key;
  box.innerHTML = '';
  if (ui.sel) inspector(box); else if (ui.tab) PANELS[ui.tab](box);
  box.querySelectorAll('.row').forEach((r, i) => { if (keep[i]) r.scrollLeft = keep[i]; }); box.scrollTop = top;
  document.querySelectorAll('#tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.t === ui.tab));
  resize();
}
function inspector(box) {
  const it = selItem(), F = S.floors[ui.sel.f], w = !it && F.w[ui.sel.k]; if (!it && !w?.o) { ui.sel = null; return; }
  const hd = el('div', 'sel'); hd.append(el('b', '', it ? ITEMS[it.t].n : OPENINGS[w.o].n)); const a = el('div', 'acts');
  const btn = (ic, lab, fn, c = '') => { const b = el('button', 'ic ' + c, icon(ic)); b.setAttribute('aria-label', lab); b.title = lab; b.onclick = fn; a.append(b); };
  if (it) {
    const d = ITEMS[it.t];
    if (d.wall != null || d.hang) for (const [ic, l, v] of [['arrow-up', '往上', 0.1], ['arrow-down', '往下', -0.1]]) btn(ic, l, () => { const base = d.wall ?? d.hang; it.y = clamp((it.y || 0) + v, 0.05 - base, 2.5 - base); rebuild(); commit(); });
    if (!d.hang) btn('rotate-cw', d.wall != null ? '換到牆的另一面' : '旋轉', rotateSel);
    btn('copy', '複製', () => { const c = { ...it, id: M.nid() }; if (it.e) { const e = M.pe(it.e); M.attach(c, it.e, it.s, (e.o === 'h' ? it.x : it.z) + d.w * 0.6); } else { const s = d.stair ? 1 : 0.1 + d.w; c.x = clamp(it.x + s, 0.5, N - 0.5); } F.i.push(c); rebuild(); commit(); select({ f: ui.sel.f, id: c.id }); });
  }
  btn('trash-2', '刪除', removeSel); btn('check', '完成', () => select(null), 'ok'); hd.append(a); box.append(hd);
  box.append(colors(it ? it.c : w.oc, (c) => { if (it) it.c = c; else w.oc = c; rebuild(); commit(); tray(); }));
}
const PANELS = {
  build(b) {
    const r = row(), t = ui.tool, on = (k, kind) => t?.k === k && t.kind === kind, use = (k, kind) => () => setTool(on(k, kind) ? null : { k, kind });
    tile(r, '房間', icon('square-dashed'), on('room'), use('room')); tile(r, '陽台', railPic('rail'), on('balcony'), use('balcony'));
    tile(r, '拆除', icon('eraser'), on('demo'), use('demo'));
    for (const k in M.RAILS) tile(r, M.RAILS[k].n, railPic(k), on('edge', k), () => { ui.lastRail = k; use('edge', k)(); });
    for (const k of ['stair', 'pillar']) tile(r, ITEMS[k].n, itemPic(k), false, () => addItem(k));
    b.append(r);
  },
  open(b) {
    const c = row(), g = ui.grp; chip(c, '門', g.open === 'door', () => { g.open = 'door'; tray(); }); chip(c, '窗', g.open === 'win', () => { g.open = 'win'; tray(); }); b.append(c);
    const r = row(); for (const k in OPENINGS) if (OPENINGS[k].g === g.open) tile(r, OPENINGS[k].n, openPic(k), ui.tool?.id === k, () => { ui.openC = null; setTool(ui.tool?.id === k ? null : { k: 'open', id: k }); }); b.append(r);
    if (ui.tool?.k === 'open') b.append(colors(ui.openC || OPENINGS[ui.tool.id].c, (x) => { ui.openC = x; tray(); }));
  },
  wall(b) {
    const c = row(); chip(c, '整間換', ui.whole, () => { ui.whole = true; tray(); }); chip(c, '只換一格', !ui.whole, () => { ui.whole = false; tray(); }); b.append(c);
    const r = row(); for (const k in WALLS) tile(r, WALLS[k].n, swatch('w', k, ui.wallC), ui.tool?.k === 'paint' && ui.wall === k, () => { ui.wall = k; setTool({ k: 'paint' }); }); b.append(r);
    b.append(colors(ui.wallC, (x) => { ui.wallC = x; setTool({ k: 'paint' }); }));
  },
  floor(b) {
    const g = ui.grp, c = row(); chip(c, '室內', g.floor === 'in', () => { g.floor = 'in'; tray(); }); chip(c, '戶外', g.floor === 'out', () => { g.floor = 'out'; tray(); }); b.append(c);
    const r = row(); for (const k in FLOORS) if (!!FLOORS[k].out === (g.floor === 'out')) { const on = ui.tool?.k === 'floor' && ui.floor === k; tile(r, FLOORS[k].n, swatch('f', k, on && ui.floorC ? ui.floorC : FLOORS[k].c), on, () => { ui.floor = k; ui.floorC = null; setTool(on ? null : { k: 'floor' }); }); }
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
  const c = row(), g = ui.grp; for (const [k, n] of GROUPS[set]) chip(c, n, g[set] === k, () => { g[set] = k; tray(); });
  if (set === 'garden') chip(c, '地面', g.garden === 'ground', () => { g.garden = 'ground'; tray(); });
  b.append(c); const r = row();
  if (g[set] === 'ground') for (const k in GROUNDS) tile(r, GROUNDS[k].n, (() => { const d = el('div'); d.style.cssText = `width:100%;height:100%;background:${GROUNDS[k].c}`; return d; })(), S.ground === k, () => { S.ground = k; buildLand(); draw(); commit(); tray(); });
  else for (const k in ITEMS) if (ITEMS[k].g === g[set]) tile(r, ITEMS[k].n, itemPic(k), false, () => addItem(k));
  b.append(r);
}
function setTab(t) {
  ui.tab = ui.tab === t && !ui.sel ? null : t; ui.sel = null; ui.tool = null; setControls(false);
  if (['build', 'floor', 'indoor'].includes(ui.tab)) setView('in'); if (['roof', 'garden'].includes(ui.tab)) setView('out');
  applyView(); tray(); layers();
}
function setView(v) { if (ui.view === v) return; ui.view = v; if (v === 'out' && S.floors[ui.f] && ui.tab === 'garden') ui.f = 0; bars(); saveUI(); applyView(); requestAnimationFrame(() => fit()); }
function setFloor(f) { ui.f = f; if (ui.sel) ui.sel = null; const y = f * H; if (ui.view === 'in') { const d = y - controls.target.y; controls.target.y = y; camera.position.y += d; } bars(); saveUI(); applyView(); tray(); layers(); }
const lab = (id, ic, text, aria) => { const b = $(id); b.innerHTML = icon(ic) + text; b.setAttribute('aria-label', aria || text); };
function bars() {
  $('#house').innerHTML = icon('house'); $('#house').append(S.name);
  $('#undo').disabled = hi <= 0; $('#redo').disabled = hi >= hist.length - 1;
  lab('#view', ui.view === 'in' ? 'sofa' : 'house', ui.view === 'in' ? '室內' : '外觀', ui.view === 'in' ? '目前室內，切換到外觀' : '目前外觀，切換到室內');
  lab('#cut', ui.cut ? 'brick-wall' : 'eye', ui.cut ? '透視' : '全牆', ui.cut ? '前牆已降低，切換成完整牆面' : '完整牆面，切換成降低前牆'); $('#cut').hidden = ui.view !== 'in';
  lab('#time', TIMES[ui.time].i, TIMES[ui.time].n); lab('#walk', 'footprints', '參觀'); lab('#shot', 'camera', '拍照');
  const s = $('#floors'); s.innerHTML = '';
  S.floors.forEach((_, f) => { const b = el('button', '', f + 1 + 'F'); b.setAttribute('aria-pressed', f === ui.f); b.setAttribute('aria-label', f + 1 + ' 樓'); b.onclick = () => setFloor(f); s.append(b); });
  if (S.floors.length < M.MAXF) { const b = el('button', '', icon('plus')); b.setAttribute('aria-label', '加蓋樓層'); b.onclick = askFloor; s.append(b); }
}

/* ---------- 視窗 ---------- */
let modalOn = false, focusBack;
function modal(title, fill) {
  const m = $('#modal'); m.innerHTML = ''; const s = el('div', 'sheet'); s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', title);
  const h = el('div', 'hd'); h.append(el('h2', '', title)); const x = el('button', 'ic', icon('x')); x.setAttribute('aria-label', '關閉'); x.onclick = closeModal; h.append(x); s.append(h); fill(s); m.append(s);
  if (!modalOn) focusBack = document.activeElement; m.hidden = false; modalOn = true; x.focus({ preventScroll: true }); layers();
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
function snapshot(w, h, q) { selBox.visible = false; grid.visible = false; renderer.render(scene, camera); const c = document.createElement('canvas'); c.width = w; c.height = h; const cw = canvas.width, ch = canvas.height, freeH = ui.walk || wideUI() ? ch : ch * (1 - dockH / innerHeight), k = Math.max(w / cw, h / freeH), sw = w / k, sh = h / k; c.getContext('2d').drawImage(canvas, (cw - sw) / 2, (freeH - sh) / 2, sw, sh, 0, 0, w, h); applyView(); return c.toDataURL('image/jpeg', q); }
function download(url, name) { const a = el('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); }
function houses() {
  try { store.list[store.cur].im = snapshot(252, 186, 0.7); } catch { /* 略 */ }
  modal('我的房子', (s) => {
    Object.entries(store.list).sort((a, b) => b[1].at - a[1].at).forEach(([id, h]) => {
      const cur = id === store.cur, d = el('div', 'house' + (cur ? ' cur' : '')), g = el('button', 'go'); if (h.im) { const i = el('img'); i.src = h.im; i.alt = ''; g.append(i); } else g.append(el('div', 'no'));
      const n = el('span'); n.textContent = h.s.name; g.append(n); g.onclick = () => { closeModal(); if (!cur) load(id); }; d.append(g);
      const btn = (ic, l, fn) => { const b = el('button', 'ic', icon(ic)); b.setAttribute('aria-label', l); b.onclick = fn; d.append(b); };
      btn('pencil', '改名', () => rename(id)); if (!cur) btn('trash-2', '刪除', () => confirmBox(`刪除「${h.s.name.replace(/[<>&]/g, '')}」？無法復原`, '刪除', () => { delete store.list[id]; save(); houses(); })); s.append(d);
    });
    s.append(el('h3', '', '蓋新房子')); const o = el('div', 'opts'); TEMPLATES.forEach((t) => { const b = el('button', '', t.n + `<small>${t.d}</small>`); b.onclick = () => { closeModal(); ui.view = t.n === '空地' ? 'in' : 'out'; create(t.f()); if (t.n === '空地') { ui.tab = null; setTab('build'); setTool({ k: 'room' }); } }; o.append(b); }); s.append(o);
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
  ui.walk = true; ui.sel = null; ui.tool = null; tween = null; controls.enabled = false; document.body.classList.add('walking'); $('#walkbar').hidden = false;
  camera.fov = innerWidth < innerHeight ? 78 : 62; camera.near = 0.05;
  // 站到房間中離牆最遠的位置
  const F = S.floors[ui.f], enc = M.enclosed(F); let best = null, bs = -1;
  enc.forEach((k) => { const [x, z] = k.split(',').map(Number); const free = !F.i.some((i) => !ITEMS[i.t].flat && !ITEMS[i.t].hang && ITEMS[i.t].wall == null && M.footprint(i, 0.25)(x + 0.5, z + 0.5)); const sc = M.region(F, x, z).cells.size + (free ? 50 : 0) + z * 0.3; if (sc > bs) { bs = sc; best = [x + 0.5, z + 0.5]; } });
  const [x, z] = best || [N / 2, N - 2]; camera.position.set(x, ui.f * H + 0.08 + EYE, z);
  const c = new THREE.Vector3(N / 2, 0, N / 2); if (best) { c.set(0, 0, 0); const q = [...M.region(F, Math.floor(x), Math.floor(z)).cells]; q.forEach((k) => { const [i, j] = k.split(",").map(Number); c.x += (i + 0.5) / q.length; c.z += (j + 0.5) / q.length; }); } walkCam.yaw = Math.atan2(x - c.x, z - c.z); if (Math.hypot(x - c.x, z - c.z) < 0.8) walkCam.yaw = 0; walkCam.pitch = -0.1; walkCam.to = null;
  resize(); applyView(); layers(); walkBtns(); tip('拖曳轉頭，點地板走過去');
}
function endWalk() { ui.walk = false; keys.clear(); controls.enabled = true; document.body.classList.remove('walking'); $('#walkbar').hidden = true; camera.fov = 32; camera.near = 0.5; camera.position.copy(before.p); controls.target.copy(before.t); resize(); controls.update(); applyView(); layers(); }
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
const topLayer = () => (modalOn ? closeModal : ui.walk ? endWalk : ui.sel ? () => select(null) : ui.tool ? () => setTool(null) : ui.tab ? () => { ui.tab = null; tray(); layers(); } : null);
function layers() { if (ignore) return; const need = !!topLayer(); if (need && !guard) { history.pushState({ guard: 1 }, ''); guard = true; } else if (!need && guard) { ignore = true; history.back(); } }
addEventListener('popstate', () => { guard = !!history.state?.guard; if (ignore) { ignore = false; layers(); return; } const t = topLayer(); if (t) { t(); layers(); } });

/* ---------- 綁定 ---------- */
for (const [t, n, i] of TABS) { const b = el('button', '', icon(i) + n); b.dataset.t = t; b.setAttribute('role', 'tab'); b.onclick = () => setTab(t); $('#tabs').append(b); }
$('#undo').innerHTML = icon('undo-2'); $('#redo').innerHTML = icon('redo-2'); $('#undo').onclick = () => travel(-1); $('#redo').onclick = () => travel(1);
$('#house').onclick = houses; $('#view').onclick = () => { if (ui.sel) select(null); setView(ui.view === 'in' ? 'out' : 'in'); };
$('#cut').onclick = () => { ui.cut = !ui.cut; bars(); saveUI(); applyView(); };
$('#time').onclick = () => { ui.time = { day: 'dusk', dusk: 'night', night: 'day' }[ui.time]; bars(); saveUI(); applyView(); };
$('#walk').onclick = startWalk; $('#wexit').onclick = endWalk; $('#wup').innerHTML = icon('chevron-up'); $('#wdown').innerHTML = icon('chevron-down'); $('#wup').onclick = () => walkFloor(1); $('#wdown').onclick = () => walkFloor(-1);
$('#shot').onclick = () => { const r = wideUI() ? [1600, 1200] : [1080, 1080]; download(snapshot(r[0], r[1], 0.92), S.name + '.jpg'); tip('照片已儲存'); };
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
    controls.update();
    const key = (camera.position.x - controls.target.x > 0 ? 1 : 0) + ',' + (camera.position.z - controls.target.z > 0 ? 1 : 0); if (key !== camKey) applyView();
  }
  if (now < animUntil + 60) { for (const n of nodes.values()) if (n.userData.pop) { const k = clamp((now - n.userData.pop) / 240, 0, 1); n.scale.setScalar(0.7 + 0.3 * ease(k)); if (k === 1) n.userData.pop = 0; } shadow(); }
  if (dirty) { dirty = false; renderer.render(scene, camera); }
}

setControls(false);
for (const id in store.list) { const s = M.sanitize(store.list[id].s); if (s) store.list[id].s = s; else delete store.list[id]; }
resize();
if (store.list[store.cur]) load(store.cur); else if (Object.keys(store.list).length) load(Object.keys(store.list)[0]); else create(TEMPLATES[0].f());
layers(); requestAnimationFrame(loop);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
