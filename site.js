// The journey page: scroll drives the camera through six worlds. Every world has its own way in: its own camera move,
// its own order of rising, its own idle camera and its own way the text sheet arrives. The 3D world itself is scene.js.
import { H, ZONES, SPACING, N, lives, buildRest, prewarm } from './scene.js';
import { polarCameraPos, smootherstep } from 'papercraft/lib/paper-motion.js';
import { WORLDS } from './content.js';
import { mountNav } from './nav.js';

const Q = new URLSearchParams(location.search);
let FIXED = Q.has('p') ? Math.max(0, Math.min(N - 1, Number(Q.get('p')))) : null;   // ?p=2.5: a fixed camera (captures)
const CAPTURE = Q.has('capture');
const narrow = () => innerWidth / innerHeight < 0.9;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// ---- the camera: one committed move per passage, a different one each time -----------------------------------
// each passage i -> i+1: how the camera travels (lift = extra pitch, pull = extra distance, swing = orbit, dip = lower)
const PASSAGE = [
  { lift: 11, pull: 20, swing: 0, ease: 'glide' },     // Origin -> glacier: a crane shot up over the hills
  { lift: 2, pull: 12, swing: 0.55, ease: 'glide' },   // glacier -> field: an orbit round to the side
  { lift: -4, pull: -4, swing: -0.2, ease: 'rush' },   // field -> site: a low, fast truck at drone height
  { lift: 13, pull: 8, swing: 0, ease: 'glide' },      // site -> yard: a top-down drift across the blueprint
  { lift: 3, pull: 16, swing: -0.5, ease: 'slow' },    // yard -> plaza: a slow swing into dusk
];
// while a world is held: its own idle camera
const IDLE = [
  (t) => ({ azim: Math.sin(t * 0.09) * 0.06, pitch: 0, dist: 0, dx: 0 }),                  // Origin: a still tripod, a breath of drift
  (t) => ({ azim: Math.sin(t * 0.07) * 0.16, pitch: 1.5, dist: -2, dx: 0 }),               // glacier: a slow orbit round the lake
  (t) => ({ azim: 0.05, pitch: -2 + Math.sin(t * 0.4) * 0.6, dist: -4, dx: Math.sin(t * 0.25) * 1.2 }),  // field: hand-held, close
  (t) => ({ azim: -0.08, pitch: 5, dist: 2, dx: 0 }),                                      // site: steep, like reading a plan
  (t) => ({ azim: Math.sin(t * 0.05) * 0.05, pitch: 0, dist: 0, dx: 0 }),             // yard: locked off (trucks move)
  (t) => ({ azim: Math.sin(t * 0.06) * 0.1, pitch: -3, dist: -6 + Math.sin(t * 0.1), dx: 0 }),  // plaza: a slow push in
];
const EASE = { glide: (f) => smootherstep(0, 1, f), rush: (f) => smootherstep(0.12, 0.88, f), slow: (f) => smootherstep(0, 1, f) ** 1.25 };
const camAt = (p, time) => {
  const i0 = Math.min(N - 2, Math.floor(p)), f = p - i0, P = PASSAGE[i0], e = EASE[P.ease](f), arc = Math.sin(Math.PI * e);
  const a = IDLE[i0](time), b = IDLE[i0 + 1](time), w = 1 - arc;              // the idle camera fades out mid-passage
  const idle = { azim: a.azim * (1 - e) + b.azim * e, pitch: a.pitch * (1 - e) + b.pitch * e, dist: a.dist * (1 - e) + b.dist * e, dx: a.dx * (1 - e) + b.dx * e };
  const side = narrow() ? 6 : -1;                    // wide: the world sits right of the sheet; tall: centred on the landmarks
  const tgt = [i0 * SPACING + e * SPACING + side + idle.dx * w, 1.5 + (P.lift < 0 ? -0.6 * arc : 0), -5];
  const pitch = Math.min(58, 45 + P.lift * arc + idle.pitch * w), dist = 54 + P.pull * arc + idle.dist * w, azim = P.swing * arc + idle.azim * w;
  return { tgt, pos: polarCameraPos({ target: tgt, azim, pitchDeg: Math.max(38, pitch), dist, time, drift: 0.12 }) };
};
let pT = FIXED ?? 0, pS = pT, pV = 0;
H.setCameraController((time, dt, ctx) => {
  // a fast scroller never outruns the build: the camera waits at the edge of the last world that is ready
  const ready = ZONES.findIndex((z) => !z.built), cap = ready < 0 ? N - 1 : Math.max(0, ready - 1 + 0.42);
  const goal = Math.min(pT, cap);
  document.body.classList.toggle('waiting', pT > cap + 0.05);
  const w = 4.2, x = pS - goal; pV += (-w * w * x - 2 * w * pV) * dt; pS += pV * dt;
  if (FIXED !== null) { pS = FIXED; pV = 0; }
  const c = camAt(pS, time);
  ctx.target.set(...c.tgt); ctx.camera.position.set(...c.pos); ctx.camera.lookAt(ctx.target);
  ctx.fitShadow(ctx.lights, ctx.target);
  driveWorlds(); driveLight(); driveUI();
});

