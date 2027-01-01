// how every surface in the city reacts to light
import { THREE } from './core.js';
export const U = { night: { value: 0 }, kb: { value: new THREE.Vector4(9e9, 0, 9e9, 0) }, wet: { value: 0 }, box: { value: Array.from({ length: 4 }, () => new THREE.Vector4(9e9, 0, 9e9, 0)) }, hb: { value: [new THREE.Vector4(9e9, 0, 9e9, 0), new THREE.Vector4(9e9, 0, 9e9, 0), new THREE.Vector4(9e9, 0, 9e9, 0)] }, hy: { value: new THREE.Vector3(9e9, 9e9, 9e9) }, cb: { value: [new THREE.Vector4(9e9, 0, 9e9, 0), new THREE.Vector4(9e9, 0, 9e9, 0)] }, cp: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, cd: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, -1, 0, 0)) }, cc: { value: Array.from({ length: 8 }, () => new THREE.Color()) }, cq: { value: new THREE.Vector4() }, ct: { value: 0 }, ca: { value: new THREE.Color() }, cs: { value: 1 }, day: { value: new THREE.Color() }, inn: { value: 1 }, ref: { value: null }, refK: { value: 0 }, time: { value: 0 }, sig: { value: 0 }, tC: { value: null }, tN: { value: null }, tB: { value: null }, tP: { value: null }, tPN: { value: null }, tL: { value: null }, tH: { value: null }, tLm: { value: null }, lmK: { value: new THREE.Vector4() }, uM: { value: [] }, uT: { value: [] }, wind: { value: new THREE.Vector3(.8, .5, 1) }, eye: { value: new THREE.Vector3() } };
// scanned material, size in metres, bump, roughness, then a tint and how much of the original colour to keep
const K = { 1: [0, 3.2, .9, 1], 2: [1, 1.6, 1.3, 1], 3: [2, 2.6, 1.2, 1, [1.35, 1.12, 1.0], .85], 4: [3, 4.2, .8, 1, [1.12, 1.1, 1.05], .8], 9: [5, 3.4, 1.2, 1, [.62, .80, .42], .75], 10: [0, 3.2, .9, 1], 11: [6, 2.0, .6, 1.1], 12: [5, 2, 1, 1, [.5, .8, .36], .8], 13: [26, 2, 1, 1], 14: [4, 2.6, 1.0, 1, [1.02, .98, .92], .85], 15: [0, 3.2, .9, 1], 16: [0, 3.2, .9, 1], 17: [7, 5, 1.4, 1], 18: [27, 3.2, 1.1, 1], 19: [8, 4.5, 1.0, 1, [1.12, 1.05, .94], 1], 20: [14, 1.9, 1, .9, [1.05, 1.05, 1.02], 1], 21: [16, 1.9, 1, .9, [1.5, 1.7, 2.1], 1], 22: [15, 1.9, 1, .9, [1.0, .80, .66], .8], 23: [9, 4.2, 1.1, 1, [.86, .82, .80], 1], 24: [10, 3.2, 1, 1, [1.75, 1.42, 1.0], .4], 25: [13, 2.6, 1, .8, [1.25, 1.27, 1.3], 1], 26: [11, 2.6, 1, .9, [.34, .52, .74], .3], 27: [12, 2.6, 1, 1, [1.6, 1.5, 1.4], 1],
  28: [17, 4.6, 1, 1, [1.78, 1.64, 1.30], .7], 29: [18, 4.6, 1, 1, [1.60, 1.38, 1.18], .8], 30: [19, 4.6, 1, 1, [1.16, 1.18, 1.16], .9], 31: [20, 4.4, 1, 1, [1.52, 1.42, 1.16], .7], 32: [21, 4.4, 1, 1, [1.62, 1.42, 1.38], .6], 33: [22, 4.6, 1, 1, [1.52, 1.78, 1.42], .55], 34: [23, 4.6, 1, 1, [1.30, 1.28, 1.20], .9], 35: [24, 4.4, 1, 1, [1.20, 1.42, 1.68], .55], 36: [21, 4.4, 1, 1, [1.50, 1.10, .96], .6], 37: [25, 4.6, 1, 1, [1.62, 1.50, 1.64], .55], 38: [0, 3.2, .9, 1],
  40: [28, 3.2, 1, 1, [1.10, 1.13, 1.20], .45], 41: [29, 2.4, .4, 1], 42: [37, 2.4, .4, 1], 43: [30, 3.2, .8, .8], 44: [31, 3.6, .7, .7], 45: [32, 3, 1, 1, [1.28, 1.27, 1.25], .6], 46: [33, 2.4, .8, 1.2, [2.3, 1.95, 1.6], .35], 47: [34, 2.6, .8, 1.3], 48: [35, 2, .5, .6, [.52, .42, .36], 1], 49: [28, 4, .8, 1.15, [1.28, 1.31, 1.36], .12], 50: [36, 3, .9, 1, [.95, .95, .97], .7], 51: [38, 3, 1, 1], 52: [22, 4.4, .45, 1, [1.46, 1.44, 1.38], .3], 53: [5, 2, 1.7, 1, [.40, .60, .26], .8], 54: [8, 4.5, 1, 1, [1.24, 1.15, 1.02], 1] };
