import { paperSheet } from './lib/paperkit-2d.js';
// the paper fibre every sheet, button and tab is printed on (multiplied over its colour)
try { document.documentElement.style.setProperty('--paper', `url(${paperSheet({ size: 384, color: '#ffffff', mottle: 0.035, fibres: 0.7 }).toDataURL()})`); } catch (e) { /* plain colour */ }

// The header every page shares: one row of pages, with the projects gathered in a single fold-out group.
const WORLD_PROJECTS = [['vajrawatch', 'VajraWatch', 'Flood early warning'], ['robotics', 'Robotics', 'Drone + signing hand'], ['structura', 'StructuraAI', 'Blueprints to plans'], ['dockclock', 'DockClock', 'Agentic payments']];
export function mountNav({ page = 'journey', onJourney = false } = {}) {
  const top = document.getElementById('top');
  const w = (id) => (onJourney ? `#${id}` : `index.html#${id}`);
  const on = (k) => (k === page ? ' class="on" aria-current="page"' : '');
  top.innerHTML = `<a class="mark" href="${onJourney ? '#origin' : 'index.html'}" aria-label="Arya Mishra, home">A</a>
    <nav id="pages" aria-label="Site">
      <a href="${onJourney ? '#origin' : 'index.html'}"${on('journey')}>Journey</a>
      <a href="experience.html"${on('experience')}>Experience</a>
      <div class="group${page === 'projects' ? ' on' : ''}">
        <button type="button" aria-expanded="false" aria-controls="proj-menu">Projects <span aria-hidden="true">▾</span></button>
        <div class="menu" id="proj-menu" role="menu">
          <p class="menu-label">In the journey</p>
          ${WORLD_PROJECTS.map(([id, name, line]) => `<a role="menuitem" href="${w(id)}"><b>${name}</b><span>${line}</span></a>`).join('')}
          <a role="menuitem" class="all" href="projects.html"><b>All 14 projects →</b><span>with the full write-ups</span></a>
        </div>
      </div>
      <a href="resume.html"${on('resume')}>Résumé</a>
      <a href="contact.html"${on('contact')}>Contact</a>
    </nav>`;
  const g = top.querySelector('.group'), b = g.querySelector('button');
  let openedAt = 0;
  const set = (open) => { if (open && !g.classList.contains('open')) openedAt = performance.now(); g.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open)); };
  // a click right after the hover opened it keeps it open (the hover already did the work)
  b.addEventListener('click', (e) => { e.stopPropagation(); const open = g.classList.contains('open'); set(open && performance.now() - openedAt < 450 ? true : !open); });
  g.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && set(true));
  g.addEventListener('mouseleave', () => matchMedia('(hover: hover)').matches && set(false));
  document.addEventListener('click', (e) => { if (!g.contains(e.target)) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  g.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => set(false)));
}
