// 重拍選單小圖（img/t-*.webp）：改過物品、門窗、欄杆、屋頂的造型後執行
// npm i --no-save playwright-core → node tools/thumbs.mjs [組別 組別…]
import { chromium } from 'playwright-core';
import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url), dir = fileURLToPath(new URL('src/', root)), only = process.argv.slice(2);
const js = (await build({ bundle: true, format: 'iife', write: false, stdin: { resolveDir: dir, loader: 'js', contents: `
import * as THREE from 'three';
import { Builder, meshesFrom } from './builder.js'; import { ITEMS } from './items.js'; import { OPENINGS } from './openings.js'; import { buildRail, buildRoof } from './house.js'; import * as M from './model.js';
import { Still, makeEnv, envLevel, MATS } from './look.js'; import { SHEETS, COLS, RAILC } from './thumbs.js';
const W = 264, H = 242, c = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas: c, alpha: true, preserveDrawingBuffer: true }); r.setSize(W, H, false);
r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; makeEnv(r); envLevel(1);
const still = new Still(r), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, W / H, 0.1, 200), hemi = new THREE.HemisphereLight('#fbfdff', '#dcd9d2', 1.7), sun = new THREE.DirectionalLight('#fffaf2', 3);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; MATS.glow.emissiveIntensity = 0.2;
const base = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.16 })); base.receiveShadow = true; scene.add(hemi, sun, sun.target, base);
const make = (g, k) => {
  const b = new Builder(), out = new THREE.Group(); let floor = true;
  if (g === 'rail') { if (k === 'wall') b.box(1.6, 1.5, 0.14, 0.5, 0, 0, '#f7f3ec', 0.01); else for (const i of [0, 1]) { b.base = new THREE.Matrix4().makeTranslation(i, 0, 0); buildRail(b, k, RAILC[k] || '#dcc9b0'); } }
  else if (g === 'roof') { const h = M.newHouse(''); M.room(h.floors[0], { x0: 7, z0: 8, x1: 13, z1: 12 }); h.roof = { s: k, p: 'shingle', c: '#c98f8a' }; b.box(6, 2.6, 4, 10, 0, 10, '#f7f3ec', 0); out.add(buildRoof(h, 0)); }
  else if (OPENINGS[k]?.g === g) { b.main = OPENINGS[k].c; OPENINGS[k].b(b, 1); floor = false; }
  else { b.main = ITEMS[k].c; ITEMS[k].b(b); floor = ITEMS[k].wall == null && !ITEMS[k].hang; }
  return [meshesFrom(b, out), floor];
};
window.shoot = (g) => {
  const l = SHEETS[g], S = document.createElement('canvas'), x = S.getContext('2d'); S.width = COLS * W; S.height = Math.ceil(l.length / COLS) * H;
  l.forEach((k, i) => {
    const [o, floor] = make(g, k); scene.add(o); base.visible = floor; scene.updateMatrixWorld(true);
    const bx = new THREE.Box3().setFromObject(o), sp = bx.getBoundingSphere(new THREE.Sphere()), dir = new THREE.Vector3(0.5, 0.46, 1).normalize(), at = sp.center.clone(), v = new THREE.Vector3(); let D = sp.radius / 0.17; base.position.y = Math.min(0, bx.min.y) - 0.002;
    for (let n = 0; n < 6; n++) { // 讓物品剛好填滿格子
      cam.position.copy(at).addScaledVector(dir, D); cam.lookAt(at); cam.updateMatrixWorld(); const q = [9, 9, -9, -9];
      o.traverse((m) => { if (!m.isMesh) return; const P = m.geometry.attributes.position; for (let j = 0; j < P.count; j += 3) { v.fromBufferAttribute(P, j).applyMatrix4(m.matrixWorld).project(cam); q[0] = Math.min(q[0], v.x); q[1] = Math.min(q[1], v.y); q[2] = Math.max(q[2], v.x); q[3] = Math.max(q[3], v.y); } });
      v.set((q[0] + q[2]) / 2, (q[1] + q[3]) / 2, new THREE.Vector3().copy(at).project(cam).z).unproject(cam); at.copy(v); D *= Math.max((q[2] - q[0]) / 1.8, (q[3] - q[1]) / 1.74);
    }
    cam.position.copy(at).addScaledVector(dir, D); cam.lookAt(at); cam.updateMatrixWorld(); const R = sp.radius * 1.7 + 0.2; sun.target.position.copy(sp.center); sun.position.copy(sp.center).add(new THREE.Vector3(9, 24, 14).normalize().multiplyScalar(40)); Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 90 }); sun.shadow.camera.updateProjectionMatrix();
    still.size(W, H); still.clear(); for (let n = 0; n < 96; n++) still.sample(scene, cam, { sun, hemi, base, ao: 0.85 }, W, H); still.show('#ecf0ea', 1, null, 1.12, null, 0); x.drawImage(c, (i % COLS) * W, Math.floor(i / COLS) * H); scene.remove(o); o.traverse((m) => m.geometry?.dispose());
  });
  return S.toDataURL('image/webp', 0.9);
};
window.groups = Object.keys(SHEETS);` } })).outputFiles[0].text;
const b = await chromium.launch({ channel: 'msedge', args: ['--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('pageerror', (e) => { console.log(e.message); process.exitCode = 1; });
await p.setContent('<title>縮圖</title>'); await p.addScriptTag({ content: js });
for (const g of await p.evaluate(() => window.groups)) {
  if (only.length && !only.includes(g)) continue;
  const d = Buffer.from((await p.evaluate((g) => window.shoot(g), g)).split(',')[1], 'base64'); writeFileSync(fileURLToPath(new URL(`img/t-${g}.webp`, root)), d); console.log(g, Math.round(d.length / 1024) + ' KB');
}
await b.close();