for (let i = 0; i < 56; i++) { const k = K[i] || [23, 3.0, .6, 1]; U.uM.value.push(new THREE.Vector4(k[0], 1/k[1], k[2], k[3])); const t = k[4] || [1, 1, 1]; U.uT.value.push(new THREE.Vector4(t[0], t[1], t[2], k[5] === undefined ? 1 : k[5])) }
// ---------------------------------------------------------------- shared light: two shadow ranges, drifting clouds, hazy air
const C = THREE.ShaderChunk, NOISE = `
float hh21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh21(i), hh21(i+vec2(1., 0.)), f.x), mix(hh21(i+vec2(0., 1.)), hh21(i+1.), f.x), f.y); }`;
C.common += NOISE; const a = C.lights_fragment_begin.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'), b = C.lights_fragment_begin.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');
C.lights_fragment_begin = C.lights_fragment_begin.slice(0, a)+`
float sunLit = 1.;
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
{ vec3 wpos = ((vec4(geometryPosition, 1.)-viewMatrix[3])*viewMatrix).xyz; getDirectionalLightInfo(directionalLights[0], directLight); float sh = 1.;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
if (receiveShadow) { vec3 q = vDirectionalShadowCoord[0].xyz; float e = max(max(abs(q.x-.5), abs(q.y-.5))*2., q.z > 1. ? 2. : 0.), k = smoothstep(.86, .98, e); float n = 1., f = 1.;
if (k < 1.) n = getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, 1., directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]);
if (k > 0.) f = getShadow(directionalShadowMap[1], directionalLightShadows[1].shadowMapSize, 1., directionalLightShadows[1].shadowBias, directionalLightShadows[1].shadowRadius, vDirectionalShadowCoord[1]); sh = mix(n, f, k); }
#endif
vec3 cl = directionalLights[1].color; vec2 cp = wpos.xz*.0042+cl.xy; float cv = vn(cp)*.62+vn(cp*2.7+7.)*.38; sh *= 1.-cl.z*smoothstep(.57, .80, cv); sunLit = sh; directLight.color *= sh; RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
#endif
`+C.lights_fragment_begin.slice(b);
C.fog_fragment = `
#ifdef USE_FOG
{ float d = max(0., vFogDepth-12.); float f = 1.-exp(-d*fogNear); vec3 fc = fogColor;
#if defined( STANDARD ) && NUM_DIR_LIGHTS > 0
float s = max(0., dot(normalize(-vViewPosition), directionalLights[0].direction)); fc += directionalLights[0].color*(pow(s, 6.)*.09+pow(s, 40.)*.10);
#endif
gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, min(f, fogFar)); }
#endif`;
// ---------------------------------------------------------------- the city surface
export const LAMP = `uniform sampler2D tLm; uniform vec4 lmK; vec3 lampAt(vec3 p, vec3 n){ float l = texture2D(tLm, p.xz*lmK.xy+lmK.zw).r*1.7; return mix(vec3(1.0, .64, .30), vec3(1.0, .84, .62), step(900., p.z))*l*l*1.0*exp(-max(p.y-1., 0.)*.10)*(.50+.50*max(n.y, 0.))*3.2; }`;
const HEAD = LAMP+`
precision highp sampler2DArray; uniform float uN0, uTime, uSig; float gRa = 1.;
#define uNight (uN0*gRa)
 uniform sampler2DArray tC, tN, tB;
uniform vec3 uDay; uniform float uInn, uWet; uniform vec4 uBox[4]; uniform vec4 uHb[3]; uniform vec4 uKb; uniform vec3 uHy;
#if defined( CLUB ) || defined( PERSON )
uniform vec4 uCb[2], uCp[8], uCd[8], uCq; uniform vec3 uCc[8], uCa; uniform float uCt, uCs;
vec3 clubLight(vec3 p, vec3 n){ vec3 s = vec3(0.); for (int i = 0; i < 8; i++) { vec3 L = uCp[i].xyz-p; float d = length(L); L /= d; float c = dot(-L, uCd[i].xyz), k = smoothstep(uCp[i].w, uCp[i].w+.016, c)*.85+smoothstep(uCp[i].w-.12, 1., c)*.15; s += uCc[i]*(uCd[i].w*k*(.18+.82*max(dot(n, L), 0.))/(1.+d*d*.16)); }
vec3 m = p-uCq.xyz; float d = length(m); m /= d; float a = atan(m.z, m.x)+uCt, e = asin(clamp(m.y, -1., 1.)); float r = floor(e*8.6), w = floor(max(3., 54.*cos((r+.5)/8.6))), x = a*w/6.2832; vec2 f = vec2(fract(x), fract(e*8.6))-.5; float h = hh21(vec2(mod(floor(x), w), r)); s += (h > .5 ? uCc[0] : uCc[2])*step(.35, h)*smoothstep(.24, .12, length(f*vec2(1., 1.)))*uCq.w*max(dot(n, -m), 0.)*1.5; return s; }
#endif
#ifdef INDOOR
varying vec4 vL;
#endif
 uniform vec4 uM[56], uT[56]; varying vec4 vC; varying vec4 vX; varying vec2 vT; varying vec3 vSeed; varying vec3 vWp; varying vec3 vWn; float gRefl = 0., gKind, gRough, gMetal, gAO, gGlass; vec3 gBase, gN, gEm;
#ifdef CAR
varying vec4 vTint;
#endif
#ifdef DENT
varying float vDm; varying vec3 vLp;
float crack(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) { vec2 g = vec2(x, y), o = vec2(hh21(i+g), hh21(i+g+17.)); float d = length(g+o-f); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return 1.-smoothstep(.0, .055, b-a); }
#endif
#ifdef HILL
uniform sampler2D tH;
#endif
#ifdef PERSON
uniform sampler2DArray tP, tPN; varying vec3 vBp; float gLay;
#endif
#ifdef HELD
varying vec3 vBp;
#endif
#ifdef PERSON
float fold(vec3 p){ vec2 a = vec2(p.x*9.+sin(p.y*7.)*.5, p.y*4.5), b = vec2(p.z*9., p.y*4.5+3.); return vn(a)*.6+vn(b)*.6+vn(a*2.7)*.22; }
#endif
float ln1(float u, float c, float w){ float f = fwidth(u)+1e-5; return (1.-smoothstep(w-f*.6, w+f*.6, abs(u-c)))*min(1., w/f*1.4); }
vec3 bump(vec3 n, vec3 T, vec3 B, vec3 m, float k){ return normalize(n*max(m.z, .2)+(T*m.x+B*m.y)*k); }
// looks into a room behind a pane of glass
vec3 room(vec2 p, vec3 d, vec2 sz, float dep, float rn, float lit){ d.z = max(d.z, .05); vec3 i = 1./d; float tx = ((d.x > 0. ? sz.x : -sz.x)-p.x)*i.x, ty = ((d.y > 0. ? sz.y : -sz.y)-p.y)*i.y, tz = dep*i.z, t = min(tz, min(tx, ty)); vec3 h = vec3(p, 0.)+d*t; vec3 c = mix(vec3(.62, .56, .46), vec3(.44, .52, .54), rn); float sh = 1.;
if (t == tz) { c *= .85; float f = step(abs(h.x-(rn-.5)*sz.x), sz.x*.28)*step(h.y, -sz.y*(.1+.3*rn))*1.; c = mix(c, vec3(.20, .13, .08)*(.6+rn), f); f = step(abs(h.x+(rn-.3)*sz.x*.8), .34)*step(abs(h.y-sz.y*.25), .26); c = mix(c, vec3(.30, .16, .10), f); } else if (t == ty) { c = d.y > 0. ? vec3(.75) : vec3(.30, .22, .16); sh = .9; } else { c *= .7; sh = .8; }
float fall = exp(-h.z*.32); vec3 day = c*sh*(.030+.26*fall*fall); vec3 L = vec3(0., sz.y*.9, dep*.5)-h; vec3 nig = c*sh*mix(vec3(1.25, .82, .44), vec3(.88, .98, 1.06), step(.66, fract(rn*7.3)))*(2.0/(1.2+dot(L, L)*.5)); return mix(day*(1.-uN0*.985), nig, lit*(.10+.90*uNight)); }
`;
const SURF = `
#ifdef INDOOR
#define IN 1.
#else
#define IN 0.
#endif

float up_ = 0.; gKind = floor(vX.w+.5); gBase = pow(vC.rgb, vec3(2.2)); gRough = clamp(vX.y/255., .06, 1.); gMetal = vX.z/255.; gAO = 1.; gGlass = 0.; gEm = vec3(0.); float ly = floor(vX.x+.5); vec3 wn = normalize(vWn); gN = wn; vec3 V = normalize(vWp-cameraPosition); float dist = length(vWp-cameraPosition); vec2 gx = dFdx(vT), gy = dFdy(vT); vec3 px = dFdx(vWp), py = dFdy(vWp);
#ifdef CUT
if (vWp.y > .1 && vWp.y < .19) for (int i = 0; i < 4; i++) { vec4 b = uBox[i]; if (vWp.x > b.x+.2 && vWp.x < b.z-.2 && vWp.z > b.y+.2 && vWp.z < b.w-.2) discard; }
#endif
#ifdef NEARFADE
{ if (dist < 2.4 && vWp.y > .5) { float dz = fract(52.9829189*fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (dist < 1.2+dz*1.2) discard; } }
#endif
#ifdef WALL
{ float n = -vWp.z; if (vWp.y > -.3 && (abs(n+260.) < 10.6 || abs(n+20.) < 10.6 || abs(n-340.) < 10.6 || abs(n+700.) < 11.8 || abs(n-665.) < 11.8)) discard; }
#endif
#if !defined( CAR ) && !defined( PERSON ) && !defined( HELD )
#endif
#ifdef CAR
if (gKind == 3.) { gBase = vTint.rgb; gRough = .30; float fl = hh21(floor(vWp.xz*900.)+floor(vWp.y*900.)); gRough += .05*fl; }
#ifdef DENT
{ float n = vn(vLp.zy*vec2(5., 38.)+vLp.x*3.)*.6+vn(vLp.xy*vec2(31., 9.)+vLp.z*4.)*.4, sc = smoothstep(.70, .82, n+min(vDm, .8)*.55)*step(.04, vDm); if (gKind == 3.) { gBase = mix(gBase, vec3(.30, .29, .28), sc*.85); gRough = mix(gRough, .5, sc); gMetal = mix(gMetal, .7, sc); } gBase *= 1.-.55*smoothstep(.25, 1.1, vDm)*vn(vLp.xz*4.+vLp.y*3.); gRough = mix(gRough, .7, smoothstep(.2, 1., vDm)*.5); }
#endif
if (vTint.a < -.5) { gBase = gBase*.05+vec3(.018)*(.4+vn(vWp.xz*9.+vWp.y*7.)); gRough = .92; gMetal = .1; if (gKind != 3.) gKind = 0.; }
#elif defined( PERSON )
{ vec4 c = texture(tP, vec3(vT, ly-1.), -.35); { float z = floor(vX.z+.5); gLay = mod(z, 4.); gMetal = z > 3.5 && z < 7.5 ? .47 : 0.; } bool ct = floor(vX.z+.5) > 8.5; float a = gLay > 1.5 || ct ? c.a : 1.; if (gLay > 1.5 || ct) { a = (a-.42)/max(fwidth(a), .0001)+.5; if (a < .02) discard; diffuseColor.a = clamp(a, 0., 1.); } gBase *= c.rgb; gKind = 0.; gAO = .62+.38*smoothstep(.0, .55, vBp.y); if (gLay < .5) { gBase = mix(vec3(dot(gBase, vec3(.3, .6, .1))), gBase, .86)*vec3(1.42, 1.38, 1.36); gRough = .54; } else if (gLay < 1.5) gBase *= 1.12; else if (gLay > 2.5) { gRough = .74; gBase *= .8+.5*vn(vec2(vT.x*190., vT.y*12.)); } }
#elif defined( HELD )
{ float a = vn(vBp.zy*vec2(60., 260.)), b = vn(vBp.zy*vec2(900., 900.)+vBp.x*700.); gKind = 0.; gBase *= gMetal > .4 ? .80+.35*a : .72+.55*vn(vBp.zy*vec2(24., 420.)+vBp.x*300.)*(gRough < .6 ? 1. : .5); gRough = clamp(gRough+(b-.5)*.10+(a-.5)*.12, .08, 1.); }
#elif defined( HILL )
{ vec3 c = textureGrad(tH, vT, gx, gy).rgb; float st = smoothstep(.80, .62, wn.y); vec2 w1 = vWp.xz/4.6; vec3 g1 = texture(tC, vec3(w1, 26.)).rgb, g2 = texture(tC, vec3(w1*.31+.3, 5.)).rgb, rk = texture(tC, vec3(abs(wn.x) > abs(wn.z) ? vWp.zy/7. : vWp.xy/7., 7.)).rgb; vec3 g = mix(g1, g2, .45)*vec3(.80, .92, .56); g *= .62+.95*texture(tC, vec3(vWp.xz*.0061, 3.)).g*1.4; float lc = dot(c, vec3(.33)); gBase = mix(g*mix(1., lc*5.2, .5), rk*vec3(.95, .88, .80), clamp(st+smoothstep(.02, .10, c.r-c.g)*.6, 0., 1.)); vec3 m = texture(tN, vec3(w1, 26.)).rgb*2.-1.; gN = bump(wn, vec3(1., 0., 0.), vec3(0., 0., -1.), m, 1.1*smoothstep(160., 20., dist)); gRough = .95; }
#else
{ float l = dot(gBase, vec3(.3, .6, .1)); gBase = mix(vec3(l), gBase, .74); }
vec3 T = vec3(1., 0., 0.), B = vec3(0., 0., -1.); float det = gx.x*gy.y-gx.y*gy.x; if (abs(det) > 1e-12) { float r = 1./det; T = (px*gy.y-py*gx.y)*r; B = (py*gx.x-px*gy.x)*r; } else if (abs(wn.y) < .7) { T = normalize(cross(vec3(0., 1., 0.), wn)); B = vec3(0., 1., 0.); } float lT = length(T), lB = length(B); vec3 Tn = T/max(lT, 1e-5), Bn = B/max(lB, 1e-5);
bool up = wn.y > .6; up_ = up ? 1. : 0.; vec2 fp = up ? vWp.xz : abs(wn.x) > abs(wn.z) ? vec2(vWp.z, vWp.y) : vec2(vWp.x, vWp.y); float mac = texture(tC, vec3(fp*.027+.13, 3.)).g*1.35+texture(tC, vec3(fp*.0071, 22.)).g*.9; // big uneven patches so nothing repeats
if (ly > 99.5) { float k = ly-100.; vec3 c = textureGrad(tB, vec3(vT, k), gx, gy).rgb; 
  if (k == 4.) { float gl = textureGrad(tB, vec3(vT, 6.), gx, gy).r; vec2 q = fract(vT*vec2(4., 2.))-.5; vec3 wc = vWp-T*q.x*.25-B*q.y*.5; float r = hh21(floor(wc.xz*2.3+wc.y*3.1)+floor(wc.y*1.7)); vec2 sz = vec2(lT*.25, lB*.5); vec3 d = vec3(dot(V, Tn), dot(V, Bn), -dot(V, wn)); float lit = step(.56, r); vec3 rm = dist < 90. ? room(q*sz, d, max(sz*.75, vec2(1.3, 1.25)), 2.8, fract(r*13.7), lit) : mix(vec3(.05), mix(vec3(1., .62, .3), vec3(.7, .78, .85), step(.66, fract(r*96.)))*.55, lit*uNight); 
    vec3 gc = c; float cur = smoothstep(.10, .24, dot(c, vec3(.33))); gEm = rm*gl*(1.-cur)*.9+c*c*gl*cur*lit*uNight*vec3(1.5, .95, .5); gBase = mix(c*gBase*1.05, c*.35*cur+.012, gl); gGlass = gl; gRough = mix(.55, .07, gl); gMetal = 0.; gN = normalize(wn+gl*(Tn*(vn(fp*.9+r*9.)-.5)+Bn*(vn(fp*.9+31.)-.5))*.020); }
  else { gBase *= c; if (k == 3.) { gEm = c*c*(.05+uNight*.75); gBase *= .9; } if (k < 2.5) { gRough = .55; gEm = c*uNight*.16; gBase *= .55+.45*min(1.2, mac); } if (k == 5.) gRough = .5; if (k == 7.) { gBase = c*.7; gRough = .28; gEm = c*(.10+uNight*.85+IN*.9); } if (k == 8.) { gEm = c*(.20+.9*c)*(.16+uNight*1.15+IN*.6); gBase = c*.25; gRough = .07; gGlass = 1.; } if (k == 9.) { vec2 px2 = vT*vec2(1024., 512.); float dots = dist < 9. ? mix(1., .55+.9*smoothstep(.5, .2, length(fract(px2)-.5)), smoothstep(9., 4., dist)) : 1.; gEm = c*dots*(.75+uNight*1.0); gBase = vec3(.01); gRough = .2; } } }
else if (ly > 4.5 && ly < 8.5) { // glass towers: aluminium frame, tinted panes, a floor behind every pane
  vec2 g = vT*vec2(4., 4.), q = fract(g), id = floor(g); float mw = .020, u1 = ln1(q.x, 0., mw)+ln1(q.x, 1., mw), v1 = 1.-smoothstep(.15-.01, .16+.01, q.y), fr = clamp(u1+v1, 0., 1.); vec3 wc = vWp-T*(q.x-.5)*.25-B*(q.y-.5)*.25; float fl = floor(wc.y/1.6+.5), r = hh21(floor(wc.xz/2.2+.5)+fl*7.1); vec2 sz = vec2(lT, lB)*.25; vec3 d = vec3(dot(V, Tn), dot(V, Bn), -dot(V, wn)); float zone = hh21(vec2(fl, floor((wc.x+wc.z)/13.))); float lit = step(.60, r*.55+zone*.45); vec3 rm = dist < 260. ? room((q-.5)*sz, d, vec2(3.4, sz.y*.55), 5.5, fract(r*9.7), lit) : mix(vec3(.04), mix(vec3(.95, .66, .36), vec3(.66, .76, .86), step(.5, fract(r*51.)))*.42, lit*uNight);
  vec3 tnt = ly == 5. ? vec3(.30, .38, .44) : ly == 6. ? vec3(.26, .36, .34) : ly == 7. ? vec3(.42, .34, .25) : vec3(.28, .30, .35); vec3 frame = ly == 7. ? vec3(.10, .085, .07) : ly == 6. ? vec3(.11, .12, .12) : vec3(.42, .43, .43); frame = mix(frame, frame*.55, v1*step(.01, q.y)); float bl = step(.72, fract(r*5.3))*step(1.-.55*fract(r*17.), q.y); rm = mix(rm, vec3(.34, .33, .30)*(.35*(1.-uNight)+lit*uNight*.8), bl*.8); gEm = rm*tnt*2.0*(1.-fr); gBase = mix(tnt*1.25, frame, fr); gMetal = mix(.80, .55, fr); gRough = mix(.055, .42, fr); gGlass = 1.-fr; gN = normalize(wn+(1.-fr)*(Tn*(hh21(id+fl)-.5)+Bn*(hh21(id.yx+fl*3.)-.5))*.016+(1.-fr)*(Tn*(vn(fp*.5)-.5)+Bn*(vn(fp*.5+9.)-.5))*.014); gBase *= .82+.3*mac*.6; }
else { int L = int(ly); vec4 M = uM[L], Q = uT[L]; bool isle = vWp.z > 711.; bool road = L == 1 || L == 10 || L == 15 || L == 16 || L == 38; vec2 t; vec3 t1 = Tn, b1 = Bn; vec3 fw = fwidth(vWn); bool wide = road || L == 0 || (up && L != 11), plain = !wide && abs(wn.y) < .98 && fw.x+fw.y+fw.z < .004;
  if (road && isle) { M = vec4(39., .42, .8, 1.); Q = vec4(1.); }
  if (L == 0) { t = fp*.42; t1 = up ? vec3(1., 0., 0.) : abs(wn.x) > abs(wn.z) ? vec3(0., 0., 1.) : vec3(1., 0., 0.); b1 = up ? vec3(0., 0., 1.) : vec3(0., 1., 0.); } else if (road || (up && L != 11)) { t = vWp.xz*M.y; t1 = vec3(1., 0., 0.); b1 = vec3(0., 0., 1.); if (road) t = mat2(.966, .259, -.259, .966)*t; } else if (plain) { t1 = normalize(cross(vec3(0., 1., 0.), wn)); b1 = cross(wn, t1); t = vec2(dot(vWp, t1), dot(vWp, b1))*M.y; wide = true; } else t = vec2(vT.x*lT, vT.y*lB)*M.y;
  vec2 dx = wide ? dFdx(t) : gx*vec2(lT, lB)*M.y, dy = wide ? dFdy(t) : gy*vec2(lT, lB)*M.y; vec3 c = textureGrad(tC, vec3(t, M.x), dx, dy).rgb, m = textureGrad(tN, vec3(t, M.x), dx, dy).rgb; float ro = m.b; m.xy = m.xy*2.-1.; m.z = sqrt(max(0., 1.-dot(m.xy, m.xy)));
  float lum = dot(c, vec3(.33)); if (L == 0) { gBase *= IN > .5 ? .94+.12*lum : clamp(.42+lum*1.55, 0., 1.35)*(gMetal > .4 ? 1. : .92); gRough = clamp(gRough*(.72+.5*ro), .08, 1.); gN = bump(wn, t1, b1, m, (gMetal > .4 ? .12 : .35)*smoothstep(60., 8., dist)); }
  else { c = mix(vec3(lum), c, Q.a)*Q.rgb; if (IN > .5 && L == 52) { c = vec3(.80, .77, .72)*(.86+.28*lum); m.xy *= .3; } if (L == 5 || L == 9) { vec3 c2 = texture(tC, vec3(vWp.xz*.083, 26.)).rgb*vec3(.72, .84, .48); c = mix(c, c2, smoothstep(.35, .75, vn(vWp.xz*.11))*.8); } gRough = clamp(ro*M.w, .06, 1.); gN = bump(wn, t1, b1, m, M.z*smoothstep(120., 14., dist)); gMetal = L >= 25 && L <= 27 || (L >= 20 && L <= 22) ? .35 : 0.;
    if (road) { float w = vn(vWp.xz*.23)*.6+vn(vWp.xz*.9)*.4; if (isle) { c *= .82+.30*w; w = w*.4+.6; } else c *= 1.18*(.74+.42*w); vec2 pc = floor(vec2(vWp.x/3.1+floor(vWp.z/4.7)*.37, vWp.z/4.7)), pf = fract(vec2(vWp.x/3.1+floor(vWp.z/4.7)*.37, vWp.z/4.7)); float ph = hh21(pc); if (ph > .90 && !isle) { vec2 e = smoothstep(vec2(.06), vec2(.075), pf)*smoothstep(vec2(.06), vec2(.075), 1.-pf); float in1 = e.x*e.y; c = mix(c, c*.66, in1); vec2 o = smoothstep(vec2(.035), vec2(.05), pf)*smoothstep(vec2(.035), vec2(.05), 1.-pf); c *= 1.-.45*(o.x*o.y-in1); }
      float pnt = 0., yel = 0., u = vT.x, v = fract(vT.y*2.), wear = smoothstep(.10, .55, w*1.1+lum*.55-.08); float da = smoothstep(.505, .515, v)*(1.-smoothstep(.985, .995, v));
      if (L == 10) { pnt = ln1(u, .041, .004)+ln1(u, .959, .004)+(ln1(u, .260, .004)+ln1(u, .740, .004))*da; yel = ln1(u, .484, .004)+ln1(u, .516, .004); float ln = abs(fract(u*4.+.02)-.5); c *= .90+.18*smoothstep(.02, .24, ln); }
      if (L == 15) { pnt = ln1(u, .041, .006)+ln1(u, .959, .006)+ln1(u, .5, .006)*da; float ln = abs(fract(u*2.)-.5); c *= .88+.20*smoothstep(.02, .26, ln); }
      if (L == 16) { pnt = ln1(u, .029, .004)+ln1(u, .971, .004)+(ln1(u, .264, .004)+ln1(u, .736, .004))*da; yel = ln1(u, .488, .004)+ln1(u, .513, .005); c *= .92+.14*smoothstep(.02, .24, abs(fract(u*4.)-.5)); }
      if (L == 38) { float z = fract(vT.x*4.), f = fwidth(vT.x*4.); pnt = smoothstep(0., f+.02, z)*(1.-smoothstep(.56-f, .57+f, z)); } pnt = clamp(pnt, 0., 1.)*wear; yel = clamp(yel, 0., 1.)*wear; c = mix(c, vec3(.60, .59, .55)*(.62+lum*.9), pnt*.92); c = mix(c, vec3(.58, .36, .06)*(.62+lum*.9), yel*.92); gRough = mix(gRough, .62, max(pnt, yel)); m.xy *= 1.-.5*max(pnt, yel);
      float wet = smoothstep(45., 22., dist)*smoothstep(.76, .82, vn(vWp.xz*.17+40.)*.7+vn(vWp.xz*.61)*.3)*(1.-max(pnt, yel)*.4); if (isle) wet *= uWet; wet = mix(wet, max(wet, smoothstep(.30, .62, vn(vWp.xz*.13+11.)*.65+vn(vWp.xz*.7)*.35)), uWet); gRough = mix(gRough, gRough*.52, uWet*.8); c *= 1.-.32*uWet; gRough = mix(gRough, .16, wet); gRefl = wet*.55*(.45+.55*uWet); c *= 1.-.5*wet; gAO = mix(1., .45, wet); gN = normalize(mix(gN, wn, wet*.93)); }
    if (L == 11) { float y = step(.5, fract(vT.x)), wr = smoothstep(.15, .45, vn(vWp.xz*2.3+vWp.y*3.)*.6+lum*.9); c = mix(c*1.1, mix(vec3(.05), vec3(.85, .56, .06), y)*(.7+lum), wr*.92); }
    if (L == 14) { c *= .72+.42*mac*.9; float jn = vn(vWp.xz*1.7); c = mix(c, c*vec3(.62, .60, .55), smoothstep(.62, .85, jn)*.55); } gBase = L == 9 || L == 1 ? c : c*mix(vec3(1.), gBase*1.05, .85); }
  if (!up && !road && ly != 2.) { float hgt = vWp.y, g1 = vn(vec2(fp.x*1.3, 3.))*.7+.5, st = vn(vec2(fp.x*2.6, fp.y*.16))*.6+vn(vec2(fp.x*7.1, fp.y*.35))*.4; float gr = smoothstep(1.7*g1, 0., hgt)*.62+smoothstep(.52, .80, st)*.34; gBase *= mix(vec3(1.), vec3(.42, .37, .31), clamp(gr, 0., .8)*(gMetal > .5 ? .4 : 1.)*(ly >= 40. ? .22 : IN > .5 ? 0. : 1.)); if (IN < .5) gBase *= ly >= 40. ? .88+.16*mac*.85 : .74+.40*mac*.85; gAO *= .72+.28*smoothstep(0., .9, hgt); } else if (!road && L != 14 && IN < .5) gBase *= L >= 40 ? .86+.18*mac*.9 : .72+.34*mac*.9;
  if (wn.y < -.6 && IN < .5) gAO *= .55; if (up && !road && IN < .5 && uWet > .01) { gBase *= 1.-.30*uWet; gRough = mix(gRough, .22+.35*vn(vWp.xz*.8), uWet*.75); } }
if (gKind == 3.) { vec2 q = vWp.xz; float t = uTime; vec2 w = vec2(vn(q*1.3+t*.5)+vn(q*3.1-t*.7)*.5, vn(q*1.3+7.-t*.45)+vn(q*3.1+3.+t*.6)*.5)-.75; gN = normalize(vec3(w.x*.16, 1., w.y*.16)); gRough = .05; gRefl = .35; float ca = pow(1.-abs(vn(q*2.2+w*1.5+t*.3)*2.-1.), 6.); gBase = vec3(.03, .30, .36)*(.8+ca*1.1); gMetal = 0.; }
#endif
if (up_ > .5) { if (IN > .5) gRefl = clamp(.62-gRough*.75, 0., .5); else gRefl = max(gRefl, uWet*.30*smoothstep(.5, .2, gRough)); }
diffuseColor.rgb = gBase;
#ifdef GLASS
diffuseColor.a = max(vC.a, .22);
#ifdef CLEAR
{ float fr = pow(1.-abs(dot(V, wn)), 4.); diffuseColor.rgb = vec3(.02); gRough = .05; gMetal = 0.; diffuseColor.a = .07+.55*fr; }
#endif
#ifdef DENT
if (vDm > .035) { vec2 gp = abs(vLp.x) > .5 && abs(vWn.y) < .5 ? vLp.zy : vLp.xy; float hole = vn(gp*7.)*.5+vn(gp*19.)*.3; if (vDm > .30+hole*.55) discard; float ck = max(crack(gp*9.), crack(gp*23.)*.6)*smoothstep(.03, .10, vDm); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.75, .82, .84), ck); diffuseColor.a = mix(diffuseColor.a, .92, ck); gRough = mix(gRough, .6, ck); }
#endif
#ifdef CAR
if (vTint.a < -.5) discard;
#endif
#endif`;
const EMIS = `
#ifdef INDOOR
#ifdef CLUB
{ vec3 li = vL.rgb*vL.rgb*6.; totalEmissiveRadiance += diffuseColor.rgb*(1.-gMetal*.5)*(li*uCs+vL.a*(uCa*1.5+clubLight(vWp, normalize(gN))))*1.25; if (gKind == 9.) totalEmissiveRadiance += gBase*1.5*uCs; if (gKind == 4.) totalEmissiveRadiance += gBase*2.4; }
#else
{ vec3 li = vL.rgb*vL.rgb*6.; float dy = vL.a*vL.a*6.; totalEmissiveRadiance += diffuseColor.rgb*(1.-gMetal*.6)*(li*vec3(.98, 1.06, 1.16)*uInn+dy*uDay)*1.5; if (gKind == 9.) totalEmissiveRadiance += gBase*2.2*uInn; if (gKind == 4.) totalEmissiveRadiance += gBase*2.4; }
#endif
#endif
totalEmissiveRadiance += gEm;
#ifndef INDOOR
if (uNight > .01) totalEmissiveRadiance += diffuseColor.rgb*(1.-gMetal*.7)*lampAt(vWp, wn)*uNight*gAO;
#endif
if (gKind == 1.) totalEmissiveRadiance += gBase*uNight*3.4;
#ifdef CAR
else if (gKind == 4.) totalEmissiveRadiance += gBase*(.12+uNight*1.6+max(vTint.a, 0.)*6.); else if (gKind == 8.) { float f = step(.5, fract(uTime*2.3+(gBase.r > gBase.b ? 0. : .5))); totalEmissiveRadiance += (gBase.r > gBase.b ? vec3(1., .02, .01) : vec3(.02, .12, 1.))*f*vTint.r*5.; }
#else

#ifndef INDOOR
else if (gKind == 4.) totalEmissiveRadiance += gBase*(.30+uNight*3.6);
#endif

#endif
else if (gKind >= 5. && gKind <= 7.) { float ph = mod(uSig+(vSeed.z > .5 ? 0. : 14.), 28.); float st = ph < 11.5 ? 7. : ph < 14. ? 6. : 5.; vec3 c = gKind == 5. ? vec3(1., .05, .02) : gKind == 6. ? vec3(1., .42, .02) : vec3(.03, 1., .22); totalEmissiveRadiance += c*(st == gKind ? 4.2 : .02); }`;
export function material(o = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, transparent: !!o.glass, depthWrite: !o.glass, side: o.double ? THREE.DoubleSide : THREE.FrontSide }), D = {}; for (const k of ['car', 'glass', 'wall', 'hill', 'person', 'nearfade', 'held', 'indoor', 'dent', 'clear', 'cut', 'club']) if (o[k]) D[k.toUpperCase()] = 1; m.defines = { ...m.defines, ...D, STANDARD: '' }; m.customProgramCacheKey = () => 'city'+Object.keys(D).join();
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { uN0: U.night, uTime: U.time, uDay: U.day, uInn: U.inn, uWet: U.wet, uBox: U.box, uCb: U.cb, uHb: U.hb, uKb: U.kb, uHy: U.hy, uCp: U.cp, uCd: U.cd, uCc: U.cc, uCq: U.cq, uCa: U.ca, uCt: U.ct, uCs: U.cs, uSig: U.sig, tC: U.tC, tN: U.tN, tB: U.tB, tP: U.tP, tPN: U.tPN, tH: U.tH, uM: U.uM, uT: U.uT, tLm: U.tLm, lmK: U.lmK });
    s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef DENT
