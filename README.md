# Arya Mishra: portfolio

A portfolio told as a pop-up paper journey. Scroll through six papercraft worlds, one for each chapter: Origin (Pune), VajraWatch, Robotics, StructuraAI, DockClock and Contact. Each world folds up on its hinges as you arrive and lies flat again behind you.

It's a static site with no build step: plain ES modules and three.js r187, self-hosted in `vendor/`.

| File | What it is |
|---|---|
| `content.js` | **Every word on the site:** worlds, projects (with their dossiers), résumé, links. Edit this to update. |
| `scene.js` | The six 3D paper worlds: pieces, ground, light, life, and each world's signature piece |
| `site.js` | The journey: per-world camera moves, reveal orders, sheet entrances, lazy building |
| `projects.html`, `resume.html`, `contact.html`, `pages.js`, `pages.css` | The three paper pages (no 3D, instant) |
| `nav.js` | The shared header |
| `styles.css` | The paper UI: sheets, tabs, buttons |
| `assets/` | Renders of the worlds used behind the pages and in the dossiers |
| `harness.js`, `lib/` | The papercraft kit (renderer, paper material, hinges, lens). Leave these as they are. |

## Run locally
```bash
npx serve .        # or: python3 -m http.server
```
Open the printed URL. A file:// URL won't work, because ES modules need http.

Deep links: `index.html#dockclock` opens on a world; `projects.html#vajrawatch` opens a project's dossier.

URL switches for checking frames: `?p=2` holds the camera on world 2, `?only=2` builds just that world, `?capture` hides the UI.

## Deploy
Import the repo on Vercel with framework preset **Other**, no build command, output directory `.`. Every push to `main` redeploys.