// ---- each world rises in its own order, and folds away in the reverse ---------------------------------------
const C = (i) => i * SPACING;
const ORDER = [
  (h) => h.order,                                              // Origin: the pop-up book's own order, nearest first
  (h) => Math.hypot(h.x - (C(1) + 8), (h.z + 15) * 1.6) / 5,    // glacier: rings spreading out from the lake
  (h) => (h.x - C(2) + 40) / 9,                                // field: a wave from left to right
  (h) => (16 - h.z) / 6 + Math.abs(h.x - C(3) - 10) / 30,       // site: back to front, like a building going up
  (h) => (C(4) + 40 - h.x) / 9,                                // yard: right to left, against the trucks
  (h) => { const s = Math.sin(h.x * 12.9898 + h.z * 78.233) * 43758.5453; return (s - Math.floor(s)) * 5; },  // plaza: lamps lighting at random
];
function raise(i, open) {
  const z = ZONES[i], key = ORDER[i], hs = z.hinges.map((h) => [h, key(h)]).sort((a, b) => a[1] - b[1]);
  if (!hs.length) { z.open = open; return; }
  const k0 = hs[0][1], k1 = hs[hs.length - 1][1], lm = new Set(z.landmarks);
  for (const [h, k] of hs) {
    const delay = 0.05 + (open ? (k - k0) * 0.07 : (k1 - k) * 0.03) + h.jit;
    if (lm.has(h)) H.fold(h, open, delay); else { h.onStart = null; h.set(open ? 1 : 0, delay); }   // sound on landmarks only
  }
  z.open = open;
}
function driveWorlds() {
  ZONES.forEach((z, i) => {   // worlds out of frame are not drawn at all (draw calls and shadow passes stay small)
    const show = Math.abs(pS - i) < 1.55; if (z.shown !== show) { z.shown = show; for (const h of z.hinges) h.group.visible = show; } });
  if (!document.body.classList.contains('ready') && FIXED === null) return;   // nothing rises behind the loader
  ZONES.forEach((z, i) => { if (!z.built) return; const d = Math.abs(pS - i); if (!z.open && d < 0.7) raise(i, true); else if (z.open && d > 1.3) raise(i, false); });
  for (const L of lives) L.life.group.visible = L.zone < 0 || Math.abs(pS - L.zone) < 0.85;
}
H.onStep((t, dt) => { for (const L of lives) if (L.life.group.visible) L.life.update(dt, H.target); });
H.onRestart(() => { ZONES.forEach((z) => { z.open = false; }); for (const L of lives) L.life.reset(H.target); lastMood = -1; });

// ---- light: cold and clear at the glacier, dusk at the plaza --------------------------------------------------
let lastMood = -1;
function driveLight() {
  const snow = Math.max(0, 1 - Math.abs(pS - 1) * 1.1), dusk = smootherstep(3.6, 4.9, pS), key = Math.round((snow * 7 + dusk * 13) * 200);
  if (key === lastMood) return; lastMood = key;
  if (dusk > 0.001) H.mixMood('day', 'dusk', dusk); else H.mixMood('day', 'snow', snow);
  lives[lives.length - 1].life.setNight(dusk);
}

