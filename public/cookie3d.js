/* Buttermelts 3D cookie. Draws a turning, powdered-sugar buttermelt cookie
   inside every element with the class "buttermelts-cookie". */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

// ---------- small noise helpers (used to shape and colour the cookie) ----------
const hash = (x, y, z) => {
  let h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return h - Math.floor(h);
};
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let u = x - xi, v = y - yi, w = z - zi;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const l = (a, b, t) => a + (b - a) * t;
  return l(
    l(l(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), l(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v),
    l(l(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u), l(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u), v),
    w);
}
function fbm(x, y, z, oct) {
  let a = 0.5, f = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f, z * f); n += a; f *= 2.03; a *= 0.5; }
  return s / n;
}
const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

// Cookie shape: a lumpy dome with a soft, flat baked bottom.
const FLOOR = -0.44;
function shape(x, y, z, out) {
  const r = 1
    + (fbm(x * 1.6 + 3.1, y * 1.6, z * 1.6, 3) - 0.5) * 0.14
    + (fbm(x * 5.0, y * 5.0 + 1.7, z * 5.0, 3) - 0.5) * 0.05
    + (vnoise(x * 14 + 9, y * 14, z * 14) - 0.5) * 0.016;
  let px = x * r, py = y * r * 0.88, pz = z * r;
  const t = FLOOR + 0.14;
  if (py < t) py = t - 0.14 * (1 - Math.exp(-(t - py) / 0.14));
  const bulge = 1 + 0.05 * Math.exp(-((py + 0.3) ** 2) / 0.02);
  out[0] = px * bulge; out[1] = py; out[2] = pz * bulge;
  return out;
}

let sharedGeo = null;
function cookieGeometry() {
  if (sharedGeo) return sharedGeo;
  const geo = new THREE.SphereGeometry(1, 176, 132);
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const col = new Float32Array(pos.count * 3);
  const p0 = [0, 0, 0], p1 = [0, 0, 0], p2 = [0, 0, 0];
  const d = new THREE.Vector3(), t1 = new THREE.Vector3(), t2 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(1, 0, 0);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Vector3();
  const e = 0.004;
  const sugar = [0.975, 0.965, 0.945], dough = [0.90, 0.80, 0.62], baked = [0.80, 0.62, 0.38];
  for (let i = 0; i < pos.count; i++) {
    d.set(pos.getX(i), pos.getY(i), pos.getZ(i)).normalize();
    shape(d.x, d.y, d.z, p0);
    // normal from the shape itself, so there is no seam
    t1.crossVectors(d, Math.abs(d.y) > 0.99 ? side : up).normalize();
    t2.crossVectors(d, t1).normalize();
    q.copy(d).addScaledVector(t1, e).normalize(); shape(q.x, q.y, q.z, p1);
    q.copy(d).addScaledVector(t2, e).normalize(); shape(q.x, q.y, q.z, p2);
    a.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]);
    b.set(p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]);
    n.crossVectors(a, b).normalize();
    if (n.dot(d) < 0) n.negate();
    pos.setXYZ(i, p0[0], p0[1], p0[2]);
    nor.setXYZ(i, n.x, n.y, n.z);
    // colour: powdered sugar with faint golden patches, golden baked base
    const nz = fbm(d.x * 2.4 + 7.3, d.y * 2.4, d.z * 2.4 + 1.1, 4);
    let patch = smooth(0.52, 0.34, nz) * 0.5;
    patch += smooth(0.62, 0.78, vnoise(d.x * 9 + 2, d.y * 9, d.z * 9)) * 0.18;
    patch = Math.max(patch, smooth(-0.55, -0.85, d.y) * 0.85);
    const base = smooth(-0.86, -0.97, d.y) * 0.65;
    const fine = 0.965 + 0.05 * vnoise(d.x * 24, d.y * 24 + 5, d.z * 24);
    for (let c = 0; c < 3; c++) {
      let v = sugar[c] + (dough[c] - sugar[c]) * Math.min(1, patch);
      v = v + (baked[c] - v) * base;
      col[i * 3 + c] = Math.pow(Math.min(1, v * fine), 2.2); // to linear
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeBoundingSphere();
  sharedGeo = geo;
  return geo;
}

// Fine sugar grain, drawn on the graphics card so it stays sharp up close.
function cookieMaterial() {
  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true, roughness: 0.93, metalness: 0,
    sheen: 0.6, sheenRoughness: 0.85, sheenColor: new THREE.Color(0xffffff)
  });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vObj;
