// loads the packed city and draws it with one shared material
import { THREE, G, XW, XE, YS, wx, wy, WX, WY, X0, X1, Y0, Y1, RIVER, riverX, clamp, lerp, hash } from './core.js';
export const U = { night: { value: 0 }, time: { value: 0 }, sig: { value: 0 }, tA: { value: null }, tB: { value: null } };
export const FILES = { 'city.json': 711997, 'city.bin': 3590410, 'cars.json': 14614, 'cars.bin': 9292022, 'tiles.jpg': 1492891, 'signs.jpg': 1696346, 'hills.jpg': 706788, 'map.jpg': 796731, 'rudra.glb': 1115450, 'kaka-chaiwala.glb': 422334, 'meera-student.glb': 445506, 'shanti-aunty.glb': 449474, 'verma-ji.glb': 421414, 'havaldar-pandey.glb': 440642 };
export const DATA = {};
// 3D data travels as gzip inside a JSON string
async function unpack(u) { const t = new TextDecoder('latin1').decode(u), bin = atob(t.slice(t.indexOf('"')+1, t.lastIndexOf('"'))), b = new Uint8Array(bin.length); for (let i = 0; i < b.length; i++) b[i] = bin.charCodeAt(i); return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }
export async function download(onProgress) {
  const total = Object.values(FILES).reduce((a, b) => a+b), got = {}; const tell = () => onProgress(clamp(Object.values(got).reduce((a, b) => a+b, 0)/total, 0, 1));
  await Promise.all(Object.keys(FILES).map(async f => {
    if (window.EMBED) { const b = window.EMBED[f], bin = atob(b), u = new Uint8Array(bin.length); for (let i = 0; i < u.length; i++) u[i] = bin.charCodeAt(i); window.EMBED[f] = null; DATA[f] = u.buffer; got[f] = FILES[f]; tell(); return }
    const z = /\.(bin|glb)$/.test(f), r = await fetch('data/'+(z ? f.replace(/\.\w+$/, '')+'-3d.json' : f)); if (!r.ok) throw new Error('Could not load '+f); if (!r.body) { const b = await r.arrayBuffer(); DATA[f] = z ? await unpack(new Uint8Array(b)) : b; got[f] = FILES[f]; tell(); return }
    const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got[f] = Math.min(n, FILES[f]); tell() }
    const u = new Uint8Array(n); let o = 0; for (const p of parts) { u.set(p, o); o += p.length } DATA[f] = z ? await unpack(u) : u.buffer;
  }));
}
export const json = f => JSON.parse(new TextDecoder().decode(DATA[f]));
export const image = f => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(new Blob([DATA[f]], { type: 'image/jpeg' })); i.onload = () => ok(i); i.onerror = () => no(new Error('Bad image '+f)); i.src = u });
function layers(img, w, h, n, cols, ren) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(w*h*4*n);
  for (let i = 0; i < n; i++) { x.save(); x.translate(0, h); x.scale(1, -1); x.drawImage(img, (i%cols)*(cols > 1 ? 512 : 0), cols > 1 ? (i/cols|0)*512 : i*1024, cols > 1 ? 512 : 2048, cols > 1 ? 512 : 1024, 0, 0, w, h); x.restore(); d.set(x.getImageData(0, 0, w, h).data, i*w*h*4) }
  const t = new THREE.DataArrayTexture(d, w, h, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, ren.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t;
}
export function geo(bin, m, glass) {
  const g = new THREE.BufferGeometry(), A = (T, o, n, s, nm) => new THREE.BufferAttribute(new T(bin, o, n*s), s, nm); g.setAttribute('position', A(Float32Array, m.p, m.v, 3)); g.setAttribute('normal', A(Int8Array, m.n, m.v, 4, true)); if (m.u !== undefined) g.setAttribute('uv', A(Float32Array, m.u, m.v, 2)); g.setAttribute('aCol', A(Uint8Array, m.c, m.v, 4, true)); g.setAttribute('aX', A(Uint8Array, m.x, m.v, 4)); g.setIndex(new THREE.BufferAttribute(new (m.w === 4 ? Uint32Array : Uint16Array)(bin, m.i, m.t*3), 1)); return g;
}
export function material(o = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, transparent: !!o.glass, depthWrite: !o.glass, side: o.double ? THREE.DoubleSide : THREE.FrontSide }); m.defines = { ...(o.car ? { CAR: 1 } : {}), ...(o.glass ? { GLASS: 1 } : {}), ...(o.wall ? { WALL: 1 } : {}) }; m.customProgramCacheKey = () => 'city'+(o.car ? 'c' : '')+(o.glass ? 'g' : '')+(o.wall ? 'w' : '');
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uNight: U.night, uTime: U.time, uSig: U.sig, tA: U.tA, tB: U.tB });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 aCol; attribute vec4 aX; varying vec4 vC; varying vec4 vX; varying vec2 vT; varying vec3 vSeed; varying vec3 vWp;
#ifdef CAR
attribute vec4 iTint; varying vec4 vTint;
#else
#endif`).replace('#include <project_vertex>', `#include <project_vertex>
vC = aCol; vX = aX; vec4 wq = vec4(transformed, 1.);
#ifdef USE_INSTANCING
wq = instanceMatrix*wq; vSeed = vec3(instanceMatrix[3].xz, abs(instanceMatrix[0][0]));
#else
vSeed = vec3(0.);
#endif
vWp = (modelMatrix*wq).xyz;
#ifdef CAR
vTint = iTint; vT = vec2(0.);
#else
vT = uv;
#endif`);
    // three declares uv itself when a map is used; we never use one
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform float uNight, uTime, uSig; uniform sampler2DArray tA, tB; varying vec4 vC; varying vec4 vX; varying vec2 vT; varying vec3 vSeed; varying vec3 vWp; float gKind; vec3 gBase;
#ifdef CAR
varying vec4 vTint;
#endif
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }`).replace('#include <map_fragment>', `gKind = floor(vX.w+.5);
#ifdef WALL
{ float n = -vWp.z; if (vWp.y > -.3 && (abs(n+260.) < 10.6 || abs(n+20.) < 10.6 || abs(n-340.) < 10.6 || abs(n+700.) < 11.8 || abs(n-665.) < 11.8)) discard; }
#endif
#ifndef CAR
{ float nd = length(vViewPosition); if (nd < 2.4 && vWp.y > .5) { float dz = fract(52.9829189*fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (nd < 1.2+dz*1.2) discard; } }
#endif
 gBase = pow(vC.rgb, vec3(2.2)); float ly = floor(vX.x+.5); vec2 gx = dFdx(vT), gy = dFdy(vT);
#ifndef CAR
if (ly > 99.5) gBase *= textureGrad(tB, vec3(vT, ly-100.), gx, gy).rgb; else if (ly > .5) gBase *= textureGrad(tA, vec3(vT, ly-1.), gx, gy).rgb;
#else
if (gKind == 3.) gBase = vTint.rgb;
#endif
diffuseColor.rgb = gBase;
#ifdef GLASS
diffuseColor.a = max(vC.a, .22);
#endif`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vX.y/255., .06, 1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vX.z/255.;').replace('#include <emissivemap_fragment>', `
if (gKind == 1.) totalEmissiveRadiance += gBase*uNight*2.6;
else if (gKind == 2.) { vec2 cell = floor(vec2(dot(vWp.xz, vec2(.38, .41)), vWp.y/3.05)); float on = step(.52, h21(cell+floor(vSeed.xy*.37))); float wv = h21(cell*1.7+3.1); totalEmissiveRadiance += on*uNight*(.18+.82*wv*wv)*(gBase*.35+mix(vec3(.85, .50, .18), vec3(.55, .62, .70), step(.8, h21(cell+9.)))*dot(gBase, vec3(.5)))*1.35; }
#ifdef CAR
else if (gKind == 4.) totalEmissiveRadiance += gBase*(.12+uNight*1.3+vTint.a*5.);
#else
else if (gKind == 4.) totalEmissiveRadiance += gBase*(.25+uNight*1.3);
#endif
else if (gKind >= 5. && gKind <= 7.) { float ph = mod(uSig+(vSeed.z > .5 ? 0. : 14.), 28.); float st = ph < 11.5 ? 7. : ph < 14. ? 6. : 5.; vec3 c = gKind == 5. ? vec3(1., .06, .03) : gKind == 6. ? vec3(1., .5, .04) : vec3(.05, 1., .25); totalEmissiveRadiance += c*(st == gKind ? 2.2 : .03); }
#ifdef CAR
else if (gKind == 8.) { float f = step(.5, fract(uTime*2.3+(gBase.r > gBase.b ? 0. : .5))); totalEmissiveRadiance += (gBase.r > gBase.b ? vec3(1., .02, .01) : vec3(.02, .12, 1.))*f*vTint.r*2.6; }
#endif`);
  }; return m;
}
export const W = { solids: [], loose: [], lamps: [], cells: [], root: new THREE.Group() };
// ---------------------------------------------------------------- ground
let T, HILLP;
const upper = (a, v) => { let l = 0, h = a.length; while (l < h) { const m = l+h>>1; a[m] <= v ? l = m+1 : h = m } return l };
export function terrain(x, y) { const i = clamp(upper(T.ys, y)-1, 0, T.ys.length-2), t = clamp((y-T.ys[i])/(T.ys[i+1]-T.ys[i]), 0, 1), f = r => { const g = T.gx[r], j = clamp(upper(g, x)-1, 0, g.length-2), u = clamp((x-g[j])/(g[j+1]-g[j]), 0, 1); return T.gz[r][j]*(1-u)+T.gz[r][j+1]*u }; return f(i)*(1-t)+f(i+1)*t }
export const onBridge = y => WY_.some(b => Math.abs(y-b) < 11.4) || Math.abs(y-Y0) < 12.4 || Math.abs(y-Y1) < 12.4; const WY_ = Object.keys(WY).map(Number);
const between = (A, w, v) => { for (let i = 0; i < A.length-1; i++) if (v > A[i]+w(A[i])/2 && v < A[i+1]-w(A[i+1])/2) return i; return -1 };
export function block(x, y) { const XS = x < 55 ? XW : XE, i = between(XS, wx, x), j = i < 0 ? -1 : between(YS, wy, y); return j < 0 ? null : { side: x < 55 ? 'W' : 'E', i, j, x0: XS[i]+wx(XS[i])/2, x1: XS[i+1]-wx(XS[i+1])/2, y0: YS[j]+wy(YS[j])/2, y1: YS[j+1]-wy(YS[j+1])/2 } }
const ringD = (x, y) => { const cx = (X0+X1)/2, cy = (Y0+Y1)/2, hx = (X1-X0)/2-90, hy = (Y1-Y0)/2-90, qx = Math.abs(x-cx)-hx, qy = Math.abs(y-cy)-hy; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0))+Math.min(Math.max(qx, qy), 0)-90 };
// returns height and what the surface is
const R_ = { h: 0, road: false };
export function ground(x, z) {
  const y = -z; R_.road = true; R_.h = 0;
  if (Math.abs(x-riverX(y)) < RIVER+15 && onBridge(y)) return R_;
  if (y > YS[0]-6 && y < YS[10]+6 && ((x > XW[0]-6 && x < XW[6]+6) || (x > XE[0]-6 && x < XE[5]+6))) { if (block(x, y)) { R_.h = .16; R_.road = false } return R_ }
  if (Math.abs(ringD(x, y)) < 10) return R_;
  for (const k in WX) if (Math.abs(x-k) < 9 && y > Y0 && y < Y1) return R_; for (const k in WY) if (Math.abs(y-k) < 9 && x > X0 && x < X1 && !(x > -34 && x < 144)) return R_;
  if (y > Y1) { let b = 1e9, bi = 0; for (let i = 0; i < HILLP.length; i++) { const d = (HILLP[i][0]-x)**2+(HILLP[i][1]-y)**2; if (d < b) b = d, bi = i } if (b < 60) { let best = 1e9, h = 0; for (const i of [bi-1, bi]) { if (i < 0 || i >= HILLP.length-1) continue; const a = HILLP[i], c = HILLP[i+1], dx = c[0]-a[0], dy = c[1]-a[1], t = clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy), 0, 1), d = Math.hypot(x-a[0]-dx*t, y-a[1]-dy*t); if (d < best) best = d, h = lerp(a[2], c[2], t)+.1 } if (best < 4.8) { R_.h = h; return R_ } if (best < 7) { R_.road = false; R_.h = lerp(h, terrain(x, y), (best-4.8)/2.2); return R_ } } }
  R_.road = false; R_.h = terrain(x, y); return R_;
}
export const heightAt = (x, z) => ground(x, z).h;
// ---------------------------------------------------------------- solid shapes
const HC = 24, grid = new Map(), key = (i, j) => i*4096+j;
export function addSolid(s) { const r = s.r !== undefined ? s.r : Math.hypot(s.hx, s.hz); s.R = r; for (let i = Math.floor((s.x-r)/HC); i <= Math.floor((s.x+r)/HC); i++) for (let j = Math.floor((s.z-r)/HC); j <= Math.floor((s.z+r)/HC); j++) { const k = key(i, j); grid.has(k) ? grid.get(k).push(s) : grid.set(k, [s]) } W.solids.push(s); return s }
let stamp = 0; const out = [];
export function near(x, z, r) { out.length = 0; stamp++; for (let i = Math.floor((x-r)/HC); i <= Math.floor((x+r)/HC); i++) for (let j = Math.floor((z-r)/HC); j <= Math.floor((z+r)/HC); j++) { const a = grid.get(key(i, j)); if (a) for (const s of a) if (s.st !== stamp && !s.off) { s.st = stamp; if (Math.hypot(s.x-x, s.z-z) < r+s.R) out.push(s) } } return out }
export const box = (x, z, hx, hz, rot = 0, h = 4, o = {}) => addSolid({ x, z, hx, hz, c: Math.cos(rot), s: Math.sin(rot), h, ...o }), disc = (x, z, r, h = 4, o = {}) => addSolid({ x, z, r, h, ...o });
const local = (o, lx, lz) => { const c = Math.cos(o.rot), s = Math.sin(o.rot), k = o.sc; return [o.x+(lx*c+lz*s)*k, o.z+(-lx*s+lz*c)*k] };
// pushes a circle out of everything solid, returns true when it touched something
export function pushCircle(p, r, h = 0) {
  let hit = null; for (const s of near(p.x, p.z, r)) { if (h > s.h) continue; if (s.r !== undefined) { const dx = p.x-s.x, dz = p.z-s.z, d = Math.hypot(dx, dz) || .001, o = r+s.r-d; if (o > 0) { p.x += dx/d*o; p.z += dz/d*o; hit = s } }
    else { const dx = p.x-s.x, dz = p.z-s.z, lx = dx*s.c-dz*s.s, lz = dx*s.s+dz*s.c, qx = clamp(lx, -s.hx, s.hx), qz = clamp(lz, -s.hz, s.hz); let ex = lx-qx, ez = lz-qz, d = Math.hypot(ex, ez); if (d < r) { if (d < 1e-5) { const a = s.hx-Math.abs(lx), b = s.hz-Math.abs(lz); if (a < b) { ex = Math.sign(lx) || 1; ez = 0; d = -a } else { ex = 0; ez = Math.sign(lz) || 1; d = -b } } else { ex /= d; ez /= d } const o = r-d, wx_ = ex*s.c+ez*s.s, wz = -ex*s.s+ez*s.c; p.x += wx_*o; p.z += wz*o; hit = s } } } return hit;
}
// keeps things out of the river and the sea, and inside the map
export function pushWater(p, r) { const y = -p.z, c = riverX(y), d = p.x-c, w = RIVER+.35+r; let hit = false; if (Math.abs(d) < w && !onBridge(y)) { const nb = [...WY_, Y0, Y1].find(b => Math.abs(y-b) < (Math.abs(b) > 600 ? 12.4 : 11.4)+2.2+r); if (nb !== undefined && Math.abs(d) < RIVER-1) p.z = -(nb+Math.sign(y-nb)*(Math.abs(nb) > 600 ? 12.2 : 11.2)); else p.x = c+Math.sign(d || 1)*w; hit = true } if (y < -748) { p.z = 748; hit = true } const a = clamp(p.x, -1500, 1450), b = clamp(p.z, -1450, 760); if (a !== p.x || b !== p.z) { p.x = a; p.z = b; hit = true } return hit }
export function rayBlocked(ax, ay, az, bx, by, bz, skip) { // 0..1 of the first wall on the way, 1 when clear
  const L = Math.hypot(bx-ax, bz-az); let best = 1; for (const s of near((ax+bx)/2, (az+bz)/2, L/2+.5)) { if (s.r !== undefined && s.r < .8 || s.see) continue; let t = 1; if (s.r !== undefined) { const dx = bx-ax, dz = bz-az, fx = ax-s.x, fz = az-s.z, a = dx*dx+dz*dz, b = 2*(fx*dx+fz*dz), c = fx*fx+fz*fz-s.r*s.r, q = b*b-4*a*c; if (q <= 0 || a < 1e-6) continue; t = (-b-Math.sqrt(q))/2/a; if (t < 0 || t > 1) continue } else { const f = (x, z) => [(x-s.x)*s.c-(z-s.z)*s.s, (x-s.x)*s.s+(z-s.z)*s.c], [x0, z0] = f(ax, az), [x1, z1] = f(bx, bz); let t0 = 0, t1 = 1, ok = true; for (const [p, d, h] of [[x0, x1-x0, s.hx+.15], [z0, z1-z0, s.hz+.15]]) { if (Math.abs(d) < 1e-7) { if (Math.abs(p) > h) ok = false; continue } let a = (-h-p)/d, b = (h-p)/d; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b) } if (!ok || t0 > t1 || t0 <= 0) continue; t = t0 } if (ay+(by-ay)*t < s.h+.2 && t < best) best = t } return best }
