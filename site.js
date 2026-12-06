// The page: scroll drives the camera along the journey, worlds rise as you arrive and fold flat as you leave,
// and a paper sheet for each chapter slides in on the left. The 3D world itself is scene.js.
import { H, ZONES, SPACING, N, lives, buildRest } from './scene.js';
import { polarCameraPos, smootherstep } from 'papercraft/lib/paper-motion.js';
import { WORLDS, PROFILE } from './content.js';
import { paperSheet } from 'papercraft/lib/paperkit-2d.js';

const Q = new URLSearchParams(location.search);
let FIXED = Q.has('p') ? Math.max(0, Math.min(N - 1, Number(Q.get('p')))) : null;   // ?p=2.5: a fixed camera (captures)
const CAPTURE = Q.has('capture');
const narrow = () => innerWidth / innerHeight < 0.9;

// ---- the camera on the journey --------------------------------------------------------------------------------
let pT = FIXED ?? 0, pS = pT, pV = 0;              // target progress (scroll), smoothed progress, its velocity
const ease = (f) => smootherstep(0, 1, f);
const camAt = (p, time) => {
  const i0 = Math.min(N - 2, Math.floor(p)), f = p - i0, e = ease(f), arc = Math.sin(Math.PI * e);
  const side = narrow() ? 6 : -1;                   // wide: the world sits right of the sheet; tall: centred on the landmarks
  const tgt = [i0 * SPACING + e * SPACING + side, 1.5, -5];
  return { tgt, pos: polarCameraPos({ target: tgt, azim: 0, pitchDeg: 45 + 3 * arc, dist: 54 + 14 * arc, time, drift: 0.14 }) };
};
H.setCameraController((time, dt, ctx) => {
  // critically damped follow of the scroll position (smooth, never overshoots past a world)
  // a fast scroller never outruns the build: the camera waits at the edge of the last world that is ready (the
  // background build finishes the rest in a few seconds), then glides on
  const ready = ZONES.findIndex((z) => !z.built), cap = ready < 0 ? N - 1 : Math.max(0, ready - 1 + 0.42);
  const goal = Math.min(pT, cap);
  document.body.classList.toggle('waiting', pT > cap + 0.05);
  const w = 4.2, x = pS - goal; const a = -w * w * x - 2 * w * pV; pV += a * dt; pS += pV * dt;
  if (FIXED !== null) { pS = FIXED; pV = 0; }
  const c = camAt(pS, time);
  ctx.target.set(...c.tgt); ctx.camera.position.set(...c.pos); ctx.camera.lookAt(ctx.target);
  ctx.fitShadow(ctx.lights, ctx.target);
  driveWorlds(); driveLight(); driveUI();
});

// ---- worlds rise on arrival, fold flat on leaving -------------------------------------------------------------
function raise(z, open) {
  const hs = z.hinges.slice().sort((a, b) => a.order - b.order), o0 = hs.length ? hs[0].order : 0, o1 = hs.length ? hs[hs.length - 1].order : 0;
  const lm = new Set(z.landmarks);
  hs.forEach((h) => {
    const k = open ? h.order - o0 : o1 - h.order, delay = 0.05 + k * (open ? 0.07 : 0.03) + h.jit;
    if (lm.has(h)) H.fold(h, open, delay); else { h.onStart = null; h.set(open ? 1 : 0, delay); }   // sound on landmarks only
  });
  z.open = open;
}
function driveWorlds() {
  ZONES.forEach((z, i) => {   // worlds out of frame are not drawn at all (draw calls and shadow passes stay small)
    const show = Math.abs(pS - i) < 1.55; if (z.shown !== show) { z.shown = show; for (const h of z.hinges) h.group.visible = show; } });
  ZONES.forEach((z, i) => { if (!z.built) return; const d = Math.abs(pS - i); if (!z.open && d < 0.7) raise(z, true); else if (z.open && d > 1.3) raise(z, false); });
  for (const L of lives) { const on = L.zone < 0 || Math.abs(pS - L.zone) < 0.85; L.life.group.visible = on; }
}
H.onStep((t, dt) => { for (const L of lives) if (L.life.group.visible) L.life.update(dt, H.target); });
H.onRestart(() => { ZONES.forEach((z) => { z.open = false; }); for (const L of lives) L.life.reset(H.target); lastMood = -1; });

