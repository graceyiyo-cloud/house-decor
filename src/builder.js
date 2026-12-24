// 把多個基本形狀合併成單一幾何（頂點色），一件家具只需 1～3 次繪製
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _v = new THREE.Vector3(), _s = new THREE.Vector3(), _n = new THREE.Matrix3(), _c = new THREE.Color();

export function shade(hex, k) {
  const c = new THREE.Color(hex);
  k < 0 ? c.multiplyScalar(1 + k) : c.lerp(new THREE.Color('#ffffff'), k);
  return '#' + c.getHexString();
}

export class Builder {
  constructor(main = '#ffffff') {
    this.main = main;
    this.base = null;
    this.layers = {};
  }
  color(c) {
    if (c === 'C') return this.main;
    if (c === 'D') return shade(this.main, -0.28);
    if (c === 'L') return shade(this.main, 0.45);
    return c;
  }
  add(geo, x, y, z, c, rot, scale) {
    let layer = 'solid';
    const i = c.indexOf(':');
    if (i > 0) { layer = c.slice(0, i); c = c.slice(i + 1); }
    const L = this.layers[layer] || (this.layers[layer] = { p: [], n: [], c: [] });
    if (rot) _q.setFromEuler(_e.set(rot[0], rot[1], rot[2])); else _q.identity();
    if (scale) _s.set(scale[0], scale[1], scale[2]); else _s.set(1, 1, 1);
    _m.compose(_v.set(x, y, z), _q, _s);
    if (this.base) _m.premultiply(this.base);
    _n.getNormalMatrix(_m);
    const g = geo.index ? geo.toNonIndexed() : geo;
    const P = g.attributes.position, N = g.attributes.normal;
    _c.set(this.color(c));
    for (let k = 0; k < P.count; k++) {
      _v.fromBufferAttribute(P, k).applyMatrix4(_m); L.p.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, k).applyMatrix3(_n).normalize(); L.n.push(_v.x, _v.y, _v.z);
      L.c.push(_c.r, _c.g, _c.b);
    }
    return this;
  }
  // y 一律為底部高度
  box(w, h, d, x, y, z, c, r = 0.03, rot) {
    r = Math.min(r, w / 2.1, h / 2.1, d / 2.1);
    const g = r > 0.008 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
    return this.add(g, x, y + h / 2, z, c, rot);
  }
  cyl(rt, rb, h, x, y, z, c, rot, seg = 18) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), x, y + h / 2, z, c, rot);
  }
  sph(r, x, y, z, c, scale, rot) {
    return this.add(new THREE.SphereGeometry(r, 16, 12), x, y, z, c, rot, scale);
  }
  blob(r, x, y, z, c, scale) {
    return this.add(new THREE.IcosahedronGeometry(r, 2), x, y, z, c, null, scale);
  }
  tor(r, t, x, y, z, c, rot, arc = Math.PI * 2) {
    return this.add(new THREE.TorusGeometry(r, t, 8, 24, arc), x, y, z, c, rot);
  }
  legs(w, d, h, c, t = 0.05, inset = 0.06) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      this.cyl(t / 2, t / 2.6, h, sx * (w / 2 - inset), 0, sz * (d / 2 - inset), c, null, 10);
    return this;
  }
  geometries() {
    const out = {};
    for (const k in this.layers) {
      const L = this.layers[k], g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(L.p, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(L.n, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(L.c, 3));
      out[k] = g;
    }
    return out;
  }
}

export const MATS = {
  solid: new THREE.MeshLambertMaterial({ vertexColors: true }),
  glass: new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }),
  glow: new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#ffdf9e', emissiveIntensity: 0.12 }),
};

export function meshesFrom(builder, group, shadow = true) {
  const g = builder.geometries();
  for (const k in g) {
    const m = new THREE.Mesh(g[k], MATS[k]);
    if (shadow && k !== 'glass') m.castShadow = true;
    m.receiveShadow = k === 'solid';
    group.add(m);
  }
  return group;
}