// ---------------------------------------------------------------- build
const SOLIDS = {
  'city gate': o => [-1, 1].forEach(e => box(...local(o, e*14.2, 0), 2.5, 2.5, o.rot, 16)), 'metro deck': o => disc(o.x, o.z, 1.15, 10), 'fountain': o => disc(o.x, o.z, 9.1, 1.2, { see: 1 }), 'police drive': () => {}, 'lighthouse': o => disc(o.x, o.z, 6.6, 28), 'water tower': o => disc(o.x, o.z, 4.6, 25), 'metro train': () => {}, 'boat': () => {}, 'ghat': () => {}, 'telecom tower': o => box(o.x, o.z, 4.6, 4.6, 0, 60),
  'metro station': o => { [-1, 1].forEach(e => { [-24, -8, 8, 24].forEach(y => disc(...local(o, e*8.2, y), .6, 9)); box(...local(o, e*11.9, e*-1*-22), 1.6, 9, o.rot, 9) }) },
  'stadium': o => { for (let i = 0; i < 40; i++) { const a = (i+.5)/40*Math.PI*2; box(o.x+52*Math.cos(a), o.z+46*Math.sin(a), 4.6, 1.6, -Math.atan2(46*Math.cos(a), -52*Math.sin(a)), 13) } },
  'petrol pump': o => { [-7, 0, 7].forEach(x => box(...local(o, x, 1.2), .6, .6, o.rot, 2)); box(...local(o, 0, -6.9), 6.1, 2.2, o.rot, 4); [-7, 7].forEach(x => disc(...local(o, x, 1), .3, 5)); box(...local(o, 11.2, 7.3), .4, .4, o.rot, 7) },
  'railway station': o => { box(...local(o, 0, 0), 27, 8, o.rot, 14); box(...local(o, -36, 0), 9, 8, o.rot, .8, { see: 1 }); box(...local(o, 36, 0), 9, 8, o.rot, .8, { see: 1 }); box(...local(o, 0, -23.2), 45, 4.2, o.rot, 1, { see: 1 }) }
};
const LOOSE = { lamp: [.22, 9], signal: [.2, 6], pole: [.25, 9], bench: [.8, 1], bins: [.6, 1], stall: [1.6, 3], thela: [1.0, 2.4], barrier: [.7, 1], busstop: [0, 3], hoarding: [0, 13] }, TREE = { neem: .34, banyan: 1.0, palm: .3, ashoka: .3 };
export async function buildWorld(scene, ren) {
  const J = json('city.json'), bin = DATA['city.bin']; T = J.terrain; HILLP = J.hill; W.places = J.places; W.hill = J.hill;
  U.tA.value = layers(await image('tiles.jpg'), 512, 512, J.layers.small, 8, ren); U.tB.value = layers(await image('signs.jpg'), 2048, 1024, J.layers.big, 1, ren);
  const mat = material(), hm = new THREE.TextureLoader().load(URL.createObjectURL(new Blob([DATA['hills.jpg']], { type: 'image/jpeg' }))); hm.colorSpace = THREE.SRGBColorSpace; hm.anisotropy = 8; hm.wrapS = hm.wrapT = THREE.RepeatWrapping; const hills = new THREE.MeshStandardMaterial({ map: hm, roughness: 1 }); scene.add(W.root); W.mat = mat;
  const ORDER = { terrain: 0, 'river walls': 0, roads: -2, pavements: -2, crossings: -6, 'electric wires': 0 }, offs = {}; for (const k in ORDER) { offs[k] = mat; if (ORDER[k]) { const m = material(); m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = ORDER[k]; offs[k] = m } } offs['river walls'] = material({ wall: 1 });
  for (const k in J.models) if (k[0] === '@') { const [n, cx, cz, hl] = k.slice(1).split('|'), me = new THREE.Mesh(geo(bin, J.models[k]), hl ? hills : offs[n]); me.receiveShadow = true; me.castShadow = false; me.matrixAutoUpdate = false; me.name = n; W.root.add(me); W.cells.push({ x: cx*220, z: cz*220, near: me, far: null, r: n === 'electric wires' ? 420 : n === 'crossings' ? 620 : 4000, r0: 4000 }) }
  const by = new Map(), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(), geos = {}, gg = n => geos[n] || (geos[n] = geo(bin, J.models[n])), C = 240;
  for (let [mi, x, y, zz, rot, sc, grp] of J.objects) { const n = J.names[mi]; if (n === 'signal' && Math.abs(Math.sin(rot)) > .5 && Object.keys(WX).some(a => x-a < 0 && x-a > -14)) rot = -Math.PI/2; const k = n+'|'+Math.round(x/C)+'|'+Math.round(-y/C), o = { n, x, z: -y, y: zz, rot, sc, grp }; by.has(k) ? by.get(k).push(o) : by.set(k, [o]) }
  const RANGE = [[330, 1700], [1e5, 1e5], [310, 310], [210, 1150], [1e5, 1e5]];
  for (const [k, L] of by) {
    const n = L[0].n, g = L[0].grp, me = new THREE.InstancedMesh(gg(n), mat, L.length); me.castShadow = me.receiveShadow = true; L.forEach((o, i) => { me.setMatrixAt(i, M4.compose(P.set(o.x, o.y, o.z), Q.setFromAxisAngle(up, o.rot), S.setScalar(o.sc))); o.me = me; o.i = i }); me.computeBoundingSphere(); W.root.add(me); let far = null;
    if (J.models[n+'~far']) { far = new THREE.InstancedMesh(gg(n+'~far'), mat, L.length); far.instanceMatrix = me.instanceMatrix; far.receiveShadow = true; far.boundingSphere = me.boundingSphere; far.visible = false; W.root.add(far) }
    const [, cx, cz] = k.split('|'), [r0, r] = RANGE[g]; W.cells.push({ x: cx*C, z: cz*C, near: me, far, r0: far ? r0 : r, r }); const kind = n.split(' ')[0], m = J.models[n];
    for (const o of L) {
      const f = SOLIDS[n] || SOLIDS[kind] || (n.startsWith('fountain') && SOLIDS.fountain);
      if (f) f(o); else if (LOOSE[kind]) { const [r, h] = LOOSE[kind]; if (r) { o.solid = disc(o.x, o.z, r, h, { loose: o, see: 1 }); W.loose.push(o); if (kind === 'lamp') W.lamps.push(o) } else if (kind === 'busstop') box(...local(o, 0, -.7), 3.3, .2, o.rot, 3, { see: 1 }); else [-4, 4].forEach(e => disc(...local(o, e, 0), .3, 13)) }
      else if (TREE[kind]) disc(o.x, o.z, TREE[kind]*o.sc, 5, { see: 1 }); else if (kind === 'bush') continue;
      else if (kind === 'bridge') { const b = m.bb, w = b[3]-b[0], L_ = b[5]-b[2], cz_ = (b[2]+b[5])/2; [-1, 1].forEach(e => box(...local(o, e*(w/2-.15), cz_), .3, L_/2, o.rot, 1.4, { see: 1 })) }
      else { const b = m.bb; box(...local(o, (b[0]+b[3])/2, (b[2]+b[5])/2), (b[3]-b[0])/2*o.sc, (b[5]-b[2])/2*o.sc, o.rot, m.h+o.y, { tag: kind }) }
    }
  }
  // water
  const wm = new THREE.MeshStandardMaterial({ color: 0x1d5f6b, roughness: .12, metalness: .1 }); wm.onBeforeCompile = s => { s.uniforms.uTime = U.time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed, 1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform float uTime;').replace('#include <normal_fragment_maps>', 'vec2 p = vW.xz; float t = uTime; vec3 wn = vec3(0., 1., 0.); for (int i = 0; i < 5; i++) { float a = float(i)*1.9+.4, f = .22*pow(1.75, float(i)); vec2 d = vec2(cos(a), sin(a)); wn.xz += d*cos(dot(p, d)*f+t*(.7+float(i)*.32))*.052; } normal = normalize((viewMatrix*vec4(normalize(wn), 0.)).xyz);') };
  [[0, 2120, 6400, 2960], [70, -630, 260, 2560]].forEach(([x, z, w, d]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI/2), wm); m.position.set(x, -2, z); m.receiveShadow = true; W.root.add(m) }); return W;
}
const looseGone = []; export function knock(o, vx, vz, scene) { // a car flattened a lamp, cart or bin
  if (o.gone) return; o.gone = true; o.solid.off = true; const M = new THREE.Matrix4(); o.me.getMatrixAt(o.i, M); const mesh = new THREE.Mesh(o.me.geometry, W.mat); M.decompose(mesh.position, mesh.quaternion, mesh.scale); mesh.castShadow = true; scene.add(mesh); M.makeScale(0, 0, 0); o.me.setMatrixAt(o.i, M); o.me.instanceMatrix.needsUpdate = true; const sp = Math.hypot(vx, vz) || 1, tall = o.n === 'lamp' || o.n === 'pole' || o.n === 'signal'; looseGone.push({ o, mesh, vx: tall ? 0 : vx*.8, vz: tall ? 0 : vz*.8, vy: tall ? 0 : 2+sp*.18, ax: new THREE.Vector3(vz/sp, 0, -vx/sp), a: 0, t: 0, tall, q: mesh.quaternion.clone() });
}
export function stepLoose(dt, scene, px, pz) { for (let i = looseGone.length-1; i >= 0; i--) { const k = looseGone[i]; k.t += dt; if (k.tall) { k.w = (k.w || .6)+dt*4; k.a = Math.min(Math.PI/2-.04, k.a+k.w*dt); k.mesh.quaternion.setFromAxisAngle(k.ax, k.a).multiply(k.q) } else { k.vy -= 14*dt; k.mesh.position.x += k.vx*dt; k.mesh.position.z += k.vz*dt; k.mesh.position.y += k.vy*dt; const g = heightAt(k.mesh.position.x, k.mesh.position.z)+.2; if (k.mesh.position.y < g) { k.mesh.position.y = g; k.vy *= -.3; k.vx *= .8; k.vz *= .8 } else { k.a += dt*5; k.mesh.quaternion.setFromAxisAngle(k.ax, k.a).multiply(k.q) } } if (k.t > 14 && Math.hypot(k.o.x-px, k.o.z-pz) > 120) { scene.remove(k.mesh); looseGone.splice(i, 1); const M = new THREE.Matrix4().compose(new THREE.Vector3(k.o.x, k.o.y, k.o.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), k.o.rot), new THREE.Vector3().setScalar(k.o.sc)); k.o.me.setMatrixAt(k.o.i, M); k.o.me.instanceMatrix.needsUpdate = true; k.o.gone = false; k.o.solid.off = false } } }
export function cull(x, z) { const f = G.settings.far || 1; for (const c of W.cells) { const d = Math.hypot(c.x-x, c.z-z), show = d < c.r*(c.r < 2000 ? f : 1)+120, nr = d < c.r0*(c.far ? f : 1); c.near.visible = show && (nr || !c.far); if (c.far) c.far.visible = show && !nr } }
