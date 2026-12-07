// The three paper pages share this script: each mounts the header, then runs its own motion.
import { mountNav } from './nav.js';
import { PROFILE, PROJECTS, RESUME, EXPERIENCE, MENTORING } from './content.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const page = document.body.dataset.page;
// opened over the journey (index.html keeps its worlds built underneath): links to the journey close this sheet, and links
// to the other pages swap it, without ever reloading the 3D world
const EMBED = new URLSearchParams(location.search).has('embed') && window.parent !== window;
if (EMBED) {
  document.documentElement.classList.add('embedded');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]'); if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
    const u = new URL(a.getAttribute('href'), location.href); if (u.origin !== location.origin) return;
    const file = u.pathname.split('/').pop();
    if (file === '' || file === 'index.html') { e.preventDefault(); parent.postMessage({ type: 'journey', hash: u.hash }, location.origin); }
    else if (/^(experience|projects|resume|contact)\.html$/.test(file) && file !== location.pathname.split('/').pop()) { e.preventDefault(); parent.postMessage({ type: 'open', href: file + u.hash }, location.origin); }
  }, true);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) parent.postMessage({ type: 'journey', hash: '' }, location.origin); });
}
mountNav({ page });
// the title's letters fold up one by one
for (const h of document.querySelectorAll('.page-head h1')) h.innerHTML = [...h.textContent].map((ch, i) => (ch === ' ' ? ' ' : `<span style="--i:${i}">${esc(ch)}</span>`)).join('');
const toast = (msg) => { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); };
const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast('Copied: ' + text); } catch { toast(text); } };

