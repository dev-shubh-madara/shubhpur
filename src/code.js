// secret codes: Ctrl + H opens a small box, type a code and press Enter
import { G } from './core.js';
import { toast, banner, rupee, $ } from './hud.js';
import * as MI from './missions.js';
import { S as SFX } from './audio.js';
import { stopInput } from './input.js';
import { LAW, setStars, clearPolice } from './police.js';
import { WC, sendWar } from './army.js';
export const GOD = 300; // five minutes
const sky = (h, a, b) => () => { G.fadeTo(() => { G.hour = h; MI.store(); G.fresh_() }); SFX.good(); banner(a, b, 'good', 2.6) };
const CODES = {
  ungold() { const n = 99999999; MI.SAVE.money += n; MI.store(); SFX.cash(); banner('Gold unlocked', `+${rupee(n)}`, 'good', 3.5) },
  godmode() { G.god = GOD; G.P.hp = 100; SFX.good(); banner('God mode', 'Nothing can hurt you for five minutes', 'good', 3.5) },
  // most of the time nobody at the station picks up the phone. sometimes one star goes away
  savecops() { const n = LAW.stars; if (!n) return toast('The police are not looking for you.'); if ((G.dice ? G.dice() : Math.random()) < .30) { if (n === 1) clearPolice(); else setStars(n-1); SFX.good(); banner('One star less', n === 1 ? 'They let you go' : 'They still want you', 'good', 3) } else { SFX.bad(); banner('No deal', 'The police keep coming', 'bad', 3) } },
  night: sky(21.5, 'Night', 'The city lights up'), day: sky(10.5, 'Day', 'The sun is up'),
  aegis() { WC.free = true; sendWar() }
};
const close = () => { G.typing = false; $('code').hidden = true; $('codeI').blur(); stopInput() };
export const runCode = t => { const k = t.trim().toLowerCase().replace(/\s+/g, ''), f = Object.hasOwn(CODES, k) && CODES[k]; if (f) f(); else if (k) { SFX.bad(); toast('That code does nothing.') } return !!f };
export function stepGod(dt) { const e = $('god'); if (!(G.god > 0)) { if (!e.hidden) e.hidden = true; return } G.god -= dt; if (G.god <= 0) { G.god = 0; e.hidden = true; SFX.bad(); toast('God mode is over.'); return } const s = Math.ceil(G.god), t = `God mode ${s/60|0}:${String(s%60).padStart(2, '0')}`; if (e.textContent !== t) e.textContent = t; e.hidden = false; const P = G.P; if (P.hp > 0) P.hp = Math.max(P.hp, 100) }
export function setupCodes(ready) {
  const box = $('code'), inp = $('codeI');
  addEventListener('keydown', e => {
    if (!G.typing) { if (e.code !== 'KeyH' || !e.ctrlKey || e.repeat || !ready()) return; e.preventDefault(); e.stopPropagation(); stopInput(); G.typing = true; inp.value = ''; box.hidden = false; inp.focus(); return }
    e.stopPropagation(); if (e.key === 'Escape' || (e.code === 'KeyH' && e.ctrlKey)) { e.preventDefault(); return close() } if (document.activeElement !== inp) inp.focus();
    if (e.key === 'Enter') { e.preventDefault(); const t = inp.value; close(); runCode(t) }
  }, true);
  inp.addEventListener('blur', () => { if (G.typing) setTimeout(() => G.typing && inp.focus(), 0) }); document.addEventListener('pointerlockchange', () => { if (G.typing && !document.pointerLockElement) close() });
}