// ---- the sheets: each world's arrives its own way (CSS: .fx-fold, .fx-slide, .fx-flip, .fx-unroll, .fx-stamp, .fx-letter)
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
mountNav({ page: 'journey', onJourney: true });
const ui = document.getElementById('ui');
const sheets = WORLDS.map((w, i) => {
  const el = document.createElement('article'); el.className = `sheet fx-${w.fx}`; el.id = w.id; el.dataset.i = i;
  const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');
  el.innerHTML = `<div class="card">
    <p class="kicker">${esc(w.kicker)}</p>
    ${i === 0 ? `<figure class="polaroid" aria-hidden="false"><img src="assets/arya.webp" alt="Arya Mishra" width="520" height="520"><figcaption>hi, I’m Arya</figcaption></figure><h1 class="name">Arya Mishra</h1>` : `<h2>${esc(w.tab)}</h2>`}
    <p class="lead">${esc(w.title)}</p>
    ${w.stats.length ? `<dl class="stats">${w.stats.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : ''}
    <div class="links">${w.links.map(([t, h], k) => `<a class="btn${k === 0 ? ' primary' : ''}" href="${esc(h)}"${ext(h)}>${esc(t)}</a>`).join('')}</div>
  </div><span class="num">${String(i + 1).padStart(2, '0')}</span>`;
  ui.appendChild(el); return el;
});
const rail = document.createElement('nav'); rail.id = 'rail'; rail.setAttribute('aria-label', 'Worlds');
rail.innerHTML = WORLDS.map((w, i) => `<a href="#${w.id}"><span>${String(i + 1).padStart(2, '0')}</span><em>${w.tab}</em></a>`).join('');
document.body.appendChild(rail);
const tabs = [...rail.querySelectorAll('a')];
let active = -1;
function driveUI() {
  const i = Math.round(pS);
  if (i === active) return; active = i;
  sheets.forEach((s, k) => s.classList.toggle('on', k === i));
  tabs.forEach((t, k) => t.classList.toggle('on', k === i));
  document.body.dataset.world = WORLDS[i].id;
}
// scroll: one screen of scroll per world; hash links jump there
// the page scrolls inside its own full-window scroller (the document itself never grows, so the world stays put in
// any host: a browser tab, an embed, a preview frame)
const scroller = document.getElementById('scroller'), spacer = document.getElementById('scroll');
const vh = () => scroller.clientHeight || innerHeight;
const layout = () => { spacer.style.height = `${N * vh()}px`; };
layout(); addEventListener('resize', layout);
const fromScroll = () => { const y = scroller.scrollTop; if (y > 40) document.body.classList.add('scrolled'); if (FIXED === null) pT = Math.max(0, Math.min(N - 1, y / vh())); };
scroller.addEventListener('scroll', fromScroll, { passive: true });
const goTo = (i) => scroller.scrollTo({ top: i * vh(), behavior: 'smooth' });
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const i = WORLDS.findIndex((w) => `#${w.id}` === a.getAttribute('href')); if (i < 0) return; e.preventDefault(); goTo(i); history.replaceState(null, '', a.getAttribute('href')); });
addEventListener('keydown', (e) => { if (e.target.closest('input,textarea')) return; if (['ArrowDown', 'PageDown'].includes(e.code)) { e.preventDefault(); goTo(Math.min(N - 1, Math.round(pT) + 1)); } if (['ArrowUp', 'PageUp'].includes(e.code)) { e.preventDefault(); goTo(Math.max(0, Math.round(pT) - 1)); } });
{ const i = WORLDS.findIndex((w) => `#${w.id}` === location.hash); if (i > 0 && FIXED === null) { scroller.scrollTop = i * vh(); pT = pS = i; } }
scroller.focus({ preventScroll: true });
fromScroll();
if (CAPTURE) document.body.classList.add('capture');
// ---- the other pages open over the journey (a sheet that slides up), so the worlds stay built: no second preload --
const PAGE_RE = /(^|\/)(experience|projects|resume|contact)\.html$/;
const view = document.createElement('div'); view.id = 'sheetview'; view.setAttribute('aria-hidden', 'true');
view.innerHTML = '<iframe title="Page" loading="eager"></iframe>'; document.body.appendChild(view);
const frame = view.querySelector('iframe');
const pageURL = (href) => { const u = new URL(href, location.href); u.searchParams.set('embed', '1'); return u; };
function openPage(href, push = true) {
  const u = pageURL(href);
  if (frame.dataset.src !== u.pathname + u.search) { frame.src = u.pathname + u.search + u.hash; frame.dataset.src = u.pathname + u.search; }
  else if (u.hash) frame.contentWindow?.postMessage({ type: 'hash', hash: u.hash }, location.origin);
  view.classList.add('open'); view.setAttribute('aria-hidden', 'false'); document.body.classList.add('paged');
  if (push) { const clean = new URL(href, location.href); history.pushState({ page: clean.pathname.split('/').pop() + clean.hash }, '', clean.pathname.split('/').pop() + clean.hash); }
}
function closePage(push = true, hash = '') {
  if (!view.classList.contains('open')) { if (hash) jump(hash); return; }
  view.classList.remove('open'); view.setAttribute('aria-hidden', 'true'); document.body.classList.remove('paged');
  if (push) history.pushState({ page: null }, '', 'index.html' + hash);
  if (hash) jump(hash);
  scroller.focus({ preventScroll: true });
}
const jump = (hash) => { const i = WORLDS.findIndex((w) => `#${w.id}` === hash); if (i >= 0) goTo(i); };
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]'); if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const raw = a.getAttribute('href');
  if (raw.startsWith('#')) { if (view.classList.contains('open')) { e.preventDefault(); e.stopPropagation(); closePage(true, raw); } return; }
  const u = new URL(raw, location.href);
  if (u.origin !== location.origin) return;
  if (PAGE_RE.test(u.pathname)) { e.preventDefault(); openPage(u.pathname.split('/').pop() + u.hash); return; }
  // a world link (Journey, VajraWatch…) while a sheet is open: put the sheet away and travel there
  if (view.classList.contains('open') && /(^|\/)(index\.html)?$/.test(u.pathname)) { e.preventDefault(); e.stopPropagation(); closePage(true, u.hash); }
}, true);
addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.type === 'journey') closePage(true, e.data.hash || '');
  if (e.data.type === 'open') openPage(e.data.href);
});
addEventListener('popstate', (e) => { const pg = e.state?.page; if (pg) openPage(pg, false); else closePage(false); });
history.replaceState({ page: null }, '', location.pathname.split('/').pop() + location.search + location.hash);
window.__site = { setP: (v) => { FIXED = v; pT = pS = v; } };   // review captures: hold the camera on a world