if (page === 'projects') {
  // cards dealt onto the board; the chips re-deal by kind; each card tilts toward the cursor; a click unfolds its dossier
  const board = document.getElementById('board'), tags = ['All', ...new Set(PROJECTS.map((p) => p.tag))];
  board.innerHTML = PROJECTS.map((p, i) => `<article class="proj" id="card-${p.id}" data-id="${p.id}" data-tag="${esc(p.tag)}" tabindex="0" role="button" aria-label="${esc(p.name)}: open details" style="--i:${i};--rot:${((i * 37) % 7 - 3) * 0.45}deg;--tape:${((i * 53) % 9 - 4)}deg;--fx:${((i * 71) % 5 - 2) * 30}px">
      <span class="tag">${esc(p.tag)}</span><h3>${esc(p.name)}</h3>${p.badge ? `<p class="badge">${esc(p.badge)}</p>` : ''}
      <p>${esc(p.line)}</p><ul>${p.stack.slice(0, 3).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <span class="open">Open the file →</span></article>`).join('');
  const chips = document.getElementById('chips');
  chips.innerHTML = tags.map((t, i) => `<button class="chip" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');
  chips.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    let k = 0; board.querySelectorAll('.proj').forEach((c) => { const on = b.textContent === 'All' || c.dataset.tag === b.textContent; c.classList.toggle('hide', !on);
      if (on) { c.style.setProperty('--i', k++); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; } }); });
  if (matchMedia('(hover: hover)').matches) board.addEventListener('pointermove', (e) => { const c = e.target.closest('.proj'); board.querySelectorAll('.proj').forEach((o) => { if (o !== c) { o.style.removeProperty('--tx'); o.style.removeProperty('--ty'); } });
    if (!c) return; const r = c.getBoundingClientRect(), u = (e.clientX - r.left) / r.width - 0.5, v = (e.clientY - r.top) / r.height - 0.5; c.style.setProperty('--ty', `${u * 10}deg`); c.style.setProperty('--tx', `${-v * 10}deg`); });
  board.addEventListener('pointerleave', () => board.querySelectorAll('.proj').forEach((o) => { o.style.removeProperty('--tx'); o.style.removeProperty('--ty'); }));

  // the dossier: a folded paper file that opens over the board
  const dlg = document.getElementById('dossier'), body = dlg.querySelector('.dossier-body');
  let opener = null;
  const open = (id, from = null) => {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return;
    opener = from;
    body.innerHTML = `${p.world ? `<figure class="d-world" style="background-image:url('${esc(p.world)}')"><figcaption>${esc(p.name)} · its paper world on the journey</figcaption></figure>` : ''}
      <div class="d-text"><p class="kicker">${esc(p.tag)}${p.badge ? ' · ' + esc(p.badge) : ''}</p><h2 id="d-title">${esc(p.name)}</h2><p class="d-line">${esc(p.line)}</p>
      ${p.problem ? `<p class="d-problem"><b>The problem.</b> ${esc(p.problem)}</p>` : ''}
      ${p.how ? `<h3>How it works</h3><ol class="d-how">${p.how.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>` : ''}
      ${p.stats ? `<dl class="stats">${p.stats.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : ''}
      <ul class="d-stack">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="links">${p.live ? `<a class="btn primary" href="${esc(p.live)}" target="_blank" rel="noopener">Live demo ↗</a>` : ''}${p.code ? `<a class="btn${p.live ? '' : ' primary'}" href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>` : '<span class="note">Code on request</span>'}${p.world ? `<a class="btn" href="index.html#${esc(p.id === 'samvad' || p.id === 'drone' ? 'robotics' : p.id)}">See its world</a>` : ''}</div></div>`;
    if (!dlg.open) dlg.showModal();
    dlg.classList.remove('shut'); void dlg.offsetWidth; dlg.classList.add('opening');
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  };
  const shut = () => { dlg.classList.remove('opening'); dlg.classList.add('shut'); setTimeout(() => { dlg.close(); dlg.classList.remove('shut'); opener?.focus?.(); }, 320); history.replaceState(null, '', location.pathname); };
  board.addEventListener('click', (e) => { const c = e.target.closest('.proj'); if (c) open(c.dataset.id, c); });
  board.addEventListener('keydown', (e) => { const c = e.target.closest('.proj'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(c.dataset.id, c); } });
  dlg.querySelector('.d-close').addEventListener('click', shut);
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) shut(); });
  const fromHash = () => { const id = location.hash.slice(1); if (id && PROJECTS.some((p) => p.id === id)) setTimeout(() => open(id, document.getElementById('card-' + id)), 500); };
  fromHash(); addEventListener('hashchange', fromHash);
  addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'hash') { location.hash = e.data.hash; } });
}

if (page === 'experience') {
  // roles hang on one thread, newest at the top: the thread draws itself as you scroll and each card swings down off its pin
  const list = document.getElementById('timeline');
  list.innerHTML = EXPERIENCE.map((x, i) => `<li class="job" style="--i:${i};--sw:${i % 2 ? -1 : 1}">
      <span class="pin" aria-hidden="true"></span>
      <article class="job-card"><header><span class="jb b-${x.type.toLowerCase().replace(/[^a-z]/g, '')}">${esc(x.type)}</span><time>${esc(x.when)}</time></header>
        <h3>${esc(x.role)}</h3><p class="org">${esc(x.org)} · ${esc(x.where)}</p>
        ${x.points.length ? `<ul class="pts">${x.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
        ${x.stack.length ? `<ul class="stk">${x.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</article></li>`).join('');
  document.getElementById('mentoring').innerHTML = MENTORING.map((m) => `<li>${esc(m)}</li>`).join('');
  const jobs = [...list.querySelectorAll('.job')], thread = document.querySelector('.thread i');
  const tick = () => { const r = list.getBoundingClientRect(), seen = Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / r.height));
    thread.style.transform = `scaleY(${seen})`;
    for (const j of jobs) if (!j.classList.contains('in') && j.getBoundingClientRect().top < innerHeight * 0.88) j.classList.add('in'); };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); requestAnimationFrame(() => setTimeout(tick, 120));
}

