// 庭院的地面：草地、春天、秋天、雪地、沙灘
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GROUNDS, finishMat } from './finish.js';
import { N } from './model.js';

const TOP = 0.027; // 露台和小路高 3 公分，小物要更低才不會穿出來
const BITS = {
  blade: () => { // 一小叢草
    const p = [];
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4, r = 0.035 + (i % 3) * 0.016, h = TOP * (0.7 + (i % 3) * 0.15), x = Math.cos(a), z = Math.sin(a), w = 0.0065;
      p.push(x * 0.008 - z * w, 0, z * 0.008 + x * w, x * 0.008 + z * w, 0, z * 0.008 - x * w, x * r, h, z * r);
    }
    return flat(p);
  },
  flower: () => { const p = []; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; for (const d of [0.28, -0.28]) p.push(0, TOP - 0.004, 0, ...(d > 0 ? [Math.cos(a + d) * 0.026, TOP, Math.sin(a + d) * 0.026, Math.cos(a) * 0.03, TOP - 0.002, Math.sin(a) * 0.03] : [Math.cos(a) * 0.03, TOP - 0.002, Math.sin(a) * 0.03, Math.cos(a + d) * 0.026, TOP, Math.sin(a + d) * 0.026])); } return flat(p); },
  leaf: () => { // 微微捲起的落葉
    const L = [[-0.045, 0], [-0.02, 0.022], [0.012, 0.026], [0.05, 0]], p = [], y = (x, z) => 0.004 + Math.abs(z) * 0.55 + x * x * 4;
    for (let i = 0; i < 3; i++) for (const s of [1, -1]) { const [a, b] = L[i], [c, d] = L[i + 1], q = [[a, 0], [c, 0], [c, d * s], [a, b * s]].map(([x, z]) => [x, y(x, z), z]); for (const t of s > 0 ? [[0, 2, 1], [0, 3, 2]] : [[0, 1, 2], [0, 2, 3]]) for (const k of t) p.push(...q[k]); }
    return flat(p);
  },
  stone: () => new THREE.SphereGeometry(0.03, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.6, 0.8),
  mound: () => new THREE.SphereGeometry(0.2, 14, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.13, 0.75),
};
// 法線一律朝上：明暗和地面一致，只靠顏色分出層次
function flat(p) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); return g; }

const thin = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), soils = {};
thin.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize( vNormal );'); };
thin.shadowSide = THREE.FrontSide;

export function landParts(id) {
  const G = GROUNDS[id] || GROUNDS.grass, name = GROUNDS[id] ? id : 'grass', out = [];
  const box = new RoundedBoxGeometry(N + 2.4, 0.5, N + 2.4, 4, 0.24), P = box.attributes.position, uv = box.attributes.uv;
  for (let i = 0; i < P.count; i++) uv.setXY(i, P.getX(i) + P.getY(i), P.getZ(i) + P.getY(i));
  const top = new THREE.Mesh(box, finishMat('l', name + '|' + G.c)); top.position.set(N / 2, -0.251, N / 2); top.receiveShadow = true;
  const soil = new THREE.Mesh(new RoundedBoxGeometry(N + 1.9, 1.1, N + 1.9, 4, 0.5), soils[G.side] ||= new THREE.MeshLambertMaterial({ color: G.side })); soil.position.set(N / 2, -0.8, N / 2);
  out.push(top, soil);
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  for (const [kind, n, cols, lo = 0.75, hi = 1.15] of G.bits) {
    const t = new THREE.InstancedMesh(BITS[kind](), thin, n);
    for (let i = 0; i < n; i++) {
      const k = lo + r() * (hi - lo);
      t.setMatrixAt(i, m.compose(new THREE.Vector3(r() * N, 0, r() * N), q.setFromAxisAngle(up, r() * 6.283), new THREE.Vector3(k, Math.min(k, 1), k)));
      t.setColorAt(i, c.set(cols[r() * cols.length | 0]).multiplyScalar(0.94 + r() * 0.12));
    }
    t.receiveShadow = true; out.push(t);
  }
  return out;
}
