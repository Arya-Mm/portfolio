// The three paper pages share this script: each mounts the header, then runs its own motion.
import { mountNav } from './nav.js';
import { PROFILE, PROJECTS, RESUME } from './content.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const page = document.body.dataset.page;
mountNav({ page });
// the title's letters fold up one by one
for (const h of document.querySelectorAll('.page-head h1')) h.innerHTML = [...h.textContent].map((ch, i) => (ch === ' ' ? ' ' : `<span style="--i:${i}">${esc(ch)}</span>`)).join('');
const toast = (msg) => { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); };
const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast('Copied: ' + text); } catch { toast(text); } };

if (page === 'projects') {
  // cards dealt onto the board; the chips re-deal by kind; each card tilts toward the cursor
  const board = document.getElementById('board'), tags = ['All', ...new Set(PROJECTS.map((p) => p.tag))];
  board.innerHTML = PROJECTS.map((p, i) => `<article class="proj" data-tag="${esc(p.tag)}" style="--i:${i};--rot:${((i * 37) % 7 - 3) * 0.45}deg;--tape:${((i * 53) % 9 - 4)}deg;--fx:${((i * 71) % 5 - 2) * 30}px">
      <span class="tag">${esc(p.tag)}</span><h3>${esc(p.name)}</h3>${p.badge ? `<p class="badge">${esc(p.badge)}</p>` : ''}
      <p>${esc(p.line)}</p><ul>${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="go">${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ''}${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>` : '<span class="note">Code on request</span>'}</div></article>`).join('');
  const chips = document.getElementById('chips');
  chips.innerHTML = tags.map((t, i) => `<button class="chip" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');
  chips.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    let k = 0; board.querySelectorAll('.proj').forEach((c) => { const on = b.textContent === 'All' || c.dataset.tag === b.textContent; c.classList.toggle('hide', !on);
      if (on) { c.style.setProperty('--i', k++); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; } }); });
  if (matchMedia('(hover: hover)').matches) board.addEventListener('pointermove', (e) => { const c = e.target.closest('.proj'); board.querySelectorAll('.proj').forEach((o) => { if (o !== c) { o.style.removeProperty('--tx'); o.style.removeProperty('--ty'); } });
    if (!c) return; const r = c.getBoundingClientRect(), u = (e.clientX - r.left) / r.width - 0.5, v = (e.clientY - r.top) / r.height - 0.5; c.style.setProperty('--ty', `${u * 10}deg`); c.style.setProperty('--tx', `${-v * 10}deg`); });
  board.addEventListener('pointerleave', () => board.querySelectorAll('.proj').forEach((o) => { o.style.removeProperty('--tx'); o.style.removeProperty('--ty'); }));
}

if (page === 'resume') {
  // the sheet prints itself, section by section, as it scrolls into view
  const R = RESUME, doc = document.getElementById('doc');
  const sec = (title, body) => `<section class="doc-sec print-in"><h2>${title}</h2><div>${body}</div></section>`;
  doc.innerHTML = `<header class="doc-top print-in"><div><h1>${esc(PROFILE.name)}</h1><p class="role">${esc(PROFILE.role)}</p></div>
      <div class="contact">${esc(PROFILE.city)}<br><a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a><br><a href="${esc(PROFILE.github)}" target="_blank" rel="noopener">github.com/Arya-Mm</a> · <a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">linkedin.com/in/aryamm</a></div></header>
    ${sec('Summary', `<p style="margin:0">${esc(R.summary)}</p>`)}
    ${sec('Experience', R.experience.map(([role, org, when, where]) => `<div class="row"><div><b>${esc(role)}</b><br><span>${esc(org)} · ${esc(where)}</span></div><time>${esc(when)}</time></div>`).join(''))}
    ${sec('Projects', PROJECTS.slice(0, 6).map((p) => `<div class="row"><div><b>${esc(p.name)}</b>${p.badge ? ` <span>· ${esc(p.badge)}</span>` : ''}<br><span>${esc(p.line)}</span></div><time>${esc(p.stack.slice(0, 2).join(' · '))}</time></div>`).join(''))}
    ${sec('Education', R.education.map(([deg, school, when, note]) => `<div class="row"><div><b>${esc(deg)}</b><br><span>${esc(school)} · ${esc(note)}</span></div><time>${esc(when)}</time></div>`).join(''))}
    ${sec('Recognition', `<ul>${R.wins.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>`)}
    ${sec('Skills', `<dl>${R.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`)}
    ${sec('Certificates', `<ul>${R.certs.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`)}`;
  // (a fully clipped element never counts as intersecting, so the check reads positions instead)
  const parts = [...doc.querySelectorAll('.print-in')];
  parts.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 3) * 0.12}s`; });
  const reveal = () => { for (const el of parts) if (!el.classList.contains('seen') && el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('seen'); };
  addEventListener('scroll', reveal, { passive: true }); addEventListener('resize', reveal); requestAnimationFrame(() => setTimeout(reveal, 150));
  const pdf = document.getElementById('pdf');
  if (PROFILE.resumePdf) { pdf.href = PROFILE.resumePdf; pdf.setAttribute('download', ''); pdf.textContent = 'Download PDF'; }
  else pdf.addEventListener('click', (e) => { e.preventDefault(); doc.querySelectorAll('.print-in').forEach((el) => el.classList.add('seen')); setTimeout(() => window.print(), 50); });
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
