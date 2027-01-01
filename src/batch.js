// draws thousands of buildings, trees and props with a handful of commands
import { THREE, G } from './core.js';
const MODELS = [], O = { n: 0 }; let CAP = 0, X, Y, Z, R, MI, MAT, OFF; export const stats = { drawn: 0 };
// lods: [{ geo, mat, depth, r }] nearest first; r = how far this version is used
export function addModel(name, lods, o = {}) { const m = { name, lods: lods.map(l => ({ ...l })), c: null, tree: !!o.tree, list: [], ...o }; const b = lods[0].geo; if (!b.boundingSphere) b.computeBoundingSphere(); m.c = b.boundingSphere.center; m.rad = Math.max(...lods.map(l => { if (!l.geo.boundingSphere) l.geo.computeBoundingSphere(); return l.geo.boundingSphere.radius+l.geo.boundingSphere.center.distanceTo(m.c) })); MODELS.push(m); return MODELS.length-1 }
export function addObject(mi, matrix, ref) { MODELS[mi].list.push([matrix.clone(), ref]) }
export function buildBatches(root) {
  CAP = MODELS.reduce((a, m) => a+m.list.length, 0); X = new Float32Array(CAP); Y = new Float32Array(CAP); Z = new Float32Array(CAP); R = new Float32Array(CAP); MI = new Uint16Array(CAP); OFF = new Uint8Array(CAP); MAT = new Float32Array(CAP*16); let i = 0; const v = new THREE.Vector3();
  MODELS.forEach((m, k) => { for (const [M, ref] of m.list) { v.copy(m.c).applyMatrix4(M); X[i] = v.x; Y[i] = v.y; Z[i] = v.z; R[i] = m.rad*M.getMaxScaleOnAxis(); MI[i] = k; MAT.set(M.elements, i*16); if (ref) { ref.bi = i; ref.model = m } i++ } const N = m.list.length; m.list = null; const mk = (l, cap, layer, cast) => { const e = new THREE.InstancedMesh(l.geo, l.mat, cap); e.instanceMatrix.setUsage(THREE.DynamicDrawUsage); e.count = 0; e.visible = false; e.frustumCulled = false; e.castShadow = cast; e.receiveShadow = !cast; e.layers.set(layer); e.matrixAutoUpdate = false; if (l.depth) e.customDepthMaterial = l.depth; root.add(e); return e };
    m.lods.forEach((l, j) => { const cap = j === 0 && l.r < 90 ? Math.min(N, 90) : N; l.cap = cap; l.main = mk(l, cap, 0, false); l.near = m.noShadow ? null : mk(l, Math.min(N, 160), 1, true); l.far = m.noShadow || (m.small) ? null : mk(l, Math.min(N, 500), 2, true) }) }); O.n = CAP;
}
export const hide = (ref, v) => { OFF[ref.bi] = v ? 1 : 0 }, matrixOf = (ref, M) => M.fromArray(MAT, ref.bi*16);
const P = new THREE.Matrix4(), F = new THREE.Frustum(), pl = new Float32Array(24);
function put(e, i) { const a = e.instanceMatrix.array, o = e.count*16, s = i*16; if (o >= a.length) return; for (let k = 0; k < 16; k++) a[o+k] = MAT[s+k]; e.count++ }
const done = e => { e.visible = e.count > 0; if (e.count) { const m = e.instanceMatrix; m.clearUpdateRanges(); m.addUpdateRange(0, e.count*16); m.needsUpdate = true } };
export function cullMain(cam) {
  P.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); F.setFromProjectionMatrix(P); F.planes.forEach((p, i) => { pl[i*4] = p.normal.x; pl[i*4+1] = p.normal.y; pl[i*4+2] = p.normal.z; pl[i*4+3] = p.constant }); const cx = cam.position.x, cy = cam.position.y, cz = cam.position.z, f = G.settings.far || 1, tr = f*(G.settings.trees || 1); for (const m of MODELS) for (const l of m.lods) l.main.count = 0; let n = 0;
  for (let i = 0; i < CAP; i++) { if (OFF[i]) continue; const r = R[i], x = X[i], y = Y[i], z = Z[i]; let ok = true; for (let k = 0; k < 20; k += 4) if (pl[k]*x+pl[k+1]*y+pl[k+2]*z+pl[k+3] < -r) { ok = false; break } if (!ok) continue; const m = MODELS[MI[i]], dx = x-cx, dy = y-cy, dz = z-cz, d = Math.sqrt(dx*dx+dy*dy+dz*dz)-r*.6, L = m.lods, q = d/(m.tree ? tr : f); for (let j = 0; j < L.length; j++) if (q < L[j].r) { const e = L[j].main; if (e.count < L[j].cap) { put(e, i); n++; break } } }
  for (const m of MODELS) for (const l of m.lods) done(l.main); stats.drawn = n;
}
export const inView = (x, y, z, r) => { for (let k = 0; k < 20; k += 4) if (pl[k]*x+pl[k+1]*y+pl[k+2]*z+pl[k+3] < -r) return false; return true };
// which things can throw a shadow into the lit box around the focus point
const rt = new THREE.Vector3(), up = new THREE.Vector3(), W1 = new THREE.Vector3(0, 1, 0);
export function cullShadow(which, dir, fx, fy, fz, half) { rt.crossVectors(W1, dir).normalize(); up.crossVectors(dir, rt); const far = which === 'far'; for (const m of MODELS) for (const l of m.lods) if (l[which]) l[which].count = 0;
  for (let i = 0; i < CAP; i++) { if (OFF[i]) continue; const m = MODELS[MI[i]]; if (m.noShadow || (far && m.small)) continue; const dx = X[i]-fx, dy = Y[i]-fy, dz = Z[i]-fz, r = R[i]+half; if (Math.abs(dx*rt.x+dy*rt.y+dz*rt.z) > r || Math.abs(dx*up.x+dy*up.y+dz*up.z) > r) continue; const L = m.lods, d = Math.hypot(dx, dz), j = Math.min(L.length-1, far ? L.length-1 : m.tree ? (d < 16 ? 0 : 1) : L.length > 2 ? 1 : 0); put(L[j][which], i) }
  for (const m of MODELS) for (const l of m.lods) if (l[which]) done(l[which]) }