H.start();
// the preloader: every world is cut and printed before the page opens, so scrolling never waits
const loader = document.getElementById('loading'), bar = loader?.querySelector('.bar i'), what = loader?.querySelector('.what'), strips = loader ? [...loader.querySelectorAll('.strips span')] : [];
let opened = false;
const open = () => { if (opened) return; opened = true; document.body.classList.add('ready'); };
const progress = (i, phase) => {
  const done = ZONES.filter((z) => z.built).length;
  if (bar) bar.style.transform = `scaleX(${(done + (phase === 'start' ? 0.35 : 0)) / (N + 1)})`;
  if (what) what.textContent = phase === 'start' ? `Cutting ${WORLDS[i].tab === 'Hello' ? 'the last world' : WORLDS[i].tab}…` : `${done} of ${N} worlds ready`;
  if (phase === 'done' && strips[i]) strips[i].classList.add('up');
};
const finish = () => { if (what) what.textContent = 'Inking the last details…'; if (bar) bar.style.transform = `scaleX(${N / (N + 1)})`;
  setTimeout(() => { prewarm(); if (bar) bar.style.transform = 'scaleX(1)'; setTimeout(open, 350); }, 30); };
// a slow device can step in early: the camera waits at any world still being cut
setTimeout(() => loader?.querySelector('.enter')?.removeAttribute('hidden'), 9000);
loader?.querySelector('.enter')?.addEventListener('click', open);
const wait = () => (window.__papercraft?.ready ? (FIXED !== null ? open() : buildRest(finish, progress)) : requestAnimationFrame(wait)); wait();
