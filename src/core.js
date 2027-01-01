// shared helpers. The city map uses x = east and y = north; three.js uses z = -north.
import * as THREE from 'three';
export { THREE };
export const TAU = Math.PI*2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a+(b-a)*t, rnd = (a = 1, b) => b === undefined ? Math.random()*a : a+Math.random()*(b-a), pick = a => a[Math.random()*a.length|0], dist = (a, b) => Math.hypot(a.x-b.x, a.z-b.z);
export const angle = a => { a = (a+Math.PI)%TAU; return (a < 0 ? a+TAU : a)-Math.PI }, damp = (a, b, k, dt) => a+(b-a)*(1-Math.exp(-k*dt)), hash = (x, y) => { const s = Math.sin(x*127.1+y*311.7)*43758.5453; return s-Math.floor(s) };
export const XW = [-820, -690, -560, -430, -300, -170, -40], XE = [150, 270, 390, 510, 630, 760], YS = [-620, -500, -380, -260, -140, -20, 100, 220, 340, 460, 580];
export const WX = { '-430': 18, '-170': 18, 390: 18 }, WY = { '-260': 18, '-20': 18, 340: 18 }, wx = x => WX[x] || 11, wy = y => WY[y] || 11;
export const X0 = -910, X1 = 850, Y0 = -700, Y1 = 665, RIVER = 42;
export const riverX = y => 55+18*Math.sin(y/170)*clamp((900-Math.abs(y))/500, 0, 1);
export const G = { time: 0, hour: 9.5, night: 0, cars: [], peds: [], settings: { shadows: true, scale: 1, crowd: 1 } };
// Crown Island, south of the river mouth. filled in from the island's own file once it has loaded
export const ISLE = { ready: false, x: [], y: [], w: [], h: [], V: [], H: [], own: {}, rects: {}, harbour: [], track: [], BX: [-430, 390], BL: 345, X: 842, XE: 1422, Y0: -2422, Y1: -1038, wx: x => x === -430 || x === 390 || x === -40 || x === 1110 ? 18 : 11, wy: y => y === -1240 || y === -1700 || y === -2230 ? 18 : 11 };
export const deck = d => d <= 0 || d >= ISLE.BL ? 0 : 15*Math.sin(Math.PI*d/ISLE.BL)**2;
