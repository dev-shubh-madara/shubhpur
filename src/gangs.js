// Bhau's men hold five corners of the city. Clear one out and the money is yours
import { G, rnd, pick, dist, angle } from './core.js';
import { ground, pushCircle } from './world.js';
import { shout } from './people.js';
import { foe, equip, GUNS } from './combat.js';
import { LAW } from './police.js';
import { at, spot, person, gain, SAVE, M, store } from './missions.js';
import { HUD, banner, toast, bar, rupee, objective } from './hud.js';
export const DENS = [
  { at: 'factory', name: 'Factory gate', men: 3, guns: [], pay: 3000 },
  { at: 'water', name: 'Water works', men: 4, guns: ['katta'], pay: 5000 },
  { at: 'station', name: 'Station yard', men: 4, guns: ['katta', 'nagin'], pay: 8000 },
  { at: 'cinema', name: 'Behind the cinema', men: 5, guns: ['nagin', 'nagin', 'bichhu'], pay: 13000 },
  { at: 'stadium', name: 'Stadium parking', men: 6, guns: ['nagin', 'bichhu', 'bichhu', 'toofan'], pay: 20000 }];
const REST = 12*60e3; let on = null; const LINES = ['Kaun hai be?', 'Yeh Bhau ka area hai!', 'Wrong turn, hero.', 'Pakdo isko!', 'Get him!'];
export const denOpen = i => Date.now()-((SAVE.dens || {})[i] || 0) > REST, gang = () => on;
const where = D => D.p ||= (() => { const s = spot(at[D.at].x, at[D.at].z), r = s.road, l = Math.hypot(s.x-r.x, s.z-r.z) || 1; return { x: s.x+(s.x-r.x)/l*5.2+Math.sin(s.h)*24, z: s.z+(s.z-r.z)/l*5.2+Math.cos(s.h)*24, h: Math.atan2(r.x-s.x, r.z-s.z) } })();
function wipe() { if (!on) return; for (const g of on.L) { equip(g, null); g.aiming = false; g.leave = true; g.foe = false; if (g.state !== 'down') g.state = 'npc' } on = null; G.quiet = false; bar(null, null) }
export function stepGangs(dt, P) {
  if (M.cur) { if (on) wipe(); return } DENS.forEach((D, i) => { if (denOpen(i)) { const p = where(D); HUD.marks.push({ x: p.x, z: p.z, k: 'gang', edge: dist(p, P) < 220 }) } });
  if (!on) { if (P.dead) return; for (let i = 0; i < DENS.length; i++) { const D = DENS[i], p = where(D); if (!denOpen(i) || dist(p, P) > 95) continue; const L = []; for (let k = 0; k < D.men; k++) { const a = k/D.men*6.283+.4, r = 1.6+k%2*.9, g = person(k%3 === 2 ? 'verma-ji' : 'goon', p.x+Math.sin(a)*r, p.z+Math.cos(a)*r, a+Math.PI, { look: k%5, hp: 70+i*12+(k === 0 ? 45 : 0), foe: true, state: 'wait' }); pushCircle(g, .4); g.y = ground(g.x, g.z).h; g.str = 1+i*.1; g.cash = 80+i*60+(rnd(80)|0); if (D.guns[k]) { g.arm = D.guns[k]; g.keep = g.arm === 'toofan' ? 8 : rnd(11, 18) } L.push(g) } on = { i, D, p, L, hot: false }; break } return }
  const { D, p, L } = on, d = dist(p, P); if (d > 135 || (P.dead && !on.over)) { if (P.dead) { on.over = true; for (const g of L) foe(g, dt); return } wipe(); return } if (on.over) { wipe(); return }
  if (!on.hot) { const shot = G.time-(G.armed || -99) < .5 && d < 60; let c = shot; for (const g of L) { g.y = ground(g.x, g.z).h; g.play(g === L[0] ? 'talk' : 'idle', .4); if ((!G.chase && dist(g, P) < (P.car ? 7 : 9)) || g.state !== 'wait' || g.hp < 70) c = true } if (c) { on.hot = true; G.quiet = true; L.forEach((g, k) => { if (g.state === 'wait') g.state = 'foe'; if (g.arm) equip(g, g.arm); g.wait_ = .4+k*.3; g.stun = k*.12 }); shout.say(L[0], pick(LINES)) } else return }
  let n = 0, sum = 0; for (const g of L) { if (foe(g, dt)) { n++; sum += 1; if (g.x && Math.random() < dt*.05) shout.say(g, pick(LINES)) } else if (g.cash) { gain(g.cash); toast('+'+rupee(g.cash)); g.cash = 0 } } bar(D.name, n/L.length); if (!HUD.goal) objective('Beat every man here');
  if (!n) { SAVE.dens ||= {}; SAVE.dens[on.i] = Date.now(); G.onDen && G.onDen(on.i); gain(D.pay); banner(D.name+' cleared', '+'+rupee(D.pay), 'good', 4.2); objective(''); store(); wipe() }
}
