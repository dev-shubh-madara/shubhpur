import { THREE, G, clamp, lerp, damp, angle, rnd, dist } from './core.js';
import { W, U, DATA, json, geo, material, ground, near, pushCircle, pushWater, knock } from './world.js';
export const SPEC = {
  'baaz-gt': { name: 'Baaz GT', note: 'Sports sedan', price: 85000, acc: 9.2, top: 63, grip: 12.5, wb: 2.82, mass: 1.5, steer: .60, color: 0x101820, seat: [-.36, 0, -.16], colors: [0x0b2d5c, 0x101418, 0x8c9296, 0x5c0a12, 0xe6e6e2] },
  sathi: { name: 'Sathi', note: 'Family hatchback', price: 22000, acc: 5.4, top: 42, grip: 10.0, wb: 2.44, mass: 1.1, steer: .62, color: 0xb91c1c, seat: [-.36, 0, -.05], colors: [0xb3161b, 0xe8e8e4, 0x7c8488, 0x174a7c, 0x33414a, 0xc7631a] },
  chotu: { name: 'Chotu', note: 'Tiny city car', price: 12000, acc: 4.8, top: 36, grip: 9.6, wb: 2.36, mass: .85, steer: .66, color: 0xe5b80b, seat: [-.33, 0, -.05], colors: [0xe4e2da, 0xc9a20c, 0x86131a, 0x8a969a, 0x1f6d63] },
  agni: { name: 'Agni', note: 'Supercar', price: 240000, acc: 13.5, top: 84, grip: 15.5, wb: 2.66, mass: 1.45, steer: .56, color: 0xd8480a, seat: [-.38, 0, 0], colors: [0xd63c06, 0xe0b400, 0x0d5f2e, 0x15181b] },
  'tez-auto': { name: 'Tez Auto', note: 'Three wheels, earns fares', price: 9000, acc: 4.0, top: 24, grip: 8.2, wb: 1.86, mass: .5, steer: .72, color: 0x0f7a3a, seat: [0, 0, .28], colors: [0x0f6b34, 0x0f6b34, 0x14181a] },
  'bijli-r': { name: 'Bijli R', note: 'Superbike', price: 60000, acc: 12.5, top: 76, grip: 12.0, wb: 1.44, mass: .3, steer: .52, color: 0x0c8f3c, seat: [0, 0, -.2], bike: true, colors: [0x0b8a37, 0x15181a, 0xb0151b, 0x12449a] },
  police: { name: 'Police Sathi', note: 'Shubhpur Police', price: 0, acc: 7.6, top: 54, grip: 11.8, wb: 2.44, mass: 1.3, steer: .62, color: 0, seat: [-.36, 0, -.05], colors: [0] }
};
let CJ, PARTS = {}; const CAP = { hd: 12, mid: 40, far: 90 }, LOD = ['hd', 'mid', 'far'], tmp = new THREE.Matrix4(), base = new THREE.Matrix4(), q = new THREE.Quaternion(), qe = new THREE.Euler(0, 0, 0, 'YXZ'), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), col = new THREE.Color();
export let carMat, glassMat;
export function buildVehicles(scene) {
  CJ = json('cars.json'); const bin = DATA['cars.bin']; carMat = material({ car: 1 }); glassMat = material({ car: 1, glass: 1 }); carMat.envMapIntensity = 1.1; glassMat.envMapIntensity = 1.5;
  for (const n in CJ.cars) { SPEC[n].size = CJ.cars[n].size; PARTS[n] = {}; for (const l of LOD) { const L = PARTS[n][l] = []; for (const p in CJ.cars[n]) { if (p === 'size') continue; for (const g of ['', '|glass']) { const m = CJ.models[`${n}|${l}|${p}${g}`]; if (!m) continue; const G_ = geo(bin, m), t = new THREE.InstancedBufferAttribute(new Float32Array(CAP[l]*4), 4); G_.setAttribute('iTint', t); const me = new THREE.InstancedMesh(G_, g ? glassMat : carMat, CAP[l]); me.count = 0; me.visible = false; me.frustumCulled = false; me.castShadow = !g && l !== 'far'; me.receiveShadow = !g; me.renderOrder = g ? 5 : 0; scene.add(me); L.push({ p, me, t, piv: CJ.cars[n][p], glass: !!g }) } } } }
}
let uid = 1;
export function makeCar(type, x, z, h, o = {}) {
  const S = SPEC[type], c = { id: uid++, type, S, x, z, y: ground(x, z).h, h, vx: 0, vz: 0, vy: 0, w: 0, steer: 0, spin: 0, pitch: 0, roll: 0, lean: 0, hp: 100, in: { t: 0, s: 0, hand: 0 }, tint: new THREE.Color(o.color === undefined ? S.color : o.color).toArray(), brake: 0, eng: 1, brk: 1, arm: 1, sleep: true, half: S.size[1]/2, r: S.size[0]/2, slip: 0, vf: 0, ...o }; G.cars.push(c); return c;
}
export const removeCar = c => { const i = G.cars.indexOf(c); if (i >= 0) G.cars.splice(i, 1); c.gone = true; if (c.driver) { c.driver.free && c.driver.free(); c.driver = null } };
export const FX = { hit() {}, bang() {} };
const circles = c => c.S.bike ? [-.55, .55] : [-(c.half-c.r), 0, c.half-c.r];
export function stepCar(c, dt) {
  const S = c.S; if (c.sleep && !c.in.t && Math.hypot(c.vx, c.vz) < .05 && Math.abs(c.w) < .02) { c.vx = c.vz = c.vf = 0; c.brake = 0; c.slip = 0; return } c.sleep = false;
  let sh = Math.sin(c.h), ch = Math.cos(c.h), vf = c.vx*sh+c.vz*ch; const g = ground(c.x, c.z), off = !g.road && g.h !== .16, air = c.y > g.h+.35, grip = S.grip*(off ? .62 : 1), top = S.top*(1+(c.eng-1)*.35)*(off ? .55 : 1), dead = c.hp <= 0; let t = dead ? 0 : c.in.t, a = 0; c.brake = 0;
  if (!air) {
    if (t > 0) { if (vf < -.6) { a = 13*c.brk; c.brake = 1 } else a = S.acc*c.eng*t*Math.max(0, 1-(vf/top)**2)*(vf < 3 ? .8 : 1) } else if (t < 0) { if (vf > .6) { a = 11.5*c.brk*t; c.brake = 1 } else a = vf > -7.5 ? 5*t : 0 }
    const f = .35+Math.abs(vf)*(t ? .010 : .05)+(off ? Math.abs(vf)*.05 : 0)+(c.in.hand ? 5.5 : 0)+(dead ? 3 : 0), s = Math.sign(vf); vf += a*dt; if (Math.abs(vf) < f*dt && !t) vf = 0; else vf -= s*Math.min(Math.abs(vf), f*dt);
  }
  const mx = S.steer/(1+(Math.abs(vf)/15)**1.35); c.steer = damp(c.steer, c.in.s*mx, 9, dt); let w = -vf*Math.tan(c.steer)/S.wb, lim = grip*(c.in.hand ? 1.55 : 1.03)/Math.max(Math.abs(vf), 2.5); w = clamp(w, -lim, lim); if (!air) c.w = damp(c.w, w+(c.kick || 0), 11, dt); c.kick = (c.kick || 0)*Math.exp(-5*dt);
  let vs = -c.vx*ch+c.vz*sh; c.h = angle(c.h+c.w*dt); // the sideways part of the old velocity is what makes it slide
  const ox = c.vx, oz = c.vz, old = ox*sh+oz*ch; let nx = ox+sh*(vf-old), nz = oz+ch*(vf-old); sh = Math.sin(c.h); ch = Math.cos(c.h); vf = nx*sh+nz*ch; vs = -nx*ch+nz*sh; const m = air ? 0 : (c.in.hand ? .42 : 1)*grip*dt; c.slip = Math.abs(vs); vs -= clamp(vs, -m, m); if (!air && !c.in.hand) vs *= Math.exp(-2.2*dt);
  c.vx = vf*sh-vs*ch; c.vz = vf*ch+vs*sh; const px = c.x, pz = c.z; c.x += c.vx*dt; c.z += c.vz*dt; c.vf = vf; c.spin += vf*dt/.31;
  if (!c.ghost) { // walls and street furniture
    let dx = 0, dz = 0, tw = 0, hitS = null; for (const l of circles(c)) { const p = { x: c.x+sh*l+dx, z: c.z+ch*l+dz }, qx = p.x, qz = p.z; for (const s of near(p.x, p.z, c.r)) if (s.loose && Math.hypot(s.x-p.x, s.z-p.z) < c.r+s.r && Math.abs(vf) > 5) { const o = s.loose, soft = o.n !== 'lamp' && o.n !== 'signal' && o.n !== 'pole'; knock(o, c.vx, c.vz, c.scene || G.scene); const k = soft ? .94 : .72/(.7+.3/S.mass); c.vx *= k; c.vz *= k; if (!soft) hurt(c, 5); FX.hit(c, s.x, s.z, soft ? 5 : 9) } const s = pushCircle(p, c.r*.96, c.y+.3); if (s) hitS = s; if (pushWater(p, c.r*.5)) hitS = hitS || {}; const ex = p.x-qx, ez = p.z-qz; if (ex || ez) { dx += ex; dz += ez; tw += (l*(ch*ex-sh*ez))*.35 } }
    if (hitS) { c.x += dx; c.z += dz; c.h = angle(c.h+clamp(tw, -.06, .06)); const d = Math.hypot(dx, dz) || 1, nx_ = dx/d, nz_ = dz/d, vn = c.vx*nx_+c.vz*nz_; if (vn < 0) { c.vx -= nx_*vn*1.18; c.vz -= nz_*vn*1.18; const tx = c.vx*.985, tz = c.vz*.985; c.vx = tx; c.vz = tz; if (vn < -3) { hurt(c, (-vn-3)*(c.mine ? 1.05 : 1.7)); FX.hit(c, c.x-nx_*c.half, c.z-nz_*c.half, -vn) } } }
  }
  // sit on the road
  const L = S.wb/2, hf = ground(c.x+sh*L, c.z+ch*L).h, hr = ground(c.x-sh*L, c.z-ch*L).h, gy = (hf+hr)/2; if (c.y > gy+.05) { c.vy -= 19*dt; c.y += c.vy*dt; if (c.y <= gy) { if (c.vy < -7) hurt(c, (-c.vy-7)*2); c.y = gy; c.vy = 0 } } else { const o = c.y; c.y = Math.abs(gy-c.y) > .6 ? gy : damp(c.y, gy, 18, dt); c.vy = clamp((c.y-o)/dt, -9, 9); if (Math.abs(vf) < 8) c.vy = Math.min(c.vy, 0) }
  const acc = clamp((vf-(c.pv || 0))/dt, -14, 14); c.pv = vf; c.pitch = damp(c.pitch, -Math.atan2(hf-hr, S.wb)-acc*(S.bike ? .004 : .0035), 9, dt); const lat = c.w*vf; if (S.bike) c.lean = damp(c.lean, clamp(lat*.075, -.85, .85), 8, dt); else c.roll = damp(c.roll, clamp(-lat*.006, -.07, .07), 7, dt);
  if (!isFinite(c.x+c.z+c.h)) { c.x = px; c.z = pz; c.vx = c.vz = c.w = 0; c.h = 0 }
}
export function hurt(c, n) { if (c.safe || (c.onlyYou && G.time > (c.byYou || 0))) return; const o = c.hp; c.hp = Math.max(0, c.hp-n/c.arm); if (o > 0 && c.hp <= 0) c.fuse = 7 }
export function carPairs(dt) { // cars pushing each other
  const A = G.cars; for (let i = 0; i < A.length; i++) for (let j = i+1; j < A.length; j++) {
    const a = A[i], b = A[j]; if (a.sleep && b.sleep) continue; const R = a.half+b.half+.3; if (Math.abs(a.x-b.x) > R || Math.abs(a.z-b.z) > R) continue; const as = Math.sin(a.h), ac = Math.cos(a.h), bs = Math.sin(b.h), bc = Math.cos(b.h);
    for (const la of circles(a)) for (const lb of circles(b)) { const ax = a.x+as*la, az = a.z+ac*la, bx = b.x+bs*lb, bz = b.z+bc*lb, dx = bx-ax, dz = bz-az, d = Math.hypot(dx, dz) || .01, o = a.r+b.r-d; if (o <= 0 || Math.abs(a.y-b.y) > 1.6) continue; const nx = dx/d, nz = dz/d, ma = 1/a.S.mass, mb = 1/b.S.mass, s = ma+mb; a.x -= nx*o*ma/s; a.z -= nz*o*ma/s; b.x += nx*o*mb/s; b.z += nz*o*mb/s; const vn = (b.vx-a.vx)*nx+(b.vz-a.vz)*nz; b.sleep = a.sleep = false; if (vn < 0) { const J = -1.25*vn/s; a.vx -= nx*J*ma; a.vz -= nz*J*ma; b.vx += nx*J*mb; b.vz += nz*J*mb; const ka = (la*(ac*-nx-as*-nz))*J*ma*.12, kb = (lb*(bc*nx-bs*nz))*J*mb*.12; a.kick = clamp((a.kick || 0)+ka, -2.2, 2.2); b.kick = clamp((b.kick || 0)+kb, -2.2, 2.2); if (vn < -2.5) { if (a.mine) b.byYou = G.time+2.5; if (b.mine) a.byYou = G.time+2.5; const k = (-vn-2.5)*1.25; hurt(a, k*(a.mine ? b.cop ? .32 : .55 : 1)); hurt(b, k*(b.mine ? a.cop ? .32 : .55 : 1)); a.wild = b.wild = 4; a.bumped = b; b.bumped = a; FX.hit(a, ax+nx*a.r, az+nz*a.r, -vn, b) } } }
  }
}
// how fast can it go now and still make the coming corners?
export function cornerSpeed(c, path, i, max) { let d = Math.max(0, dist(path[i], c)-1), v = max; const g = c.S.grip; for (let j = i; j < path.length-1 && d < 90; j++) { const p = path[Math.max(0, j-1)], q = path[j], r = path[j+1], a0 = j === i ? Math.atan2(q.x-c.x, q.z-c.z) : Math.atan2(q.x-p.x, q.z-p.z), l = dist(q, r), a = l < 1 ? 0 : Math.abs(angle(Math.atan2(r.x-q.x, r.z-q.z)-a0)); if (a > .24) { const vc = Math.max(5.5, Math.sqrt(g*8.5/Math.min(1.3, a+.15))*(a > .9 ? .62 : .82)); v = Math.min(v, Math.sqrt(vc*vc+2*6.2*d)) } d += l } return v }
// steering towards a point, for everyone who isn't the player
export function drive(c, tx, tz, speed, dt) { const d = angle(Math.atan2(tx-c.x, tz-c.z)-c.h), mx = c.S.steer/(1+(Math.abs(c.vf)/15)**1.35); if (c.back > 0) { c.back -= dt; c.in.t = -1; c.in.s = clamp(d*2, -1, 1); c.in.hand = 0; return } const want = Math.atan2(2*c.S.wb*Math.sin(d), Math.max(3, Math.hypot(tx-c.x, tz-c.z))); c.in.s = Math.abs(d) > 1.6 ? -Math.sign(d) : clamp(-want/mx, -1, 1); c.in.t = clamp((speed-c.vf)*.55, -1, 1); if (speed < .3 && Math.abs(c.vf) < .5) { c.in.t = 0; c.vx *= .8; c.vz *= .8 } c.in.hand = 0; if (speed > 2 && Math.abs(c.vf) < .6) { c.stuck = (c.stuck || 0)+dt; if (c.stuck > 1.6) { c.stuck = 0; c.back = 1.7 } } else c.stuck = 0 }
export const seatOf = c => { const [x, y, z] = c.S.seat, s = Math.sin(c.h), k = Math.cos(c.h); return { x: c.x+x*k+z*s, y: c.y+y, z: c.z-x*s+z*k } };
export function bodyMatrix(c, out) { qe.set(c.pitch, c.h, c.S.bike ? c.lean : c.roll); return out.compose(v.set(c.x, c.y, c.z), q.setFromEuler(qe), one) }
const rs = new THREE.Matrix4(), rt = new THREE.Matrix4();
export function drawCars(cam) {
  for (const n in PARTS) for (const l of LOD) PARTS[n][l].n = 0; const near_ = G.settings.near || 1;
  for (const c of G.cars) { if (c.hidden) continue; const d = Math.hypot(c.x-cam.x, c.z-cam.z, (c.y-cam.y)); if (d > 420) continue; let li = c.mine && d < 30 || d < 13*near_ ? 0 : d < 70*near_ ? 1 : 2; let L = PARTS[c.type][LOD[li]]; while (L.n >= CAP[LOD[li]] && li < 2) L = PARTS[c.type][LOD[++li]]; if (L.n >= CAP[LOD[li]]) continue; const i = L.n++; bodyMatrix(c, base); const siren = c.type === 'police' ? (c.siren ? 1 : 0) : c.tint[0], dark = c.hp <= 0 ? .18 : 1;
    for (const P of L) { const n = P.p; if (n === 'body') P.me.setMatrixAt(i, base); else { tmp.copy(base); const st = n === 'steer' || n === 'wheel_F' || n.startsWith('wheel_F'); if (c.S.bike && n === 'wheel_F') { const s = CJ.cars[c.type].steer; tmp.multiply(rs.makeTranslation(s[0], s[1], s[2])).multiply(rt.makeRotationY(-c.steer)).multiply(rs.makeTranslation(P.piv[0]-s[0], P.piv[1]-s[1], P.piv[2]-s[2])) } else { tmp.multiply(rs.makeTranslation(P.piv[0], P.piv[1], P.piv[2])); if (st) tmp.multiply(rt.makeRotationY(-c.steer)) } if (n !== 'steer') tmp.multiply(rt.makeRotationX(c.spin%6.2831853)); P.me.setMatrixAt(i, tmp) } P.t.setXYZW(i, siren*dark, c.tint[1]*dark, c.tint[2]*dark, c.brake) } }
  for (const n in PARTS) for (const l of LOD) { const L = PARTS[n][l]; for (const P of L) { P.me.count = L.n; P.me.visible = L.n > 0; if (L.n) { P.me.instanceMatrix.clearUpdateRanges(); P.me.instanceMatrix.addUpdateRange(0, L.n*16); P.me.instanceMatrix.needsUpdate = true; P.t.clearUpdateRanges(); P.t.addUpdateRange(0, L.n*4); P.t.needsUpdate = true } } }
}
