import { paperSheet } from './lib/paperkit-2d.js';
// the paper fibre every sheet, button and tab is printed on (multiplied over its colour)
try { document.documentElement.style.setProperty('--paper', `url(${paperSheet({ size: 384, color: '#ffffff', mottle: 0.035, fibres: 0.7 }).toDataURL()})`); } catch (e) { /* plain colour */ }
// The header every page shares: the mark, the world tabs (on the journey), and the three pages.
export function mountNav({ worlds = null, page = 'journey' } = {}) {
  const top = document.getElementById('top');
  const pages = [['journey', 'index.html', 'Journey'], ['projects', 'projects.html', 'Projects'], ['resume', 'resume.html', 'Résumé'], ['contact', 'contact.html', 'Contact']];
  top.innerHTML = `<a class="mark" href="index.html" aria-label="Arya Mishra, home">A</a>
    ${worlds ? `<nav id="tabs" aria-label="Worlds">${worlds.map((w) => `<a href="#${w.id}">${w.tab}</a>`).join('')}</nav>` : ''}
    <nav id="pages" aria-label="Pages">${pages.filter(([k]) => !(worlds && k === 'journey')).map(([k, href, label]) => `<a href="${href}"${k === page ? ' class="on" aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
}