vDm = 0.; vLp = position; bend(iD0, position, transformed, vDm); bend(iD1, position, transformed, vDm); bend(iD2, position, transformed, vDm); bend(iD3, position, transformed, vDm);
#endif`).replace('#include <common>', `#include <common>
attribute vec4 aCol; attribute vec4 aX;
#ifdef INDOOR
attribute vec4 aL; varying vec4 vL;
#endif
 varying vec4 vC; varying vec4 vX; varying vec2 vT; varying vec3 vSeed; varying vec3 vWp; varying vec3 vWn;
#ifdef CAR
attribute vec4 iTint; varying vec4 vTint;
#endif
#ifdef DENT
attribute vec4 iD0, iD1, iD2, iD3; varying float vDm; varying vec3 vLp;
void bend(vec4 D, vec3 p, inout vec3 o, inout float dm){ if (D.w < .005) return; vec3 q = (p-vec3(D.x, .62, D.z))*vec3(1., .72, 1.); float f = exp(-dot(q, q)/(.20+D.w*1.1)), k = f*D.w; o += vec3(sin(D.y), 0., cos(D.y))*k*(.95+.32*sin(p.x*7.+p.y*6.)*sin(p.z*8.+p.y*5.)); o += vec3(sin(p.y*17.+p.z*11.), sin(p.x*13.+p.z*9.)+step(.7, p.y)*.9, sin(p.x*15.+p.y*8.))*k*.13; dm += k*2.6; }
#endif
#if defined( PERSON ) || defined( HELD )
varying vec3 vBp;
#endif`).replace('#include <project_vertex>', `#include <project_vertex>
#if defined( PERSON ) || defined( HELD )
vBp = position;
#endif
vC = aCol; vX = aX;
#ifdef INDOOR
vL = aL*2.008;
#endif
 vec4 wq = vec4(transformed, 1.); vec3 wnn = objectNormal;
