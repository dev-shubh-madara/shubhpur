// secret codes: Ctrl + H opens a small box, type a code and press Enter
import { G } from './core.js';
import { toast, banner, rupee, $ } from './hud.js';
import * as MI from './missions.js';
import { S as SFX } from './audio.js';
import { stopInput } from './input.js';
const CODES = { ungold: () => { const n = 99999999; MI.SAVE.money += n; MI.store(); SFX.cash(); banner('Gold unlocked', `+${rupee(n)}`, 'good', 3.5) } };
const close = () => { G.typing = false; $('code').hidden = true; $('codeI').blur(); stopInput() };
export function setupCodes(ready) {
  const box = $('code'), inp = $('codeI');
  addEventListener('keydown', e => {
    if (!G.typing) { if (e.code !== 'KeyH' || !e.ctrlKey || e.repeat || !ready()) return; e.preventDefault(); e.stopPropagation(); stopInput(); G.typing = true; inp.value = ''; box.hidden = false; inp.focus(); return }
    e.stopPropagation(); if (e.key === 'Escape' || (e.code === 'KeyH' && e.ctrlKey)) { e.preventDefault(); return close() } if (document.activeElement !== inp) inp.focus();
    if (e.key === 'Enter') { e.preventDefault(); const f = CODES[inp.value.trim().toLowerCase()], any = inp.value.trim(); close(); if (f) f(); else if (any) { SFX.bad(); toast('That code does nothing.') } }
  }, true);
  inp.addEventListener('blur', () => { if (G.typing) setTimeout(() => G.typing && inp.focus(), 0) }); document.addEventListener('pointerlockchange', () => { if (G.typing && !document.pointerLockElement) close() });
}