if (page === 'resume') {
  // the résumé as the PDF says it, printed onto the sheet section by section as it scrolls into view
  const R = RESUME, doc = document.getElementById('doc');
  const sec = (title, body) => `<section class="doc-sec print-in"><h2>${title}</h2><div>${body}</div></section>`;
  const job = (x) => `<div class="row"><div><b>${esc(x.role)}</b> <span class="t">${esc(x.type)}</span><br><span>${esc(x.org)} · ${esc(x.where)}</span>${x.points.length ? `<ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</div><time>${esc(x.when)}</time></div>`;
  const onResume = EXPERIENCE.filter((x) => R.experience.includes(x.org)), linkedInOnly = EXPERIENCE.filter((x) => !R.experience.includes(x.org));
  doc.innerHTML = `<header class="doc-top print-in"><div><h1>${esc(PROFILE.name)}</h1><p class="role">${esc(R.title)}</p></div>
      <div class="contact">${esc(R.where)}<br><a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a><br><a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">linkedin.com/in/aryamm</a> · <a href="${esc(PROFILE.github)}" target="_blank" rel="noopener">github.com/Arya-Mm</a></div></header>
    ${sec('Summary', `<p style="margin:0">${esc(R.summary)}</p>`)}
    ${sec('Skills', `<dl>${R.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`)}
    ${sec('Experience', onResume.map(job).join(''))}
    ${sec('Projects', R.projects.map((p) => `<div class="row"><div><b>${esc(p.name)}</b> ${p.links.map(([t, h]) => `<a class="plink" href="${esc(h)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' ')}<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><time>${esc(p.badge)}</time></div>`).join(''))}
    ${sec('Education & awards', `<div class="row"><div><b>${esc(R.education[0])}</b><ul><li>${esc(R.awards)}</li></ul></div><time>${esc(R.education[1])}</time></div>`)}
    ${sec('Also on LinkedIn', linkedInOnly.map(job).join(''))}
    ${sec('Certificates', `<ul>${R.certs.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`)}`;
  // (a fully clipped element never counts as intersecting, so the check reads positions instead)
  const parts = [...doc.querySelectorAll('.print-in')];
  parts.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 3) * 0.12}s`; });
  const reveal = () => { for (const el of parts) if (!el.classList.contains('seen') && el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('seen'); };
  addEventListener('scroll', reveal, { passive: true }); addEventListener('resize', reveal); requestAnimationFrame(() => setTimeout(reveal, 150));
  for (const a of document.querySelectorAll('[data-pdf]')) { a.href = PROFILE.resumePdf; if (a.dataset.pdf === 'download') a.setAttribute('download', 'Arya_Mishra_Resume.pdf'); }
}

if (page === 'contact') {
  // the envelope opens and the letter rises out of it; sending folds a paper plane across the page
  document.getElementById('email').textContent = PROFILE.email; document.getElementById('email').href = `mailto:${PROFILE.email}`;
  document.getElementById('copy').addEventListener('click', () => copy(PROFILE.email));
  for (const [id, href] of [['gh', PROFILE.github], ['li', PROFILE.linkedin]]) document.getElementById(id).href = href;
  requestAnimationFrame(() => setTimeout(() => document.querySelector('.envelope').classList.add('open'), 250));
  document.getElementById('compose').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target), name = String(f.get('name') || '').trim(), msg = String(f.get('msg') || '').trim();
    const subject = name ? `Hello from ${name}` : 'Hello from your portfolio';
    const plane = document.createElement('img'); plane.className = 'plane'; plane.alt = ''; plane.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><path d="M2 22 58 4 26 36 22 26Z" fill="#f4ead6" stroke="#5a3a28" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 26 58 4 30 24Z" fill="#e3d2ad" stroke="#5a3a28" stroke-width="1.2" stroke-linejoin="round"/></svg>');
    document.body.appendChild(plane); setTimeout(() => plane.remove(), 2600);
    setTimeout(() => { location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`; }, 700);
    toast('Opening your mail app…');
  });
}
