# Arya Mishra: portfolio

A portfolio told as a pop-up paper journey. Scroll through six papercraft worlds, one for each chapter: Origin (Pune), VajraWatch, Robotics, StructuraAI, DockClock and Contact. Each world folds up on its hinges as you arrive and lies flat again behind you.

It's a static site with no build step: plain ES modules and three.js r187, self-hosted in `vendor/`.

| File | What it is |
|---|---|
| `content.js` | **Every word on the site.** Edit this to update projects, links and stats. |
| `scene.js` | The six 3D paper worlds (pieces, ground, light, life) |
| `site.js` | Scroll-driven camera, rise/fold choreography, the paper UI |
| `styles.css` | The paper UI: sheets, tabs, buttons |
| `harness.js`, `lib/` | The papercraft kit (renderer, paper material, hinges, lens). Leave these as they are. |

## Run locally
```bash
npx serve .        # or: python3 -m http.server
```
Open the printed URL. A file:// URL won't work, because ES modules need http.

URL switches for checking frames: `?p=2` holds the camera on world 2, `?only=2` builds just that world, `?capture` hides the UI.

## Deploy
Import the repo on Vercel with framework preset **Other**, no build command, output directory `.`. Every push to `main` redeploys.