float bmH(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bmN(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(bmH(i), bmH(i + vec3(1,0,0)), f.x), mix(bmH(i + vec3(0,1,0)), bmH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(bmH(i + vec3(0,0,1)), bmH(i + vec3(1,0,1)), f.x), mix(bmH(i + vec3(0,1,1)), bmH(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 bmPerturb(vec3 sp, vec3 sn, vec2 dH, float fd){
  vec3 sx = dFdx(sp); vec3 sy = dFdy(sp);
  vec3 r1 = cross(sy, sn); vec3 r2 = cross(sn, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dH.x * r1 + dH.y * r2);
  return normalize(abs(det) * sn - g);
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  diffuseColor.rgb *= 0.95 + 0.07 * bmN(vObj * 21.0);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.44, 0.22), smoothstep(0.82, 0.93, bmN(vObj * 48.0 + 3.0)) * 0.22);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  float bh = bmN(vObj * 36.0) * 0.6 + bmN(vObj * 88.0 + 7.0) * 0.4;
  normal = bmPerturb(-vViewPosition, normal, vec2(dFdx(bh), dFdy(bh)) * 0.008, faceDirection);`);
  };
  return mat;
}

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(60,40,20,0.42)'); grd.addColorStop(0.5, 'rgba(60,40,20,0.18)'); grd.addColorStop(1, 'rgba(60,40,20,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function mount(el) {
  if (el.dataset.bmReady) return () => {};
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (err) { return () => {}; } // no 3D support: whatever is inside the box (a photo) stays
  el.dataset.bmReady = '1';
  el.textContent = '';
  if (!el.style.position) el.style.position = 'relative';
  el.setAttribute('role', 'img');
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', 'A Buttermelts cookie dusted in powdered sugar, turning in 3D');
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const cv = renderer.domElement;
  cv.style.cssText = 'display:block;width:100%;height:100%;cursor:grab;touch-action:pan-y;outline:none';
  el.appendChild(cv);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 1.5, 4.3);
  camera.lookAt(0, -0.08, 0);

  scene.add(new THREE.HemisphereLight(0xfff7ec, 0xcdb89c, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 5, 4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff1de, 0.7); fill.position.set(-4, 1.5, 2); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(-2, 2.5, -5); scene.add(rim);

  const spin = new THREE.Group(); scene.add(spin);
  const tilt = new THREE.Group(); spin.add(tilt);
  const cookie = new THREE.Mesh(cookieGeometry(), cookieMaterial());
  tilt.add(cookie);

  if (el.dataset.shadow !== 'off') {
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.9),
      new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = FLOOR - 0.01; scene.add(sh);
  }

  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoSpeed = reduce ? 0 : 0.45; // radians per second
  let vel = autoSpeed, tiltX = 0.12, dragging = false, lastX = 0, lastY = 0, lastT = 0;
  spin.rotation.y = 0.6;

  cv.addEventListener('pointerdown', (ev) => {
    dragging = true; lastX = ev.clientX; lastY = ev.clientY; lastT = performance.now();
    cv.style.cursor = 'grabbing';
    try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
    wake();
  });
  cv.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    const now = performance.now(), dt = Math.max(1, now - lastT) / 1000;
    const dx = ev.clientX - lastX, dy = ev.clientY - lastY;
    const k = 5 / Math.max(200, el.clientWidth);
    spin.rotation.y += dx * k;
    tiltX = Math.min(0.9, Math.max(-0.5, tiltX + dy * k));
    vel = (dx * k) / dt;
    lastX = ev.clientX; lastY = ev.clientY; lastT = now;
  });
  const end = () => { dragging = false; cv.style.cursor = 'grab'; };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);

  function resize() {
    const w = el.clientWidth || 300, h = el.clientHeight || w;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 2 * Math.atan(Math.tan(Math.PI / 12) * h / w) * 180 / Math.PI : 30;
    camera.updateProjectionMatrix();
    wake();
  }
  const ro = new ResizeObserver(resize); ro.observe(el);

  let visible = true, running = false, prev = 0, stopped = false;
  function frame(t) {
    if (stopped || !visible || document.hidden) { running = false; return; }
    const dt = prev ? Math.min(0.05, (t - prev) / 1000) : 0; prev = t;
    if (!dragging) {
      vel += (autoSpeed - vel) * Math.min(1, dt * 1.8);
      spin.rotation.y += vel * dt;
      tiltX += (0.12 - tiltX) * Math.min(1, dt * 1.2);
    }
    tilt.rotation.x = tiltX;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  function wake() { if (!stopped && !running && visible && !document.hidden) { running = true; prev = 0; requestAnimationFrame(frame); } }
  const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; wake(); }); io.observe(el);
  document.addEventListener('visibilitychange', wake);
  resize();
  // stop and clean up (used when a page removes the cookie)
  return () => {
    stopped = true; ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', wake);
    cookie.material.dispose(); renderer.dispose(); cv.remove();
    delete el.dataset.bmReady;
  };
}

window.mountButtermeltsCookie = mount;
window.dispatchEvent(new Event('buttermelts-cookie-ready'));
document.querySelectorAll('.buttermelts-cookie').forEach(mount);
