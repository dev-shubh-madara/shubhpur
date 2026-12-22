// the street map used by the GPS and the full map, drawn from the real roads and buildings
import { XW, XE, YS, wx, wy, RIVER, riverX } from './core.js';
import { W } from './world.js';
import { edges } from './roads.js';
export const MAP = { size: 2048, px: 2048/1980, cx: -30, cz: -170 };
export function drawCityMap() {
  const c = document.createElement('canvas'); c.width = c.height = MAP.size; const g = c.getContext('2d'), k = MAP.px, h = MAP.size/2; g.fillStyle = '#17303b'; g.fillRect(0, 0, MAP.size, MAP.size); g.setTransform(k, 0, 0, k, h-MAP.cx*k, h-MAP.cz*k); g.lineJoin = g.lineCap = 'round';
  const bank = s => { g.beginPath(); g.moveTo(s*3000, 748); for (let z = 748; z >= -1300; z -= 12) g.lineTo(riverX(-z)+s*RIVER, z); g.lineTo(s*3000, -1300); g.closePath(); g.fill() }; g.fillStyle = '#22292a'; bank(-1); bank(1);
  const tris = (L, col) => { g.fillStyle = g.strokeStyle = col; g.lineWidth = .8; for (let i = 0; i < L.length;) { g.beginPath(); for (let n = 0; n < 3000 && i < L.length; n++, i += 9) { g.moveTo(L[i], L[i+2]); g.lineTo(L[i+3], L[i+5]); g.lineTo(L[i+6], L[i+8]); g.closePath() } g.fill(); g.stroke() } }; tris(W.lawns[0], '#26362a');
  g.fillStyle = '#2b3135'; for (const XS of [XW, XE]) for (let i = 0; i < XS.length-1; i++) for (let j = 0; j < YS.length-1; j++) { const x0 = XS[i]+wx(XS[i])/2, x1 = XS[i+1]-wx(XS[i+1])/2, y0 = YS[j]+wy(YS[j])/2, y1 = YS[j+1]-wy(YS[j+1])/2; g.fillRect(x0, -y1, x1-x0, y1-y0) }
  tris(W.lawns[2], '#2f4a35');
  const line = (e, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); e.pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke() }, E = edges.slice().sort((a, b) => a.w-b.w); for (const e of E) line(e, e.w+4, '#14181a'); for (const e of E) line(e, e.w, e.ring ? '#a3a08f' : e.w > 15 ? '#9aa2a6' : '#747d82');
  for (const s of W.solids) if (s.tag && s.h > 3.5 && s.hx > 1.5 && s.hz > 1.5) { const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [s.x+a*s.hx*s.c+b*s.hz*s.s, s.z-a*s.hx*s.s+b*s.hz*s.c]); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = s.h > 30 ? '#59636a' : '#444c52'; g.fill(); g.strokeStyle = '#1c2124'; g.lineWidth = .9; g.stroke() }
  return c;
}