// ---- light: cold and clear at the glacier, dusk at the contact plaza --------------------------------------------
let lastMood = -1;
function driveLight() {
  const snow = Math.max(0, 1 - Math.abs(pS - 1) * 1.1), dusk = smootherstep(3.6, 4.9, pS), key = Math.round((snow * 7 + dusk * 13) * 200);
  if (key === lastMood) return; lastMood = key;
  if (dusk > 0.001) H.mixMood('day', 'dusk', dusk); else H.mixMood('day', 'snow', snow);
  lives[lives.length - 1].life.setNight(dusk);
}

// ---- the page: sheets, the tab strip, scrolling -----------------------------------------------------------------
document.documentElement.style.setProperty('--paper', `url(${paperSheet({ size: 384, color: '#ffffff', mottle: 0.035, fibres: 0.7 }).toDataURL()})`);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ui = document.getElementById('ui');
const sheets = WORLDS.map((w, i) => {
  const el = document.createElement('article'); el.className = 'sheet'; el.id = w.id; el.dataset.i = i;
  const links = w.links === 'contact'
    ? `<div class="links"><a class="btn primary" href="mailto:${esc(PROFILE.email)}">Email me</a><a class="btn" href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub</a><a class="btn" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="${esc(PROFILE.resume)}" target="_blank" rel="noopener">Résumé</a></div>`
    : `<div class="links">${w.links.map(([t, h], k) => `<a class="btn${k === 0 ? ' primary' : ''}" href="${esc(h)}"${h.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${esc(t)}</a>`).join('')}</div>`;
  el.innerHTML = `<div class="card">
    <p class="kicker">${esc(w.kicker)}</p>
    ${i === 0 ? `<h1><span class="name">${esc(PROFILE.name)}</span><span class="role">${esc(PROFILE.role)}</span></h1><p class="lead">${esc(w.title)}</p>` : `<h2>${esc(w.title)}</h2>`}
    <p class="body">${esc(w.body)}</p>
    ${w.stats.length ? `<dl class="stats">${w.stats.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : ''}
    ${w.tags.length ? `<ul class="tags">${w.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    ${w.more ? `<details${narrow() ? '' : ' open'}><summary>More builds</summary><ul class="more">${w.more.map((m) => Array.isArray(m) ? `<li><a href="${esc(m[1])}" target="_blank" rel="noopener">${esc(m[0])}</a></li>` : `<li>${esc(m)}</li>`).join('')}</ul></details>` : ''}
    ${links}
  </div>`;
  ui.appendChild(el); return el;
});
const nav = document.getElementById('tabs');
WORLDS.forEach((w, i) => { const a = document.createElement('a'); a.href = `#${w.id}`; a.textContent = w.tab; a.dataset.i = i; nav.appendChild(a); });
const tabs = [...nav.children];
let active = -1;
function driveUI() {
  const i = Math.round(pS);
  if (i === active) return; active = i;
  sheets.forEach((s, k) => s.classList.toggle('on', k === i));
  tabs.forEach((t, k) => t.classList.toggle('on', k === i));
}
// scroll: one screen of scroll per chapter; hash links jump there
const spacer = document.getElementById('scroll');
const layout = () => { spacer.style.height = `${(N - 1) * innerHeight + innerHeight}px`; };
layout(); addEventListener('resize', layout);
const fromScroll = () => { if (scrollY > 40) document.body.classList.add('scrolled'); if (FIXED === null) pT = Math.max(0, Math.min(N - 1, scrollY / innerHeight)); };
addEventListener('scroll', fromScroll, { passive: true });
const goTo = (i) => scrollTo({ top: i * innerHeight, behavior: 'smooth' });
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const i = WORLDS.findIndex((w) => `#${w.id}` === a.getAttribute('href')); if (i < 0) return; e.preventDefault(); goTo(i); history.replaceState(null, '', a.getAttribute('href')); });
addEventListener('keydown', (e) => { if (e.target.closest('input,textarea')) return; if (['ArrowDown', 'PageDown'].includes(e.code)) { e.preventDefault(); goTo(Math.min(N - 1, Math.round(pT) + 1)); } if (['ArrowUp', 'PageUp'].includes(e.code)) { e.preventDefault(); goTo(Math.max(0, Math.round(pT) - 1)); } });
{ const i = WORLDS.findIndex((w) => `#${w.id}` === location.hash); if (i > 0 && FIXED === null) { scrollTo(0, i * innerHeight); pT = pS = i; } }
fromScroll();
if (CAPTURE) document.body.classList.add('capture');
window.__site = { setP: (v) => { FIXED = v; pT = pS = v; } };   // review captures: hold the camera on a chapter

// loading: the world prints its paper before the first frame
H.start();
const wait = () => (window.__papercraft?.ready ? (document.body.classList.add('ready'), setTimeout(() => buildRest(), 600)) : requestAnimationFrame(wait)); wait();