#ifdef USE_INSTANCING
wq = instanceMatrix*wq; wnn = mat3(instanceMatrix)*wnn; vSeed = vec3(instanceMatrix[3].xz, abs(instanceMatrix[0][0]));
#else
vSeed = vec3(0.);
#endif
vWp = (modelMatrix*wq).xyz; vWn = mat3(modelMatrix)*wnn;
#ifdef CAR
vTint = iTint; vT = vec2(0.);
#else
vT = uv;
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>'+HEAD).replace('#include <map_fragment>', SURF).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gRough, .05, 1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;').replace('#include <normal_fragment_maps>', `
#if defined( PERSON )
if (vX.w > .5 && length(vViewPosition) < 26.) { vec3 m = texture(tPN, vec3(vT, floor(vX.w+.5)-1.)).rgb*2.-1.; vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 s0 = dFdx(vT), s1 = dFdy(vT); vec3 N = normal, q1p = cross(q1, N), q0p = cross(N, q0), T = q1p*s0.x+q0p*s1.x, B = q1p*s0.y+q0p*s1.y; float k = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); normal = normalize(T*k*m.x*1.25+B*k*m.y*1.25+N*max(m.z, .3)); }
#elif defined( DENT )
if (vDm > .03) { vec3 a = vLp*4.2; normal = normalize(normal+min(vDm, .7)*.62*(vec3(vn(a.xy+a.z), vn(a.yz+a.x+9.), vn(a.zx+a.y+19.))-.5)); }
#elif !defined( CAR )
normal = normalize((viewMatrix*vec4(gN, 0.)).xyz);
#ifdef DOUBLE_SIDED
normal *= faceDirection;
#endif
#endif`).replace('#include <emissivemap_fragment>', EMIS).replace('#include <opaque_fragment>', `#include <opaque_fragment>
#if !defined( GLASS ) && !defined( PERSON )
gl_FragColor.a = 1.-gRefl;
#endif`).replace('#include <aomap_fragment>', `
#ifdef INDOOR
reflectedLight.directDiffuse *= 0.; reflectedLight.directSpecular *= .04; reflectedLight.indirectDiffuse *= 0.; reflectedLight.indirectSpecular *= .55*uInn;
#endif
#if defined( PERSON ) || defined( HELD )
for (int i = 0; i < 3; i++) { vec4 b = i == 2 ? uKb : uBox[i]; if (vWp.x > b.x && vWp.x < b.z && vWp.z > b.y && vWp.z < b.w && vWp.y < 13.) { vec3 nn = normalize(vWn), li = (vec3(1.05, .97, .86)*uInn*1.02+uDay*.10)*(.62+.38*nn.y+.10*sin(vWp.x*.7)); reflectedLight.directDiffuse = diffuseColor.rgb*li; reflectedLight.directSpecular *= .05; reflectedLight.indirectDiffuse *= 0.; reflectedLight.indirectSpecular *= .7*uInn; } }
#endif
#if defined( PERSON ) || defined( HELD )
for (int i = 0; i < 3; i++) { vec4 b = uHb[i]; float hy = i == 0 ? uHy.x : i == 1 ? uHy.y : uHy.z, dy = vWp.y-hy; if (dy > -.2 && dy < 3.3 && vWp.x > b.x && vWp.x < b.z && vWp.z > b.y && vWp.z < b.w) { bool tn = b.z-b.x < b.w-b.y; float fr = tn ? vWp.x-b.x : b.w-vWp.z, u = smoothstep(4.1, 5.2, fr), w = smoothstep(11., 4., fr); vec3 nn = normalize(vWn)*(gl_FrontFacing ? 1. : -1.), fd = tn ? vec3(-1., 0., 0.) : vec3(0., 0., 1.); vec3 li = vec3(1., .74, .50)*uInn*(1.05+.45*nn.y+.18*nn.x)+uDay*(.10+.34*w*(.5+.5*dot(nn, fd))); reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, diffuseColor.rgb*li, u); reflectedLight.directSpecular *= 1.-.85*u; reflectedLight.indirectDiffuse *= 1.-u; reflectedLight.indirectSpecular *= mix(1., .5*uInn, u); } }
#endif
#ifdef PERSON
for (int i = 0; i < 2; i++) { vec4 b = uCb[i]; if (vWp.x > b.x && vWp.x < b.z && vWp.z > b.y && vWp.z < b.w && vWp.y < 6.5) { vec3 nn = normalize(vWn)*(gl_FrontFacing ? 1. : -1.), q = vWp-vec3((b.x+b.z)*.5, 0., (b.y+b.w)*.5); vec3 li = uCa*(1.3+.5*nn.y)+vec3(1., .50, .20)*.55*smoothstep(5.5, 10., q.x)*(.6+.4*nn.x)+vec3(1., .30, .48)*.30*smoothstep(-5.5, -10., q.x)+(uCc[0]*.5+uCc[2]*.5)*.10*max(-nn.y, 0.)+clubLight(vWp, nn)*1.15; vec3 vv = normalize(cameraPosition-vWp); li += uCc[4]*pow(1.-max(dot(nn, vv), 0.), 3.)*.55; reflectedLight.directDiffuse = diffuseColor.rgb*li; vec3 hh = vec3(0.); for (int j = 0; j < 8; j += 2) { vec3 L = normalize(uCp[j].xyz-vWp); hh += uCc[j]*pow(max(dot(nn, normalize(L+vv)), 0.), mix(90., 12., gRough))*(1.-gRough)*uCd[j].w*.028; } reflectedLight.directSpecular = hh; reflectedLight.indirectDiffuse *= 0.; reflectedLight.indirectSpecular *= .12; } }
#endif
reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO*mix(1., .35+.65*sunLit, step(.2, material.roughness));`) }; return m }
// ---------------------------------------------------------------- leaves and grass in the wind
export const WIND = `
uniform float uTime; uniform vec3 uWind;
vec3 sway(vec3 p, vec3 root, float tip, float ph, float H){ float g = .55+.45*sin(uTime*.45+root.x*.013+root.z*.017)+.35*sin(uTime*1.1+root.x*.05); float t = uTime*1.5+root.x*.09+root.z*.07; float h = clamp((p.y-root.y)/H, 0., 1.3); vec2 d = uWind.xy; p.xz += d*(sin(t)*.5+.75)*g*h*h*.24*uWind.z; float f = ph*6.28; p += vec3(sin(uTime*3.1+f+p.x*.6), .55*sin(uTime*3.9+f*1.7), cos(uTime*2.7+f*1.3+p.z*.6))*tip*.075*(.35+g)*uWind.z; return p; }`;
const LV = `attribute vec4 aW; varying vec2 vT; varying vec3 vWp; varying float vLeaf, vAO, vRnd; ${WIND}`, LVP = `
mat4 IM = modelMatrix*instanceMatrix; vec4 wq = IM*vec4(transformed, 1.); vec3 rt = IM[3].xyz; wq.xyz = sway(wq.xyz, rt, aW.x/255., aW.y/255., 8.); vT = uv; vLeaf = aW.z; vAO = aW.w/255.; vRnd = fract(rt.x*.137+rt.z*.293); vWp = wq.xyz; vec4 mvPosition = viewMatrix*wq; gl_Position = projectionMatrix*mvPosition;`;
const LF = `varying vec2 vT; varying vec3 vWp; varying float vLeaf, vAO, vRnd; uniform sampler2D tL; vec4 leaf(){ float c = floor(vLeaf+.5)-1.; vec2 q = clamp(vT, .004, .996); vec2 u = (vec2(mod(c, 2.), 1.-floor(c/2.))+q)*.5; return texture2D(tL, u, -.6); }`;
export function leafMaterial() { const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, side: THREE.DoubleSide, alphaToCoverage: true }); m.customProgramCacheKey = () => 'leaf'; m.onBeforeCompile = s => { Object.assign(s.uniforms, { uTime: U.time, uWind: U.wind, tL: U.tL, tC: U.tC, tN: U.tN, tLm: U.tLm, lmK: U.lmK, uNight: U.night }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n'+LV).replace('#include <project_vertex>', LVP).replace('#include <worldpos_vertex>', 'vec4 worldPosition = wq;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; uniform sampler2DArray tC, tN; uniform float uNight;\n'+LAMP+LF).replace('#include <map_fragment>', `
vec3 trans = vec3(0.); { float ld = length(vViewPosition); if (ld < 4.2 && fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > (ld-1.4)/2.8) discard; } float isL = step(.5, vLeaf); if (isL > .5) { vec4 l = leaf(); float a = (l.a-.42)/max(fwidth(l.a), .0001)+.5; if (a < .02) discard; diffuseColor.a = clamp(a, 0., 1.); vec3 c = l.rgb*mix(vec3(.84, .96, .72), vec3(1.10, 1.02, .78), vRnd); diffuseColor.rgb = c*1.25; trans = c; } else { vec3 c = texture(tC, vec3(vT*vec2(1.6, 1.6), 1.)).rgb; diffuseColor.rgb = c*.78; diffuseColor.a = 1.; } diffuseColor.rgb *= .45+.55*vAO; if (uNight > .01) trans += 0.;`).replace('#include <emissivemap_fragment>', 'if (uNight > .01) totalEmissiveRadiance += diffuseColor.rgb*lampAt(vWp, vec3(0., .4, 0.))*uNight*.48;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.95, .58, isL);').replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ float back = max(0., dot(normalize(vViewPosition), -directionalLights[0].direction)); reflectedLight.directDiffuse += isL*trans*vec3(.95, 1.05, .35)*directionalLights[0].color*sunLit*(.10+.42*pow(back, 3.))*vAO*.42; }`).replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= .25+.75*vAO; reflectedLight.indirectSpecular *= vAO*.5; reflectedLight.directSpecular *= .5;') }; return m }
export function leafDepth() { const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); m.customProgramCacheKey = () => 'leafd'; m.onBeforeCompile = s => { Object.assign(s.uniforms, { uTime: U.time, uWind: U.wind, tL: U.tL }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n'+LV).replace('#include <project_vertex>', LVP); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n'+LF).replace('#include <map_fragment>', 'if (vLeaf > .5 && leaf().a < .4) discard;') }; return m }
