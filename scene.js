// Arya's portfolio: six pop-up paper worlds along one journey, travelled by scrolling.
// Built on the papercraft kit (lib/ + harness.js, kept as they are). This file is the world; site.js is the page.
//
// PAPER SPEC
// BRIEF    a personal portfolio for an AI engineer from Pune; one world per chapter: Origin (Pune street, morning),
//          VajraWatch (Himalayan glacial lake + early-warning masts + village downstream), Drone (flight test field),
//          StructuraAI (construction site on a blueprint), Agritech (sensor farm), Contact (post office at dusk)
// SUBJECT  a paper journey: one torn-paper trail runs through all six worlds; each world rises on its hinges as the
//          camera arrives and folds flat behind it. The reader looks first at each world's landmark (right of centre:
//          the text sheet sits on the left)
// STOCK    warm cream cardstock, quiet fibre; snow world on a cooler stock tone through its own light
// PALETTE  ground #d4c9ad (muted warm stone), trail #efe3c6; per world lead families (below, W0..W5), all muted paper
//          tones; ink #3b2618; accents marigold #e3a53a, terracotta #b9563a, glacier teal #4f8e98, hi-vis #e8743a
// LIGHT    warm key from the left (az ~-60, el ~50), fill 1/3; snow world cools to a lilac-blue shadow, contact to dusk
// LENS     fov 26, pitch 45, dist 54, sharp band ~40 %, blur 12-16 px @1080; big trees/bushes cut the bottom edge
// FORMAT   responsive web page (16:9 authored; phones get the panel at the bottom, the same world)
// GROUND   stone-cream page with each world's torn region: laterite lane, moraine + snow + lake, meadow + pads,
//          blueprint sheet, furrowed fields, cobbled plaza; one trail through all of them
// MOTION   rise on arrival (nearest first, 0.05 s stagger, overshoot by the kit's springs), fold on leaving, idle sway
// LIFE     birds crossing, cloud shadows (day), snow (W1), drones hovering (W2), dust (W3), butterflies (W4), lamps (W5)
// TYPES    crosses (trees, masts, cranes, tents), prism folds (flat-roof houses, tanks, office), box folds (gabled
//          houses, post office), layered sails (mountains, moraine, crop rows), facing cards (props, vehicles, animals)
// SOUND    paper flaps on landmarks only (sparse), unlocked by the first click
// BANNED   look.md 12 tells; no sky / horizon; no saturated greens; no white, no black
// QA       one still per world (?p=0..5), a mid-glide frame, a phone-sized frame
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { layeredCard, boxFold, prismFold, makeCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';

const D = P2.draw2, sh = P2.shade, mix = P2.mix, rgba = P2.rgba;
export const SPACING = 80;                         // world centres along x
export const N = 6;
const CX = (i) => i * SPACING;
const INK = '#3b2618';

// ---- moods: day (built), a cold clear light for the glacier, dusk for the contact plaza --------------------------
const moods = {
  ...MOODS,
  snow: { key: '#fff0dc', ki: 3.0, dir: [-0.8, 0.62, 0.5], fill: '#c4d0ea', fi: 1.05, sky: '#e6edf6', skyG: '#93a0b0', si: 0.6, leak: '#55679a',
    post: { exposure: 0.97, tint: [0.99, 1.0, 1.02], saturation: 0.92, haze: '#dde5ee' } },
  dusk: { ...MOODS.dusk, post: { ...MOODS.dusk.post, haze: '#b88f86', hazeAmount: 0.3 } },
};

export const H = createHarness({
  bounds: { x0: -52, x1: CX(N - 1) + 52, z0: -48, z1: 30 }, ground: '#d4c9ad', autoOpen: false, roam: true, moods,
  view: { pitch: 45, dist: 54, target: [CX(0) - 4, 1.5, -4], fov: 26 }, light: { leak: '#8a5a3a' },
});

// the journey: one trail through every world, bending twice per world
export const trailZ = (x) => 3 + 3.4 * Math.sin(x * 0.052 + 0.4) + 2.4 * Math.sin(x * 0.121 + 1.3);
const trailDist = (x, z) => { let d = 1e9; for (let s = -6; s <= 6; s += 0.3) d = Math.min(d, Math.hypot(s, z - trailZ(x + s))); return d; };

// ---- per-world palettes (derived from each chapter's subject) ----------------------------------------------------
const W = [
  { region: '#d2bc9c', regionB: '#c9b08e', leaf: '#6f8a4a', leafB: '#8c9a52', flower: '#e3a53a', flowerB: '#c8452d', wall: ['#e9c79a', '#d98f62', '#c9a3c4', '#8fb3a8'], roof: '#b9563a', trunk: '#6e4426', accent: '#e3a53a' },
  { region: '#dde0dc', regionB: '#c7ccc8', water: ['#5f9aa3', '#3f7a86'], rock: '#8e8f92', pine: '#3f6a58', pineB: '#56785c', flagR: '#c8452d', flagY: '#e3b23a', flagB: '#3f6fa0', flagG: '#5f9a5a', wall: '#e6dccb', roof: '#4f7290', accent: '#c8452d' },
  { region: '#b9b07a', regionB: '#a9a46c', leaf: '#5f7a44', leafB: '#7d8c4a', hivis: '#e8743a', cyan: '#4f9aa8', tent: '#e3c27a', accent: '#e8743a' },
  { region: '#cfc2a2', blue: '#3f6a9a', blueB: '#355c88', steel: '#8a8f94', yellow: '#e3b23a', concrete: '#bdb5a5', red: '#b9563a', accent: '#e3b23a' },
  { region: '#b9b3a2', asphalt: '#a29d90', wall: '#e2ddd0', blue: '#3f6a9a', amber: '#e3a53a', red: '#b9563a', cabs: ['#b9563a', '#4f8e98', '#e3b23a'], boxes: ['#b9563a', '#4f8e98', '#d9a441'], leaf: '#5f7f46' },
  { region: '#c9b9a0', regionB: '#bba98e', post: '#b9563a', wall: '#e6d2b0', roof: '#7a4a3a', lamp: '#ffc45a', leaf: '#5d7a52', accent: '#b9563a' },
];

// ---- 1. the printed ground --------------------------------------------------------------------------------------
const LAKE = { x: CX(1) + 8, z: -15, rx: 11, rz: 5.2 };
const DETECT = [[18, -2.5, 1.0, 1.6, 'person 0.97'], [-4, -6, 1.6, 1.1, 'cone 0.91']];   // robotics: what the drone sees (dx, z, half-w, half-d, label)
const lakePts = (k) => Array.from({ length: 44 }, (_, i) => { const a = i / 44 * Math.PI * 2, w = 1 + 0.08 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5 + 2); return [LAKE.x + Math.cos(a) * LAKE.rx * k * w, LAKE.z + Math.sin(a) * LAKE.rz * k * w]; });
const FLOOD = P2.pathLine([[LAKE.x - 12, -14], [CX(1) - 2, -9.5], [CX(1) - 9, -5.5], [CX(1) - 14, 0.5], [CX(1) - 15.5, 8], [CX(1) - 19, 16], [CX(1) - 22, 28]]);
const inLake = (x, z, k = 1) => ((x - LAKE.x) / (LAKE.rx * k)) ** 2 + ((z - LAKE.z) / (LAKE.rz * k)) ** 2 < 1;
const blob = (cx, cz, rx, rz, rnd, n = 36) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, w = 1 + 0.07 * Math.sin(a * 4 + cx) + (rnd() - 0.5) * 0.06; return [cx + Math.cos(a) * rx * w, cz + Math.sin(a) * rz * w]; });

H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts, water }) => {
  washes(['#cdc2a5', '#d8cdb2', '#d2c6a8', '#d9cfb6']);
  // each world's own floor: a big torn region, overlapping its neighbours with a ragged seam
  for (let i = 0; i < N; i++) {
    const c = W[i], cx = CX(i);
    torn(blob(cx, -6, 46, 30, rnd, 60), rgba(c.region, 0.85));
    torn(blob(cx + 12, -18, 16, 8, rnd), rgba(c.regionB || sh(c.region, -0.06), 0.7));
    torn(blob(cx - 20, 6, 12, 6, rnd), rgba(c.regionB || sh(c.region, 0.06), 0.6));
  }
  // W1: moraine scree, snow drifts and the glacial lake
  for (let k = 0; k < 7; k++) torn(blob(CX(1) - 20 + k * 7, -22 + (k % 2) * 4, 5, 2.2, rnd), rgba('#f1f2ee', 0.9));
  // the flood path: the meltwater stream the outburst would follow, down through the village
  water(bandOf(FLOOD.pts, 1.1), { colors: W[1].water, rim: '#eef0ea', marks: 'ripples', markColor: 'rgba(238,244,240,0.75)', flow: 1 });
  water(lakePts(1), { colors: W[1].water, rim: '#eef0ea', marks: 'ripples', markColor: 'rgba(238,244,240,0.75)' });
  // W2: landing pads, a printed "H" on each
  for (const [dx, dz] of [[6, -4], [16, -10], [-2, -14]]) {
    const x = CX(2) + dx, z = dz;
    torn(blob(x, z, 2.8, 2.8, rnd, 24), '#8f8b7c'); torn(blob(x, z, 2.2, 2.2, rnd, 24), '#e9e2cc');
    g.fillStyle = rgba(W[2].hivis, 0.85); const s = ppu;
    g.fillRect(X(x - 0.9), Z(z - 1), 0.45 * s, 2 * s); g.fillRect(X(x + 0.45), Z(z - 1), 0.45 * s, 2 * s); g.fillRect(X(x - 0.9), Z(z - 0.2), 1.8 * s, 0.4 * s);
  }
  // W2: detection boxes round what the drones see, printed like an annotated frame
  for (const [dx, dz, hw, hd, name] of DETECT) { const x = CX(2) + dx; g.strokeStyle = 'rgba(214,70,40,0.9)'; g.lineWidth = 0.13 * ppu; g.setLineDash([0.5 * ppu, 0.3 * ppu]); g.strokeRect(X(x - hw), Z(dz - hd), 2 * hw * ppu, 2 * hd * ppu); g.setLineDash([]);
    g.fillStyle = 'rgba(214,70,40,0.92)'; g.fillRect(X(x - hw), Z(dz + hd), Math.max(2.4, name.length * 0.22) * ppu, 0.55 * ppu); g.fillStyle = '#fbf4e4'; g.font = `700 ${Math.round(0.4 * ppu)}px Georgia`; g.textBaseline = 'top'; g.fillText(name, X(x - hw) + 0.12 * ppu, Z(dz + hd) + 0.08 * ppu); }
  // the printed cable from the phone to the hand
  { g.strokeStyle = 'rgba(58,62,66,0.8)'; g.lineWidth = 0.12 * ppu; g.beginPath(); const x0 = CX(2) + 7.5, x1 = CX(2) + 13; g.moveTo(X(x0), Z(trailZ(x0) - 3.4)); g.bezierCurveTo(X(x0 + 2), Z(trailZ(x0) - 1.5), X(x1 - 2), Z(trailZ(x1) - 2), X(x1), Z(trailZ(x1) - 4)); g.stroke(); }
  // W3: the blueprint sheet the site is drawn on: blue paper, pale grid, a floor plan
  { const x0 = CX(3) - 6, z0 = -24; torn([[x0, z0], [x0 + 30, z0 - 1], [x0 + 31, z0 + 16], [x0 - 1, z0 + 17]], W[3].blue, 'rgba(235,240,245,0.7)');
    g.strokeStyle = 'rgba(225,235,245,0.35)'; g.lineWidth = 0.05 * ppu;
    for (let x = x0 + 1; x < x0 + 30; x += 1.5) { g.beginPath(); g.moveTo(X(x), Z(z0 + 0.5)); g.lineTo(X(x), Z(z0 + 16)); g.stroke(); }
    for (let z = z0 + 1; z < z0 + 16; z += 1.5) { g.beginPath(); g.moveTo(X(x0 + 0.5), Z(z)); g.lineTo(X(x0 + 30), Z(z)); g.stroke(); }
    g.strokeStyle = 'rgba(240,244,248,0.8)'; g.lineWidth = 0.16 * ppu;
    // the dependency graph StructuraAI builds from the drawing: nodes and edges, critical path in red
    { const N0 = [[x0 + 3, z0 + 4], [x0 + 6.5, z0 + 2.5], [x0 + 6.5, z0 + 6.5], [x0 + 10.5, z0 + 4.5], [x0 + 10, z0 + 9.5], [x0 + 14, z0 + 7], [x0 + 5, z0 + 11], [x0 + 13.5, z0 + 12.5]];
      const E = [[0, 1, 1], [0, 2, 0], [1, 3, 1], [2, 3, 0], [3, 5, 1], [2, 4, 0], [4, 5, 0], [6, 4, 0], [4, 7, 0], [5, 7, 1]];
      for (const [a, b, crit] of E) { g.strokeStyle = crit ? 'rgba(236,120,80,0.95)' : 'rgba(235,242,248,0.75)'; g.lineWidth = (crit ? 0.2 : 0.11) * ppu; g.beginPath(); g.moveTo(X(N0[a][0]), Z(N0[a][1])); g.lineTo(X(N0[b][0]), Z(N0[b][1])); g.stroke(); }
      for (const [x, z] of N0) { g.fillStyle = '#eef3f7'; g.beginPath(); g.arc(X(x), Z(z), 0.55 * ppu, 0, 7); g.fill(); g.fillStyle = '#2f5a86'; g.beginPath(); g.arc(X(x), Z(z), 0.3 * ppu, 0, 7); g.fill(); } }
    g.strokeStyle = 'rgba(240,244,248,0.8)'; g.lineWidth = 0.16 * ppu;
    g.strokeRect(X(x0 + 18), Z(z0 + 3), 9 * ppu, 9 * ppu); g.beginPath(); g.moveTo(X(x0 + 22), Z(z0 + 3)); g.lineTo(X(x0 + 22), Z(z0 + 12)); g.moveTo(X(x0 + 18), Z(z0 + 8)); g.lineTo(X(x0 + 27), Z(z0 + 8)); g.stroke(); }
  // W4: the asphalt yard in front of the docks, painted bay lines
  { const x0 = CX(4) - 6, z0 = -24; torn([[x0, z0], [x0 + 38, z0 - 1], [x0 + 39, z0 + 18], [x0 - 2, z0 + 17]], '#a29d90', 'rgba(235,230,220,0.6)');
    for (let k = 0; k < 2500; k++) { const x = x0 + rnd() * 38, z = z0 + rnd() * 17; g.fillStyle = rgba(rnd() < 0.5 ? '#8f8a7e' : '#b5b0a4', 0.5); g.beginPath(); g.arc(X(x), Z(z), (0.04 + rnd() * 0.06) * ppu, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(240,232,200,0.8)'; g.lineWidth = 0.16 * ppu;
    for (let k = 0; k < 7; k++) { const x = x0 + 4 + k * 4.6; g.beginPath(); g.moveTo(X(x), Z(z0 + 3)); g.lineTo(X(x + 0.3), Z(z0 + 11)); g.stroke(); }
    g.strokeStyle = 'rgba(227,165,58,0.8)'; g.setLineDash([0.8 * ppu, 0.6 * ppu]); g.beginPath(); g.moveTo(X(x0 + 1), Z(z0 + 13)); g.lineTo(X(x0 + 37), Z(z0 + 12.5)); g.stroke(); g.setLineDash([]); }
  // W5: a cobbled plaza in front of the post office
  { const cx = CX(5) + 6, cz = -8; torn(blob(cx, cz, 13, 8, rnd, 40), '#d9c8aa');
    for (let k = 0; k < 900; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()), x = cx + Math.cos(a) * 12 * r, z = cz + Math.sin(a) * 7.2 * r;
      g.fillStyle = rgba(rnd() < 0.5 ? '#b9a688' : '#c9b596', 0.7); g.beginPath(); g.ellipse(X(x), Z(z), 0.22 * ppu, 0.16 * ppu, rnd() * 3, 0, 7); g.fill(); } }
  // the journey trail: a torn pale strip with a worn centre and grit, through every world
  const trail = []; for (let x = -52; x <= CX(N - 1) + 52; x += 0.6) trail.push([x, trailZ(x)]);
  torn(bandOf(trail, 1.35), '#efe3c6');
  line(trail, 0.7, 'rgba(251,243,222,0.45)');
  for (let k = 0; k < 9000; k++) { const x = -52 + rnd() * (CX(N - 1) + 104), z = trailZ(x) + (rnd() - 0.5) * 2.3, r = (0.05 + rnd() * 0.06) * ppu;
    g.fillStyle = rnd() < 0.6 ? rgba('#b9a888', 0.5) : rgba('#fff6e2', 0.6); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill(); }
  // ticks gathered in drifts (grass on the green worlds, grit on the rest)
  drifts((x, y) => { const wx = x / ppu - 52, i = Math.max(0, Math.min(N - 1, Math.round(wx / SPACING)));
    if (i === 1) { g.fillStyle = rgba('#7f8384', 0.5); g.beginPath(); g.arc(x, y, 1.5 + rnd() * 2, 0, 7); g.fill(); return; }
    if (i === 3 || i === 5) { g.fillStyle = rgba('#9c8c70', 0.45); g.beginPath(); g.arc(x, y, 1.2 + rnd() * 1.5, 0, 7); g.fill(); return; }
    g.strokeStyle = rgba(rnd() < 0.5 ? '#6c7c4a' : '#8d9a58', 0.7); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 5 - rnd() * 5); g.stroke(); });
});

// ---- 2. the piece kit: outlines and prints shared by every world (each world passes its own colours) ------------
let rnd = P2.rng(101);
const between = (a, b) => a + rnd() * (b - a);
const pick = (a) => a[Math.floor(rnd() * a.length)];
// print once, stamp many: a generator called with the same arguments hands out one of a few variants it has already
// cut and printed (the build is mostly printing; a world's fill reuses ~4 prints per kind instead of one per piece)
const POOLS = new Map();
const pool = (name, gen, n = 4) => (...args) => { const key = name + JSON.stringify(args); let arr = POOLS.get(key); if (!arr) POOLS.set(key, (arr = []));
  if (arr.length < n) { const v = gen(...args); arr.push(v); return v; } return arr[Math.floor(rnd() * arr.length)]; };
const mound = (w, h, lobes = 7, depth = 0.18) => P2.shape.mound(rnd, { w, h, lobes, depth });
const peak = (w, h, lean = 0.15) => { const p = [[w / 2, 0]]; for (let i = 1; i < 28; i++) { const t = i / 28, x = w / 2 - t * w, k = Math.min(1, Math.abs(x / (w / 2) - lean)); p.push([x, h * (1 - Math.pow(k, 1.7)) * (0.95 + 0.05 * Math.sin(t * 11))]); } p.push([-w / 2, 0]); return p; };
const base = (c, k = 0.1) => (P) => { P.gradient(sh(c, k), sh(c, -k), 0.45); P.felt(0.45); };
const label = (g, ink, text, x, y, size, color = '#3b2618', weight = 700) => { g.fillStyle = ink(color, 'print'); g.save(); g.translate(x, y); g.scale(0.01, -0.01); g.font = `${weight} ${Math.round(size * 100)}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 0); g.restore(); };
const shadeIn = (P, c) => P.innerShade(sh(c, -0.6), { alpha: 0.35, blurPx: 8 });

// broadleaf tree (a crossed card): crown + limbs + leaves in two contrasting accents + fruit/blossom
function tree0({ crown, accents, trunk, fruit = null, h = between(7, 9), lobes = 8 }) {
  const w = h * between(0.72, 0.84);
  const pts = P2.roughen(P2.fromDrawing((gg) => { D.rect(gg, -w * 0.07, 0, w * 0.14, h * 0.4); D.ell(gg, 0, h * 0.62, w * 0.5, h * 0.38); for (let i = 0; i < lobes; i++) { const a = i / lobes * Math.PI * 2; D.ell(gg, Math.cos(a) * w * 0.36, h * 0.62 + Math.sin(a) * h * 0.26, w * 0.2, h * 0.16); } }, { w: w * 1.15, h: h * 1.05, name: 'tree' }), rnd);
  const paint = (P) => {
    const { box } = P, cy = box.y0 + box.h * 0.6;
    P.gradient(sh(crown, 0.12), sh(crown, -0.12), 0.5); P.felt(0.5);
    P.layer((g) => { g.fillStyle = trunk; g.fillRect(-w * 0.07, 0, w * 0.14, h * 0.42); for (const s of [-1, 1]) P2.fillLimb(g, 0, h * 0.38, s * w * 0.1, h * 0.5, s * w * 0.28, h * 0.72, w * 0.05, w * 0.02); }, trunk);
    P.layer((g) => { for (let i = 0; i < 20; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.85; g.fillStyle = i % 3 ? accents[0] : accents[1]; P2.fillLeaf(g, Math.cos(a) * w * 0.42 * r, cy + Math.sin(a) * h * 0.3 * r, w * 0.15, a + 0.6, 0.38); } }, accents[0], { depth: 0.8 });
    if (fruit) P.layer((g) => { g.fillStyle = fruit; for (let i = 0; i < 9; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.8; D.ell(g, Math.cos(a) * w * 0.4 * r, cy + Math.sin(a) * h * 0.28 * r, w * 0.045, w * 0.045); } }, fruit, { depth: 0.6 });
    shadeIn(P, crown);
  };
  return [pts, paint];
}
// conifer: 4 scalloped tiers laid from the bottom up
function pine0({ leaf, trunk, h = between(7.5, 10), snow = null }) {
  const w = h * 0.56, tiers = 4;
  const pts = P2.roughen(P2.fromDrawing((gg) => { D.rect(gg, -w * 0.06, 0, w * 0.12, h * 0.2); for (let i = 0; i < tiers; i++) { const y0 = h * (0.12 + i * 0.2), ww = w * (1 - i * 0.2) / 2; D.poly(gg, [[-ww, y0], [ww, y0], [0, y0 + h * 0.36]]); } }, { w: w * 1.05, h: h * 1.1, name: 'pine' }), rnd);
  const paint = (P) => {
    P.fill(sh(leaf, -0.15)); P.felt(0.4);
    for (let i = 0; i < tiers; i++) { const y0 = h * (0.12 + i * 0.2), ww = w * (1 - i * 0.2) / 2, col = sh(leaf, -0.08 + i * 0.07);
      P.layer((g) => { g.beginPath(); g.moveTo(-ww, y0); for (let s = 0; s <= 6; s++) g.quadraticCurveTo(-ww + (s - 0.5) * ww / 3, y0 - h * 0.035, -ww + s * ww / 3, y0); g.lineTo(0, y0 + h * 0.36); g.closePath(); g.fill(); }, col, { rim: 0.6 });
      if (snow) P.layer((g) => { g.beginPath(); g.moveTo(-ww * 0.35, y0 + h * 0.24); g.lineTo(0, y0 + h * 0.36); g.lineTo(ww * 0.35, y0 + h * 0.24); g.quadraticCurveTo(0, y0 + h * 0.2, -ww * 0.35, y0 + h * 0.24); g.fill(); }, snow, { depth: 0.5 }); }
    P.marks('tick', { color: sh(leaf, 0.35), alpha: 0.35, size: 0.04, angle: 0.4 });
    P.layer((g) => { g.fillRect(-w * 0.06, 0, w * 0.12, h * 0.12); }, trunk);
  };
  return [pts, paint];
}
// a bush as two stacked cards on one hinge: a darker body and a lighter inner card with flowers
const bushLayers = pool('bush', (col, flower, flowerB) => {
  const w = between(4.5, 6.5), inner = mix(col, '#f0e0b0', 0.35);
  const body = (P) => { base(sh(col, -0.08), 0.1)(P); P.marks('dab', { color: sh(col, -0.3), alpha: 0.45, size: 0.14 }); shadeIn(P, col); };
  const front = (P) => { base(inner, 0.08)(P); P.layer((g) => { for (let i = 0; i < 9; i++) { const a = 0.3 + rnd() * 2.5, L = w * (0.18 + rnd() * 0.12); g.strokeStyle = sh(col, -0.3); g.lineWidth = 0.09; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L * 0.8); g.stroke(); g.fillStyle = i % 2 && flowerB ? flowerB : flower; D.ell(g, Math.cos(a) * L, Math.sin(a) * L * 0.8, 0.22, 0.22); } }, flower, { depth: 0.6 }); shadeIn(P, inner); };
  const L = [{ pts: P2.roughen(mound(w, w * 0.45, 6, 0.2), rnd), paint: body }, { pts: P2.roughen(mound(w * 0.72, w * 0.32, 5, 0.14), rnd), paint: front, z: 0.4 }];
  for (const l of L) l.mat = H.printed(l.pts, l.paint, { res: 0.8 });
  return { w, L };
}, 4);
function bush(x, z, { col, flower, flowerB = null, scale = 1 }) {
  const { w, L } = bushLayers(col, flower, flowerB), node = new H.THREE.Group();
  L.forEach((l, i) => { const m = makeCard(l.pts, { paper: H.paper, materials: l.mat, thickness: 0.08, edgeWidth: 0.08 / scale, seed: 3 + i }); m.position.z = l.z ?? 0; node.add(m); });
  return { node, height: w * 0.45 };
}
const rock0 = (c, w = between(3, 4.6)) => [P2.roughen(mound(w, w * 0.55, 4, 0.12), rnd), (P) => { base(c, 0.12)(P);
  P.layer((g) => { g.beginPath(); g.moveTo(w * 0.05, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, w * 0.5); g.closePath(); g.fill(); }, sh(c, -0.18), { lip: 0.6 });
  P.marks('dot', { color: sh(c, 0.4), alpha: 0.4, size: 0.04, density: 0.4 }); shadeIn(P, c); }];
const tuft0 = (c, w = 3.2, h = 2.2) => [mound(w, h, 8, 0.42), (P) => { base(c, 0.12)(P); P.marks('tick', { color: sh(c, -0.35), alpha: 0.5, size: 0.08, angle: 0.2 }); shadeIn(P, c); }];
const flowers0 = (leaf, a, b) => [P2.roughen(mound(5, 1.8, 11, 0.25), rnd), (P) => { base(leaf, 0.1)(P);
  P.layer((g) => { for (let i = 0; i < 14; i++) { const x = -2.2 + rnd() * 4.4, y = 0.5 + rnd() * 1.1; g.fillStyle = i % 2 ? a : b; for (let q = 0; q < 5; q++) { const t = q / 5 * 6.283; D.ell(g, x + Math.cos(t) * 0.16, y + Math.sin(t) * 0.16, 0.13, 0.13); } } }, a, { depth: 0.5 }); shadeIn(P, leaf); }];
// a hill / range made of nested sails: back tallest and darkest, nearer ones lower and lighter
const tree = pool('tree', tree0, 4), pine = pool('pine', pine0, 4), rock = pool('rock', rock0, 3), tuft = pool('tuft', tuft0, 2), flowers = pool('flowers', flowers0, 3);
function sails(x, z, { w, h, col, n = 4, crest = '#f2efe6', lean = 0.15, yaw = null }) {
  return H.stack(x, z, Array.from({ length: n }, (_, k) => ({ d: k * 0.6, dx: (k - 1) * w * 0.1,
    pts: P2.roughen(peak(w * (1 - k * 0.1), h * (1 - k * 0.2), lean + (k % 2 ? 0.08 : -0.05)), rnd),
    paint: (P) => { const c = sh(col, -0.18 + k * 0.12); base(c, 0.1)(P); P.layer((g) => { const { box } = P; g.fillRect(box.x0 - 1, box.y1 - box.h * 0.22, box.w + 2, box.h * 0.3); }, crest, { depth: 0.7, rim: 0.4 }); P.marks('tick', { color: sh(c, -0.35), alpha: 0.3, size: 0.04, angle: 0.8 }); } })), { yaw: yaw ?? (rnd() - 0.5) * 0.2, res: 0.45 });
}
// a built front: wall print with windows / door / trim (for prism and box folds)
const wallPaint = (wall, { windows = '#ffc45a', trim = '#7a4a2a', rows = 1, cols = 2, door = null, band = null, sign = null } = {}) => (P) => {
  const { box, g } = P; base(wall, 0.08)(P);
  P.marks('dot', { color: sh(wall, -0.25), alpha: 0.25, size: 0.03, density: 0.5 });
  if (band) P.layer((gg) => gg.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.12), band, { depth: 0.6 });
  const ww = box.w / (cols * 2 + 1), wh = box.h * 0.22;
  P.layer((gg) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = box.x0 + ww * (1 + 2 * c), y = box.y0 + box.h * (0.45 + r * 0.3); if (door && c === 0 && r === 0) continue; gg.fillRect(x - ww * 0.12, y - wh * 0.12, ww * 1.24, wh * 1.24); } }, trim, { depth: 0.7 });
  P.glow((gg) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = box.x0 + ww * (1 + 2 * c), y = box.y0 + box.h * (0.45 + r * 0.3); if (door && c === 0 && r === 0) continue; gg.fillRect(x, y, ww, wh); } });
  P.draw(() => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = box.x0 + ww * (1 + 2 * c), y = box.y0 + box.h * (0.45 + r * 0.3); if (door && c === 0 && r === 0) continue; g.fillStyle = windows; g.fillRect(x, y, ww, wh); g.fillStyle = rgba(trim, 0.8); g.fillRect(x + ww * 0.45, y, ww * 0.1, wh); g.fillRect(x, y + wh * 0.45, ww, wh * 0.1); } });
  if (door) P.layer((gg) => { const x = box.x0 + ww * 0.9; gg.beginPath(); gg.roundRect(x, box.y0, ww * 1.3, box.h * 0.55, [ww * 0.6, ww * 0.6, 0, 0]); gg.fill(); }, door, { rim: 0.5 });
  if (sign) P.layer((gg) => gg.fillRect(box.x0 + box.w * 0.25, box.y0 + box.h * 0.8, box.w * 0.5, box.h * 0.12), sign, { rim: 0.5 });
  shadeIn(P, wall);
};
const roofPaint = (c, motif = 'scale') => (P) => { base(c, 0.1)(P); P.marks(motif, { color: sh(c, -0.25), alpha: 0.6, size: 0.12, light: rgba(sh(c, 0.35), 0.6) }); shadeIn(P, c); };
const lidPaint = (c) => (P) => { base(c, 0.06)(P); P.marks('panel', { color: sh(c, -0.25), alpha: 0.4, size: 0.2 }); };
const rectFoot = (w, d) => [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];

// ---- 3. placement, per world ---------------------------------------------------------------------------------
export const ZONES = Array.from({ length: N }, () => ({ hinges: [], landmarks: [], open: false, built: false }));
let ZI = 0, RES = 1;
const keep = [];
const mark = (x, z, r) => keep.push([x, z, r]);
const free = (x, z, m = 0) => trailDist(x, z) > 2.0 + m && keep.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m) && !inLake(x, z, 1.15) && (Math.abs(x - CX(1)) > 45 || FLOOD.dist(x, z) > 2.2 + m);
// every world is seen from straight down -z by its own camera (not the overview's), so pieces face +z themselves:
// facing cards within +-12 deg, crosses turned ~24 deg either way so both planes read, quarter folds opened to the camera
const faceYaw = (o) => { if (o.yaw !== undefined && o.yaw !== null) return o.yaw; if (o.node || o.parent) return 0;
  if (o.cross === true || o.cross === 'full' || o.cross === 'half' || o.cross === 'half-front') return (rnd() < 0.5 ? -1 : 1) * (0.32 + rnd() * 0.22);
  if (o.cross === 'quarter') return Math.PI / 4 + (rnd() - 0.5) * 0.3;
  return (rnd() - 0.5) * 0.42; };
const STAMP = new Map();
const stampFor = (pts, paint, o) => { if (!pts || o.node || o.materials || o.unique) return null; const k = o.cross ? 'cross' : 'flat'; let e = STAMP.get(pts); if (!e) STAMP.set(pts, (e = {}));
  return e[k] ??= H.printed(pts, paint, { res: o.res ?? RES, cross: !!o.cross }); };
const put = (pts, paint, o = {}) => { const h = H.popup(pts, paint, { res: RES, ...o, yaw: faceYaw(o), materials: o.materials ?? stampFor(pts, paint, o) }); ZONES[ZI].hinges.push(h); if (o.landmark) ZONES[ZI].landmarks.push(h); return h; };
const putNode = (node, o) => put(null, null, { node, ...o });
const putStack = (hs, landmark = false) => { ZONES[ZI].hinges.push(...hs); if (landmark) ZONES[ZI].landmarks.push(hs[hs.length - 1]); return hs; };
const LIFE = { flowers: [], chimneys: [], drones: [], spin: [], movers: [] };
export const FX = {};   // each world's signature piece and its animation state
// a part built from cards (a hand, a clock): one printed card, placed in its parent node
const part = ([pts, paint], seed, o = {}) => makeCard(pts, { paint, paper: H.paper, seed, thickness: 0.07, edgeWidth: 0.06, pxPerUnit: 48, back: 'mirror', folds: o.folds ?? ['bottom'] });

// a group: 3-6 DIFFERENT pieces tight together, biggest at the back
function group(x, z, makers, size = 1) {
  makers.forEach((mk, i) => {
    const a = i / makers.length * Math.PI * 2 + rnd(), r = size * (0.8 + rnd() * 1.8), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r * 0.7;
    if (!free(px, pz, 0.2)) return;
    mk(px, pz);
  });
}
// the fill of a world: groups where a slow noise is high, clearings where it is low, only in this world's span
function fill(i, makers, { trees, density = 0.55 }) {
  density *= 0.85;
  const cx = CX(i), ph = [rnd() * 6, rnd() * 6];
  const lush = (x, z) => 0.5 + 0.28 * Math.sin(x * 0.13 + ph[0]) * Math.sin(z * 0.16 + ph[1]) + 0.18 * Math.sin(x * 0.07 - z * 0.2);
  const placed = [], treeAt = [];
  for (let gz = -32; gz <= 16; gz += 3.4) for (let gx = cx - 33; gx < cx + 35; gx += 3.4) {   // what the camera can see of this world
    const x = gx + (rnd() - 0.5) * 2.6, z = gz + (rnd() - 0.5) * 2.6, l = lush(x, z);
    if (l < 1 - density || !free(x, z, 1) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.2)) continue;
    placed.push([x, z]);
    if (trees && l > 0.62 && (z < -21 || z > 7) && treeAt.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 5)) { treeAt.push([x, z]); trees(x, z); }
    else { const n = Math.min(makers.length, 3 + Math.floor(rnd() * 3)), ks = []; while (ks.length < n) { const k = pick(makers); if (!ks.includes(k)) ks.push(k); } group(x, z, ks, 1); }
  }
}
// big, blurred pieces across the bottom edge of the frame (each world's own)
function foreground(i, maker) { for (const [dx, dz] of [[-22, 19], [-6, 21], [12, 20], [27, 18.5]]) { const x = CX(i) + dx + (rnd() - 0.5) * 3; maker(x, dz); } }

// ===== W0: ORIGIN, a Pune lane in the morning =====
function world0() {
  const c = W[0], cx = CX(0);
  const T = (x, z, s = 1) => put(...tree({ crown: pick([c.leaf, c.leafB]), accents: ['#a9b85a', '#e3a53a'], trunk: c.trunk, fruit: pick(['#c8452d', '#e3a53a', null]) }), { x, z, cross: true, sway: 0.7, scale: s });
  // the street: a terrace of flat-roofed houses in four washes, balconies printed, one gabled shop
  const houses = [[cx + 2, -14, 5.2, 4, 5.4], [cx + 8.4, -15, 5, 4, 6.6], [cx + 14.6, -13.6, 5.4, 4.2, 5], [cx + 21, -14.6, 4.6, 4, 7]];
  houses.forEach(([x, z, w, d, h], k) => {
    const wall = c.wall[k % 4];
    const node = prismFold(rectFoot(w, d), { h, roof: 'flat', paper: H.paper, seed: 500 + k, print: H.cardOpts(x, z, 1, null, RES),
      paints: { wall: wallPaint(wall, { rows: h > 6 ? 2 : 1, cols: 2, door: k === 1 ? '#3f6a6a' : null, band: sh(wall, -0.2), trim: '#6a3e26' }), roof: lidPaint(sh(wall, -0.15)) } });
    const hh = putNode(node, { height: h, x, z, yaw: -0.12, solid: 2.6, landmark: k === 1 }); H.glowing(hh.group); mark(x, z, 3.6);
  });
  // the chai stall: a striped awning card on a counter, kettle steam
  const stall = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#8a5634'); D.rect(g, -1.6, 0, 3.2, 1.5, 0.1); g.fillStyle = ink('#e9d6b0'); D.rect(g, -1.4, 1.5, 2.8, 0.1); g.fillStyle = ink('#6e4426'); D.rect(g, -1.5, 1.5, 0.15, 1.5); D.rect(g, 1.35, 1.5, 0.15, 1.5);
    g.fillStyle = ink('#c8452d'); D.poly(g, [[-2, 2.9], [2, 2.9], [1.8, 3.5], [-1.8, 3.5]]); g.fillStyle = ink('#f1e2c0', 'print'); for (let i = 0; i < 5; i++) D.rect(g, -1.8 + i * 0.8, 2.9, 0.4, 0.6);
    g.fillStyle = ink('#b8b0a0'); D.ell(g, -0.6, 1.85, 0.35, 0.3); g.fillStyle = ink('#e3a53a', 'print'); D.rect(g, -1.2, 0.5, 2.4, 0.4); }, { w: 4.2, h: 3.6, name: 'chai stall' });
  { const x = cx - 2, z = -7.5; put(...stall, { x, z, yaw: 0.15, scale: 1.3, landmark: true, solid: 1.5 }); mark(x, z, 3); LIFE.chimneys.push([x - 0.8, 2.6, z]); }
  // auto-rickshaw: yellow-green body, black hood
  const auto = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3a2e'); D.ell(g, -1.1, 0.35, 0.35, 0.35); D.ell(g, 1.1, 0.35, 0.35, 0.35); g.fillStyle = ink('#3d4a2e'); D.poly(g, [[-1.6, 0.5], [1.5, 0.5], [1.7, 1.3], [1.1, 2.3], [-1.5, 2.3], [-1.6, 1.4]]);
    g.fillStyle = ink('#e3c23a'); D.poly(g, [[-1.55, 0.55], [1.45, 0.55], [1.6, 1.3], [-1.55, 1.3]]); g.fillStyle = ink('#d9e2d0', 'print'); D.rect(g, 0.6, 1.35, 0.8, 0.75, 0.1); g.fillStyle = ink('#6a6a5a', 'print'); D.ell(g, -1.1, 0.35, 0.14, 0.14); D.ell(g, 1.1, 0.35, 0.14, 0.14); }, { w: 3.6, h: 2.5, name: 'rickshaw' });
  put(...auto, { x: cx + 5, z: trailZ(cx + 5) - 2.4, yaw: -0.3, scale: 1.3, landmark: true }); mark(cx + 5, trailZ(cx + 5) - 2.4, 2.6);
  // a scooter, a street dog, potted tulsi, a little shrine with a marigold garland, a milestone with the name
  const scooter = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3a2e'); D.ell(g, -0.8, 0.3, 0.3, 0.3); D.ell(g, 0.8, 0.3, 0.3, 0.3); g.fillStyle = ink('#4f8e98'); D.rect(g, -1.0, 0.35, 2.0, 0.2); D.poly(g, [[-1.1, 0.4], [0.2, 0.4], [0.3, 0.9], [-1.1, 1.0]]); D.poly(g, [[0.5, 0.4], [1.0, 0.4], [0.9, 1.6], [0.6, 1.6]]); g.fillStyle = ink('#6e4426'); D.rect(g, -1.0, 1.0, 0.9, 0.2, 0.08); g.fillStyle = ink('#3a3a2e'); D.rect(g, 0.55, 1.5, 0.5, 0.1); }, { w: 2.4, h: 1.7, name: 'scooter' });
  const dog = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c98a4a'); D.rect(g, -0.6, 0, 0.15, 0.5); D.rect(g, 0.4, 0, 0.15, 0.5); D.ell(g, 0, 0.6, 0.7, 0.25); D.ell(g, 0.7, 0.85, 0.25, 0.22); D.poly(g, [[-0.6, 0.65], [-1.0, 1.0], [-0.65, 0.75]]); g.fillStyle = ink('#8a5a2e'); D.poly(g, [[0.6, 1.0], [0.75, 1.25], [0.85, 1.0]]); g.fillStyle = ink('#f0dcc0', 'print'); D.ell(g, 0.1, 0.5, 0.35, 0.1); g.fillStyle = ink('#2a1608', 'print'); D.ell(g, 0.78, 0.9, 0.04, 0.04); }, { w: 2.2, h: 1.4, name: 'dog' });
  const tulsi = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c9734a'); D.rect(g, -0.5, 0, 1.0, 0.9, 0.1); g.fillStyle = ink('#e9c79a', 'print'); D.rect(g, -0.5, 0.65, 1.0, 0.12); g.fillStyle = ink('#5f7f46'); D.ell(g, 0, 1.3, 0.55, 0.5); g.fillStyle = ink('#8c9a52'); D.ell(g, -0.2, 1.5, 0.25, 0.22); D.ell(g, 0.25, 1.2, 0.22, 0.2); }, { w: 1.3, h: 1.9, name: 'tulsi' });
  const shrine = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#e9d6b0'); D.rect(g, -0.8, 0, 1.6, 1.6); g.fillStyle = ink('#c8452d'); D.poly(g, [[-1, 1.6], [1, 1.6], [0, 2.9]]); g.fillStyle = ink('#3b2618'); D.rect(g, -0.35, 0, 0.7, 1.1, 0.3); g.fillStyle = ink('#e3a53a', 'print'); for (let i = 0; i < 7; i++) D.ell(g, -0.75 + i * 0.25, 1.5 - Math.sin(i / 6 * Math.PI) * 0.3, 0.1, 0.1); g.fillStyle = ink('#ffc45a', 'print'); D.ell(g, 0, 0.5, 0.12, 0.18); }, { w: 2.2, h: 3, name: 'shrine' });
  // SIGNATURE: Arya on his bobber, riding the trail through the lane (a side-view card, turned along the trail)
  const bobber = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#2e2620'); D.ell(g, -1.55, 0.58, 0.58, 0.58); D.ell(g, 1.65, 0.58, 0.58, 0.58);                       // tyres
    g.fillStyle = ink('#3a3430'); D.poly(g, [[-1.5, 0.6], [1.65, 0.6], [1.15, 1.65], [0.95, 1.7], [-0.5, 1.2]]);            // frame
    g.fillStyle = ink('#8a8f94'); D.rect(g, -0.45, 0.45, 1.05, 0.72, 0.12);                                                    // engine
    g.fillStyle = ink('#c9ccd0'); D.rect(g, -1.85, 0.4, 1.75, 0.14, 0.06);                                                      // pipe
    g.fillStyle = ink('#3a3430'); D.poly(g, [[-2.15, 0.85], [-1.55, 1.25], [-0.95, 0.85], [-1.0, 0.95], [-1.55, 1.12], [-2.1, 0.95]]);  // rear fender
    g.fillStyle = ink('#b9563a'); D.ell(g, 0.45, 1.5, 0.7, 0.3);                                                               // fat tank
    g.fillStyle = ink('#5a3420'); D.rect(g, -0.85, 1.32, 0.75, 0.2, 0.08);                                                      // solo seat
    g.fillStyle = ink('#3a3430'); D.poly(g, [[1.0, 1.55], [1.15, 1.6], [1.72, 0.6], [1.58, 0.56]]); D.rect(g, 0.82, 1.95, 0.5, 0.1, 0.04); D.poly(g, [[0.98, 1.6], [1.1, 1.6], [1.08, 2.0], [0.96, 2.0]]);
    g.fillStyle = ink('#3d5a7a'); D.poly(g, [[-0.75, 1.5], [0.35, 1.38], [0.48, 0.65], [0.28, 0.6], [0.14, 1.15], [-0.6, 1.25]]);  // jeans
    g.fillStyle = ink('#4a2e1e'); D.rect(g, 0.15, 0.48, 0.42, 0.2, 0.05);                                                      // boot
    g.fillStyle = ink('#3b2a22'); D.poly(g, [[-0.8, 1.4], [-0.15, 1.4], [0.15, 2.55], [-0.55, 2.6]]);                         // leather jacket
    g.fillStyle = ink('#3b2a22'); D.poly(g, [[-0.1, 2.35], [0.95, 1.98], [0.92, 1.88], [-0.25, 2.15]]);                        // arm to the bars
    g.fillStyle = ink('#f1d9b8'); D.ell(g, -0.12, 2.82, 0.27, 0.27);                                                           // face
    g.fillStyle = ink('#efe3c6'); D.poly(g, [[-0.46, 2.78], [-0.4, 3.12], [-0.05, 3.2], [0.2, 3.02], [0.12, 2.92], [-0.3, 2.95], [-0.32, 2.7]]);  // open-face helmet
    g.fillStyle = ink('#b9563a', 'print'); D.rect(g, -0.42, 3.0, 0.5, 0.06); D.rect(g, 0.0, 1.47, 0.85, 0.07);               // helmet + tank stripes
    g.fillStyle = ink('#2a1608', 'print'); D.ell(g, 0.03, 2.85, 0.035, 0.035); g.fillStyle = ink('#c9ccd0', 'print'); D.ell(g, -1.55, 0.58, 0.24, 0.24); D.ell(g, 1.65, 0.58, 0.24, 0.24);
    g.fillStyle = ink('#ffc45a', 'print'); D.ell(g, 1.3, 1.72, 0.1, 0.09);
  }, { w: 4.8, h: 3.4, name: 'bobber' });
  FX.rider = { h: put(...bobber, { x: cx - 30, z: trailZ(cx - 30), yaw: 0, scale: 1.2, landmark: true }), x0: cx - 34, span: 64 };
  put(...scooter, { x: cx + 11, z: -9.5, yaw: 0.2, scale: 1.2 }); mark(cx + 11, -9.5, 1.6);
  put(...dog, { x: cx - 4.5, z: -4.5, yaw: 0.3, scale: 1.1 }); mark(cx - 4.5, -4.5, 1.2);
  { const x = cx + 30, z = -13; put(...shrine, { x, z, scale: 1.3, landmark: true }); mark(x, z, 2.2); put(...tulsi, { x: x - 2, z: z + 1, scale: 1 }); }
  // where he comes from: the college (a wide gabled hall with its name band) and a shelf of seven trophies
  { const x = cx + 20, z = -5, node = boxFold({ w: 8, d: 5, wallH: 4, roofH: 2.4, paper: H.paper, seed: 560, print: H.cardOpts(x, z, 1, null, RES),
      paints: { front: (P) => { wallPaint('#e6d2b0', { rows: 1, cols: 3, door: '#3f6a6a', band: '#b9563a', trim: '#5a3a2a' })(P); P.draw((g) => { g.save(); g.translate(0, P.box.y0 + P.box.h * 0.9); g.scale(0.01, -0.01); g.font = '700 52px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f4ecd8'; g.fillText('G.H. RAISONI', 0, 0); g.restore(); }); },
        gable: wallPaint('#e6d2b0', { cols: 1, trim: '#5a3a2a' }), roof: roofPaint('#7a4a3a', 'scale') } });
    const hh = putNode(node, { height: 6.4, x, z, yaw: -0.3, solid: 3.6, landmark: true }); H.glowing(hh.group); mark(x, z, 5.4); }
  const trophies = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#6e4426'); D.rect(g, -2.4, 0, 4.8, 0.5, 0.06); D.rect(g, -2.2, 0.45, 0.16, 1.6); D.rect(g, 2.04, 0.45, 0.16, 1.6); D.rect(g, -2.4, 1.95, 4.8, 0.2, 0.04);
    for (let i = 0; i < 7; i++) { const x = -1.95 + i * 0.65, k = i === 3 ? 1.35 : 1; g.fillStyle = ink(i === 3 ? '#e8b43a' : '#d9a441');
      D.rect(g, x - 0.14 * k, 2.12, 0.28 * k, 0.14); D.rect(g, x - 0.05, 2.2, 0.1, 0.5 * k); D.ell(g, x, 2.5 + 0.32 * k, 0.24 * k, 0.24 * k); D.rect(g, x - 0.26 * k, 2.5 + 0.32 * k, 0.52 * k, 0.24 * k);
      g.fillStyle = ink('#fff0c0', 'print'); D.ell(g, x - 0.08 * k, 2.6 + 0.4 * k, 0.05 * k, 0.09 * k); }
    label(g, ink, '7 WINS', 0, 0.25, 0.26, '#f4ecd8'); }, { w: 5, h: 3.4, name: 'trophies' });
  { const x = cx + 9, z = -3; put(...trophies, { x, z, yaw: -0.15, scale: 1.1, landmark: true }); mark(x, z, 3); }
  // the banyan: the big tree of the lane (a double cross), aerial roots printed
  const banyan = () => { const [pts, paint] = tree({ crown: '#5f7f46', accents: ['#8c9a52', '#3f6a3e'], trunk: '#7a5a3a', h: 12, lobes: 11 });
    return [pts, (P) => { paint(P); P.layer((g) => { g.strokeStyle = '#7a5a3a'; g.lineWidth = 0.14; for (let i = 0; i < 7; i++) { const x = -3 + i; g.beginPath(); g.moveTo(x, 6.5); g.lineTo(x + 0.1, 0.4); g.stroke(); } }, '#7a5a3a', { depth: 0.5 }); }]; };
  { const x = cx - 14, z = -12; const b = banyan(); put(...b, { x, z, cross: true, sway: 0.4, landmark: true, solid: 1.6 }); mark(x, z, 5.5); }
  for (const [dx, dz] of [[-24, -20], [26, -22], [-8, -24], [30, 2]]) T(cx + dx, dz);
  // far hills: the Sahyadri edge (nested sails)
  putStack(sails(cx - 6, -38, { w: 30, h: 9, col: '#8a8a5a', crest: '#c9c08a' }));
  putStack(sails(cx + 26, -40, { w: 24, h: 10, col: '#7f8a5a', crest: '#c9c08a', lean: -0.1 }));
  const dress = [
    (x, z) => putNode(bush(x, z, { col: c.leaf, flower: c.flower, flowerB: c.flowerB }).node, { height: 2.5, x, z, sway: 0.5 }),
    (x, z) => put(...flowers(c.leafB, '#e3a53a', '#c8452d'), { x, z, sway: 0.5 }),
    (x, z) => put(...rock('#b39a7c'), { x, z }), (x, z) => put(...tuft('#8c9a52'), { x, z, sway: 0.6 }),
    (x, z) => put(...tulsi, { x, z }),
  ];
  fill(0, dress, { trees: (x, z) => T(x, z) });
  LIFE.flowers.push([cx - 2, -2], [cx + 18, 0], [cx - 10, 4]);
  foreground(0, (x, z) => (rnd() < 0.5 ? T(x, z, 1.9) : putNode(bush(x, z, { col: c.leaf, flower: c.flower, scale: 2 }).node, { height: 5, x, z, scale: 2 })));
}

// ===== W1: VAJRAWATCH, a glacial lake, warning masts and the village downstream =====
function world1() {
  const c = W[1], cx = CX(1);
  const PN = (x, z, s = 1) => put(...pine({ leaf: pick([c.pine, c.pineB]), trunk: '#5a3a2a', snow: '#f4f4ef' }), { x, z, cross: true, sway: 0.4, scale: s });
  // the glacier and the peaks behind the lake (nested sails, snow crests)
  putStack(sails(LAKE.x - 4, -29, { w: 34, h: 14, col: '#8f98a4', crest: '#f4f5f2', n: 5 }), true);
  putStack(sails(LAKE.x + 22, -28, { w: 24, h: 11, col: '#99a0aa', crest: '#f4f5f2', lean: -0.12 }));
  putStack(sails(cx - 26, -27, { w: 22, h: 9, col: '#959ca4', crest: '#f4f5f2' }));
  // the moraine dam at the lake's mouth: a V-fold ridge of scree
  for (const [dx, dz] of [[-12, -12], [-13, -16]]) { const x = LAKE.x + dx, z = dz; put(peak(9, 3.2, 0), (P) => { base('#9a948a', 0.12)(P); P.marks('dot', { color: '#6f6a62', alpha: 0.6, size: 0.05 }); P.marks('dot', { color: '#d8d4cc', alpha: 0.5, size: 0.04 }); shadeIn(P, '#9a948a'); }, { x, z, cross: 'quarter', angle: 125 }); mark(x, z, 4); }
  // the early-warning masts: a lattice tower with a sensor head and a siren, crossed so it reads from the side
  const mast = (h) => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#5a6670'); D.poly(g, [[-0.6, 0], [0.6, 0], [0.15, h], [-0.15, h]]);
    g.fillStyle = ink('#e6e2d6', 'print'); for (let y = 0.4; y < h - 0.5; y += 0.7) { const k = 1 - y / h; D.poly(g, [[-0.5 * k, y], [0.5 * k, y + 0.5], [0.42 * k, y + 0.58], [-0.58 * k, y + 0.08]]); }
    g.fillStyle = ink('#c8452d'); D.rect(g, -0.55, h - 0.2, 1.1, 0.7, 0.12); g.fillStyle = ink('#f4e8cc'); D.ell(g, 0.55, h + 0.15, 0.38, 0.3); g.fillStyle = ink('#3f6fa0'); D.rect(g, -0.9, h + 0.42, 1.8, 0.14); D.poly(g, [[-0.9, h + 0.55], [0.9, h + 0.67], [0.5, h + 1.2], [-0.5, h + 1.2]]);
    g.fillStyle = ink('#ffc45a', 'print'); D.ell(g, 0, h + 0.15, 0.16, 0.16); }, { w: 2.2, h: h + 1.4, name: 'mast' });
  for (const [x, z, h] of [[LAKE.x - 6, -6.5, 7.5], [LAKE.x + 12, -8.5, 6], [cx - 10, -21, 6.5]]) { put(...mast(h), { x, z, cross: true, landmark: true, solid: 0.6 }); mark(x, z, 2.2); H.lamp(x, h + 0.2, z, 0.5, 6); }
  // SIGNATURE: a paper satellite on a wire over the lake (the Sentinel feed the agents read), slowly turning
  const sat = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#6a6e72'); D.rect(g, -0.05, 0, 0.1, 9.2);
    g.fillStyle = ink('#c9a24a'); D.rect(g, -0.55, 9.0, 1.1, 1.0, 0.08); g.fillStyle = ink('#6a6e72'); D.rect(g, -2.4, 9.42, 4.8, 0.12);
    g.fillStyle = ink('#3f6fa0'); D.rect(g, -2.6, 9.15, 1.8, 0.7, 0.04); D.rect(g, 0.8, 9.15, 1.8, 0.7, 0.04);
    g.fillStyle = ink('#9fc0d8', 'print'); for (const x0 of [-2.5, 0.9]) for (let k = 0; k < 4; k++) D.rect(g, x0 + k * 0.42, 9.2, 0.04, 0.6);
    g.fillStyle = ink('#efe3c6'); D.ell(g, 0, 10.25, 0.4, 0.22); D.rect(g, -0.04, 10.0, 0.08, 0.3);
    g.fillStyle = ink('#8a6a2a', 'print'); D.rect(g, -0.5, 9.3, 1.0, 0.06); D.rect(g, -0.5, 9.6, 1.0, 0.06); }, { w: 5.4, h: 10.6, name: 'satellite' });
  { const x = LAKE.x + 3, z = -8.5; FX.sat = put(...sat, { x, z, yaw: 0, landmark: true }); FX.sat.y0 = 0; }
  // the alert siren in the village: a horn tower whose red beacon blinks while the risk is high
  const sirenPaint = (P) => { const { g } = P; P.parts((gg, ink) => { gg.fillStyle = ink('#5a6670'); D.rect(gg, -0.12, 0, 0.24, 5.2); gg.fillStyle = ink('#e6dccb'); D.rect(gg, -0.9, 4.4, 1.8, 0.9, 0.1);
      gg.fillStyle = ink('#5a6670'); D.poly(gg, [[0.9, 4.55], [2.0, 4.15], [2.0, 5.55], [0.9, 5.15]]); D.poly(gg, [[-0.9, 4.55], [-2.0, 4.15], [-2.0, 5.55], [-0.9, 5.15]]);
      gg.fillStyle = ink('#c8452d'); D.ell(gg, 0, 5.66, 0.42, 0.42); label(gg, ink, 'ALERT', 0, 4.85, 0.42, '#c8452d'); });
    P.glow((gg) => { gg.beginPath(); gg.ellipse(0, 5.7, 0.36, 0.36, 0, 0, 7); gg.fill(); }); };
  { const pts = P2.fromDrawing((g) => { D.rect(g, -0.12, 0, 0.24, 5.2); D.rect(g, -0.9, 4.4, 1.8, 0.9); D.poly(g, [[0.9, 4.55], [2.0, 4.15], [2.0, 5.55], [0.9, 5.15]]); D.poly(g, [[-0.9, 4.55], [-2.0, 4.15], [-2.0, 5.55], [-0.9, 5.15]]); D.ell(g, 0, 5.66, 0.42, 0.42); }, { w: 4.2, h: 6.2, name: 'siren' });
    const x = cx - 7, z = 2.5; FX.siren = put(pts, sirenPaint, { x, z, scale: 1.2, landmark: true, solid: 0.5 }); mark(x, z, 2.2); }
  // the village downstream: gabled houses with slate-blue roofs, a stupa, prayer flags between them
  const homes = [[cx - 20, -7, 0.3], [cx - 25, 0, 0.1], [cx - 9, 7, -0.2]];
  homes.forEach(([x, z, yaw], k) => { const node = boxFold({ w: 4.6, d: 3.6, wallH: 3, roofH: 2.2, paper: H.paper, seed: 610 + k, print: H.cardOpts(x, z, 1, null, RES),
    paints: { front: wallPaint(c.wall, { cols: 2, door: '#8a3a2a', band: '#c8452d', trim: '#5a3a2a' }), gable: wallPaint(c.wall, { cols: 1, trim: '#5a3a2a' }), roof: roofPaint(c.roof, 'scale') } });
    const hh = putNode(node, { height: 5.2, x, z, yaw, solid: 2.4, landmark: k === 0 }); H.glowing(hh.group); mark(x, z, 3.4); LIFE.chimneys.push([x + 1, 5, z - 1]); });
  { const x = cx - 1, z = 5; const stupa = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#ece6da'); D.rect(g, -1.6, 0, 3.2, 0.7, 0.05); D.rect(g, -1.2, 0.7, 2.4, 0.5); D.ell(g, 0, 1.2, 1.2, 1.1); g.fillStyle = ink('#e3b23a'); D.rect(g, -0.45, 2.1, 0.9, 0.5); D.poly(g, [[-0.35, 2.6], [0.35, 2.6], [0.12, 4.1], [-0.12, 4.1]]); g.fillStyle = ink('#3f6fa0', 'print'); D.ell(g, -0.18, 2.35, 0.08, 0.05); D.ell(g, 0.18, 2.35, 0.08, 0.05); g.fillStyle = ink('#c8452d', 'print'); D.rect(g, -1.6, 0.55, 3.2, 0.12); }, { w: 3.4, h: 4.2, name: 'stupa' });
    put(...stupa, { x, z, cross: 'half', scale: 1.3, landmark: true, solid: 1.6 }); mark(x, z, 2.6); }
  const flags = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#6e4426'); D.rect(g, -3, 0, 0.12, 3.4); D.rect(g, 2.9, 0, 0.12, 3.4); const cols = [c.flagB, '#f2efe6', c.flagR, c.flagG, c.flagY]; for (let i = 0; i < 30; i++) { const t = i / 29, x = -2.9 + t * 5.8, y = 3.3 - Math.sin(t * Math.PI) * 0.7; D.rect(g, x - 0.12, y - 0.05, 0.24, 0.08); }
    for (let i = 0; i < 10; i++) { const t = (i + 0.5) / 10, x = -2.9 + t * 5.8, y = 3.3 - Math.sin(t * Math.PI) * 0.7; g.fillStyle = ink(cols[i % 5]); D.poly(g, [[x - 0.24, y], [x + 0.24, y], [x + 0.24, y - 0.55], [x - 0.24, y - 0.55]]); } }, { w: 6.4, h: 3.6, name: 'prayer flags' });
  for (const [x, z, yaw] of [[cx - 3, -3, 0.2], [cx - 22, 6, -0.3]]) { put(...flags, { x, z, yaw, sway: 0.5 }); mark(x, z, 3); }
  // yaks grazing by the village
  const yak = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3f3229'); D.rect(g, -0.8, 0, 0.22, 0.7); D.rect(g, 0.55, 0, 0.22, 0.7); D.ell(g, 0, 0.95, 1.05, 0.55); D.ell(g, 1.0, 0.8, 0.38, 0.36); g.fillStyle = ink('#5a4a3c'); D.ell(g, -0.1, 0.75, 0.9, 0.3); g.fillStyle = ink('#ece6da'); D.poly(g, [[1.0, 1.05], [1.35, 1.4], [1.15, 1.0]]); D.poly(g, [[0.85, 1.05], [0.6, 1.4], [0.8, 1.0]]); g.fillStyle = ink('#c8452d', 'print'); D.rect(g, 0.75, 0.55, 0.5, 0.08); }, { w: 2.8, h: 1.6, name: 'yak' });
  for (const [x, z, s] of [[cx - 26, 6, 1.1], [cx - 1, -6, 1.0]]) { const h = put(...yak, { x, z, scale: s }); mark(x, z, 1.6); }
  const dress = [
    (x, z) => put(...rock(pick(['#8e8f92', '#9c9a94', '#86898e'])), { x, z }), (x, z) => put(...rock('#a09c94', between(2, 3)), { x, z }),
    (x, z) => put(...tuft('#8a9070', 2.6, 1.6), { x, z, sway: 0.5 }),
    (x, z) => put(mound(3.2, 1.4, 5, 0.1), (P) => { base('#eef0ec', 0.06)(P); P.marks('dot', { color: '#c8d0d8', alpha: 0.5, size: 0.05 }); shadeIn(P, '#d8dee4'); }, { x, z }),
    (x, z) => put(...flowers('#6f7f5a', '#c9a3c4', '#f2efe6'), { x, z, sway: 0.4 }),
  ];
  fill(1, dress, { trees: (x, z) => PN(x, z), density: 0.72 });
  for (const [dx, dz] of [[-30, -16], [-4, -20], [30, -20], [36, -4], [-34, 4], [20, 4]]) PN(cx + dx, dz, 1.1);
  foreground(1, (x, z) => (rnd() < 0.6 ? PN(x, z, 1.8) : put(...rock('#8e8f92', 6), { x, z, scale: 1.6 })));
}

// ===== W2: DRONE, a flight-test field =====
function world2() {
  const c = W[2], cx = CX(2);
  const T = (x, z, s = 1) => put(...tree({ crown: pick([c.leaf, c.leafB]), accents: ['#b8b85a', '#3f5a34'], trunk: '#6e4426', fruit: pick(['#f2efe6', null]) }), { x, z, cross: true, sway: 0.7, scale: s });
  // the drone: a quad seen from the front, rotor discs, a camera gimbal, a status light
  const drone = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -1.7, 0.55, 3.4, 0.16, 0.06); D.rect(g, -0.55, 0.3, 1.1, 0.55, 0.15);
    g.fillStyle = ink('#d8d2c2'); for (const x of [-1.6, 1.6]) { D.rect(g, x - 0.05, 0.7, 0.1, 0.25); D.ell(g, x, 1.0, 0.75, 0.12); }
    g.fillStyle = ink(c.hivis); D.rect(g, -0.5, 0.62, 1.0, 0.2, 0.08); g.fillStyle = ink('#2e3236'); D.ell(g, 0, 0.18, 0.2, 0.18); g.fillStyle = ink('#4f9aa8', 'print'); D.ell(g, 0, 0.18, 0.08, 0.08); }, { w: 4.9, h: 1.3, name: 'drone' });
  const pads = [[6, -4], [16, -10], [-2, -14]];
  pads.forEach(([dx, dz], k) => { const x = cx + dx, z = dz; mark(x, z, 3.2);
    const h = put(...drone, { x, z, scale: 1.25, landmark: k < 2 }); LIFE.drones.push({ h, x, z, k, base: k === 2 ? 0 : 2.6 + k * 0.8 }); });
  // SIGNATURE: Samvad, the robotic hand that signs: a palm on a servo base, five fingers on their own pivots
  { const hand = new H.THREE.Group(), steel = '#9aa0a6', red = '#b9563a';
    const base = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -1.4, 0, 2.8, 0.9, 0.1); g.fillStyle = ink(red); D.rect(g, -1.2, 0.2, 2.4, 0.5, 0.06); g.fillStyle = ink('#3b2618'); D.rect(g, -0.55, 0.85, 1.1, 1.0, 0.1);
      g.fillStyle = ink('#efe3c6', 'print'); for (let i = 0; i < 5; i++) D.ell(g, -0.9 + i * 0.45, 0.45, 0.08, 0.08); }, { w: 3, h: 1.9, name: 'hand base' });
    const palm = P2.drawnPiece((g, ink) => { g.fillStyle = ink(steel); D.rect(g, -1.25, 0, 2.5, 2.4, 0.35); g.fillStyle = ink(sh(steel, -0.18)); D.rect(g, -0.95, 0.35, 1.9, 1.4, 0.2);
      g.fillStyle = ink('#3b2618', 'print'); for (const [x, y] of [[-1.0, 2.15], [1.0, 2.15], [-1.0, 0.25], [1.0, 0.25]]) D.ell(g, x, y, 0.07, 0.07); g.fillStyle = ink(red, 'print'); D.rect(g, -0.6, 1.0, 1.2, 0.14); }, { w: 2.7, h: 2.5, name: 'palm' });
    const finger = (L, k) => P2.drawnPiece((g, ink) => { g.fillStyle = ink(steel); D.rect(g, -0.24, 0, 0.48, L, 0.22); g.fillStyle = ink(red); D.rect(g, -0.26, L * 0.45, 0.52, 0.18, 0.06); g.fillStyle = ink(sh(steel, -0.25), 'print'); D.rect(g, -0.18, L * 0.8, 0.36, 0.06); }, { w: 0.6, h: L + 0.05, name: 'finger ' + k });
    const b = part(base, 1201); hand.add(b);
    const pm = part(palm, 1202); pm.position.y = 1.8; pm.position.z = 0.02; hand.add(pm);
    const pivots = [[-1.32, 0.95, 1.4, 0.55], [-0.84, 2.35, 1.9, 0], [-0.28, 2.4, 2.2, 0], [0.28, 2.35, 2.0, 0], [0.84, 2.25, 1.6, 0]].map(([x, y, L, rz], k) => {
      const pv = new H.THREE.Group(); pv.position.set(x, 1.8 + y, 0.07); pv.rotation.z = rz; hand.add(pv);
      const f = part(finger(L, k), 1210 + k); pv.add(f); return pv; });
    hand.scale.setScalar(1.7);
    const x = cx + 13, z = trailZ(cx + 13) - 4.2;
    FX.hand = { h: putNode(hand, { height: 9, x, z, yaw: -0.15, landmark: true, solid: 1.6 }), fingers: pivots, bend: [0, 0, 0, 0, 0], t: 0 }; mark(x, z, 3.2); }
  // the app that drives the hand: a phone on a stand showing the message being signed, a cable printed to the base
  const phone = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3e42'); D.rect(g, -0.9, 0, 1.8, 0.3, 0.06); D.rect(g, -0.1, 0.25, 0.2, 0.6); D.rect(g, -0.85, 0.8, 1.7, 3.0, 0.22);
    g.fillStyle = ink('#efe3c6'); D.rect(g, -0.7, 1.0, 1.4, 2.6, 0.08); g.fillStyle = ink('#4f9aa8'); D.rect(g, -0.55, 2.6, 1.15, 0.7, 0.15);
    label(g, ink, 'HELLO', 0.03, 2.95, 0.34, '#f4ecd8'); label(g, ink, 'Samvad', 0, 3.42, 0.2, '#6a5a4a', 600); g.fillStyle = ink('#b9563a'); D.rect(g, -0.55, 1.2, 1.1, 0.4, 0.12); label(g, ink, 'SEND', 0, 1.4, 0.22, '#f4ecd8'); }, { w: 1.9, h: 3.9, name: 'phone' });
  { const x = cx + 7.5, z = trailZ(cx + 7.5) - 3.6; put(...phone, { x, z, yaw: 0.25, scale: 1.25 }); mark(x, z, 1.8); }
  // what the drone camera sees: a hiker and a cone pile, each with its detection box printed on the ground (below)
  const hiker = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3d5a7a'); D.rect(g, -0.32, 0, 0.26, 1.3, 0.1); D.rect(g, 0.06, 0, 0.26, 1.3, 0.1); g.fillStyle = ink('#c8452d'); D.rect(g, -0.45, 1.2, 0.9, 1.3, 0.25); g.fillStyle = ink('#e3a53a'); D.rect(g, -0.6, 1.4, 0.3, 1.0, 0.12); g.fillStyle = ink('#f1d9b8'); D.ell(g, 0, 2.72, 0.32, 0.34); g.fillStyle = ink('#3b2618'); D.poly(g, [[-0.36, 2.85], [0.36, 2.85], [0.2, 3.1], [-0.2, 3.1]]); }, { w: 1.4, h: 3.3, name: 'hiker' });
  for (const [dx, dz] of DETECT.slice(0, 1)) { put(...hiker, { x: cx + dx, z: dz, yaw: 0.1, scale: 1.1 }); mark(cx + dx, dz, 1.6); }
  { const [dx, dz] = DETECT[1]; for (const [ox, oz] of [[-0.6, 0], [0.5, 0.3], [0, -0.5]]) put(...P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -0.5, 0, 1.0, 0.12); g.fillStyle = ink(c.hivis); D.poly(g, [[-0.38, 0.1], [0.38, 0.1], [0.08, 1.2], [-0.08, 1.2]]); g.fillStyle = ink('#f2efe6', 'print'); D.poly(g, [[-0.26, 0.5], [0.26, 0.5], [0.2, 0.7], [-0.2, 0.7]]); }, { w: 1.1, h: 1.3, name: 'cone' }), { x: cx + dx + ox, z: dz + oz }); mark(cx + dx, dz, 2); }
  // a gate course: hi-vis arches
  const gate = P2.drawnPiece((g, ink) => { g.fillStyle = ink(c.hivis); D.rect(g, -1.7, 0, 0.3, 3); D.rect(g, 1.4, 0, 0.3, 3); D.rect(g, -1.7, 2.7, 3.4, 0.35); g.fillStyle = ink('#f2efe6', 'print'); for (const y of [0.5, 1.4, 2.2]) { D.rect(g, -1.7, y, 0.3, 0.25); D.rect(g, 1.4, y, 0.3, 0.25); } }, { w: 3.6, h: 3.2, name: 'gate' });
  for (const [dx, dz, yaw] of [[24, -6, -0.2], [28, -14, 0.1], [11, -20, 0.3]]) { const x = cx + dx; put(...gate, { x, z: dz, yaw, scale: 1.2, landmark: dx === 22 }); mark(x, dz, 2.4); }
  // the ground station: a tent (crossed) over a table with a laptop and a Raspberry Pi
  const tent = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#8a8070'); D.rect(g, -1.9, 0, 0.12, 2.4); D.rect(g, 1.8, 0, 0.12, 2.4); g.fillStyle = ink(c.tent); D.poly(g, [[-2.3, 2.3], [2.3, 2.3], [0, 3.5]]); g.fillStyle = ink('#c8452d', 'print'); for (let i = 0; i < 6; i++) D.poly(g, [[-2.3 + i * 0.8, 2.3], [-1.9 + i * 0.8, 2.3], [-2.1 + i * 0.8, 2.0]]); }, { w: 4.8, h: 3.6, name: 'tent' });
  const desk = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#8a5634'); D.rect(g, -1.4, 0, 0.12, 1.0); D.rect(g, 1.28, 0, 0.12, 1.0); D.rect(g, -1.5, 0.95, 3.0, 0.15); g.fillStyle = ink('#3a3e42'); D.poly(g, [[-1.0, 1.1], [0.1, 1.1], [0.0, 1.85], [-0.9, 1.85]]); g.fillStyle = ink('#7fb3c0', 'print'); D.rect(g, -0.85, 1.2, 0.8, 0.55); g.fillStyle = ink('#4f8a4a'); D.rect(g, 0.4, 1.1, 0.7, 0.35, 0.05); g.fillStyle = ink('#e3b23a', 'print'); D.rect(g, 0.5, 1.2, 0.2, 0.15); }, { w: 3.2, h: 2.0, name: 'ground station' });
  { const x = cx - 8, z = -9; put(...tent, { x, z, cross: true, scale: 1.3, landmark: true, solid: 2 }); put(...desk, { x: x + 0.5, z: z + 1.6, scale: 1.1 }); mark(x, z, 4); }
  // cones, a windsock, crates
  const cone = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -0.5, 0, 1.0, 0.12); g.fillStyle = ink(c.hivis); D.poly(g, [[-0.38, 0.1], [0.38, 0.1], [0.08, 1.2], [-0.08, 1.2]]); g.fillStyle = ink('#f2efe6', 'print'); D.poly(g, [[-0.26, 0.5], [0.26, 0.5], [0.2, 0.7], [-0.2, 0.7]]); }, { w: 1.1, h: 1.3, name: 'cone' });
  const sock = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#6e6a60'); D.rect(g, -0.06, 0, 0.12, 4); g.fillStyle = ink(c.hivis); D.poly(g, [[0.06, 3.95], [1.9, 3.7], [1.9, 3.35], [0.06, 3.4]]); g.fillStyle = ink('#f2efe6', 'print'); D.rect(g, 0.6, 3.4, 0.35, 0.5); D.rect(g, 1.3, 3.35, 0.35, 0.45); }, { w: 4.0, h: 4.1, name: 'windsock' });
  const crate = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#a9783a'); D.rect(g, -0.7, 0, 1.4, 1.1, 0.05); g.fillStyle = ink('#7a5228'); D.rect(g, -0.7, 0.5, 1.4, 0.1); D.rect(g, -0.7, 0, 0.12, 1.1); D.rect(g, 0.58, 0, 0.12, 1.1); g.fillStyle = ink('#3b2618', 'print'); D.rect(g, -0.3, 0.7, 0.6, 0.18); }, { w: 1.5, h: 1.2, name: 'crate' });
  { const x = cx + 30, z = 3; put(...sock, { x, z, scale: 1.3, sway: 0.6 }); mark(x, z, 1.4); }
  const dress = [
    (x, z) => putNode(bush(x, z, { col: c.leaf, flower: '#f2efe6', flowerB: '#e3b23a' }).node, { height: 2.5, x, z, sway: 0.5 }),
    (x, z) => put(...cone, { x, z }), (x, z) => put(...crate, { x, z }), (x, z) => put(...tuft('#8f9a5a'), { x, z, sway: 0.6 }),
    (x, z) => put(...rock('#a89a80'), { x, z }), (x, z) => put(...flowers(c.leafB, '#f2efe6', '#e3b23a'), { x, z, sway: 0.5 }),
  ];
  fill(2, dress, { trees: (x, z) => T(x, z) });
  putStack(sails(cx + 4, -40, { w: 36, h: 8, col: '#7f8a5a', crest: '#c9c08a' }));
  LIFE.flowers.push([cx + 2, 6], [cx - 14, -2]);
  foreground(2, (x, z) => (rnd() < 0.5 ? T(x, z, 1.9) : putNode(bush(x, z, { col: c.leaf, flower: '#f2efe6', scale: 2 }).node, { height: 5, x, z, scale: 2 })));
}

// ===== W3: STRUCTURA, a construction site on its own blueprint =====
function world3() {
  const c = W[3], cx = CX(3);
  // the tower crane (crossed): lattice mast, jib, counterweight, hook with a beam
  const crane = P2.drawnPiece((g, ink) => { g.fillStyle = ink(c.yellow); D.rect(g, -0.4, 0, 0.8, 13); D.rect(g, -6, 12.6, 13, 0.7); D.poly(g, [[-0.4, 13.3], [0.4, 13.3], [0, 15]]);
    g.fillStyle = ink('#f2e8c8', 'print'); for (let y = 0.6; y < 12.4; y += 1) D.poly(g, [[-0.3, y], [0.3, y + 0.6], [0.3, y + 0.72], [-0.3, y + 0.12]]); for (let x = -5.6; x < 6.6; x += 1) D.poly(g, [[x, 12.7], [x + 0.6, 13.2], [x + 0.72, 13.2], [x + 0.12, 12.7]]);
    g.fillStyle = ink(c.concrete); D.rect(g, -6, 11.3, 1.8, 1.3, 0.1); g.fillStyle = ink('#4a4e52'); D.rect(g, -0.9, 11.7, 1.8, 1.0, 0.1); g.fillStyle = ink('#9fc0d0', 'print'); D.rect(g, -0.6, 11.9, 1.0, 0.6);
    g.fillStyle = ink('#3a3e42'); D.rect(g, 5.3, 8.4, 0.06, 4.2); g.fillStyle = ink(c.red); D.rect(g, 4.0, 7.9, 2.8, 0.5); }, { w: 14.4, h: 15.2, name: 'crane' });
  { const x = cx + 9, z = -15; FX.crane = put(...crane, { x, z, cross: true, yaw: 0.45, landmark: true, solid: 1 }); FX.crane.yaw0 = 0.45; mark(x, z, 3); }
  // SIGNATURE 2: the building the plan schedules, rising floor by floor (each floor lowered into place, then it starts again)
  { const x = cx + 17, z = -12.5, tower = new H.THREE.Group(), floors = [];
    const floorPaint = (k) => (P) => { const { box } = P; base(k % 2 ? c.concrete : sh(c.concrete, 0.06), 0.08)(P);
      P.layer((g) => { g.fillStyle = '#4a4e52'; for (let i = 0; i < 3; i++) g.fillRect(box.x0 + box.w * (0.08 + i * 0.32), box.y0 + box.h * 0.22, box.w * 0.24, box.h * 0.56); }, '#4a4e52', { lip: 0.6 });
      P.layer((g) => g.fillRect(box.x0 - 1, box.y0 + box.h * 0.86, box.w + 2, box.h * 0.14), sh(c.concrete, -0.2), { depth: 0.5 }); shadeIn(P, c.concrete); };
    for (let k = 0; k < 4; k++) { const f = prismFold(rectFoot(7, 6), { h: 1.9, roof: 'flat', paper: H.paper, seed: 701 + k, print: H.cardOpts(x, z, 1, null, RES), paints: { wall: floorPaint(k), roof: lidPaint(k === 3 ? c.yellow : '#a9a296') } });
      f.position.y = k * 1.9; tower.add(f); floors.push(f); }
    FX.tower = { h: putNode(tower, { height: 7.6, x, z, yaw: -0.15, solid: 3.5, landmark: true }), floors, t: 0 }; mark(x, z, 5.5); }
  // the schedule the engine produced: a Gantt board, bars stepping down, the critical path in red
  const gantt = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -2.3, 0, 0.18, 2.2); D.rect(g, 2.12, 0, 0.18, 2.2); g.fillStyle = ink('#f4f1e8'); D.rect(g, -2.6, 1.9, 5.2, 3.2, 0.08);
    label(g, ink, 'SCHEDULE', -1.3, 4.75, 0.3, '#2f5a86');
    const bars = [[0, 1.2, 0], [0.9, 1.4, 1], [1.6, 1.0, 0], [2.1, 1.6, 1], [3.2, 1.3, 1]];
    bars.forEach(([x0, w, crit], i) => { g.fillStyle = ink(crit ? c.red : '#3f6a9a', 'print'); D.rect(g, -2.3 + x0, 4.2 - i * 0.48, w, 0.3, 0.06); });
    g.fillStyle = ink('#c9c2b2', 'print'); for (let i = 1; i < 5; i++) D.rect(g, -2.3 + i * 1.0, 2.0, 0.03, 2.5); }, { w: 5.4, h: 5.3, name: 'gantt' });
  put(...gantt, { x: cx + 11, z: -9.5, yaw: -0.2 }); mark(cx + 11, -9.5, 3);
  // site office (a prism with a sign band), cement mixer, excavator, barriers, beams, sand, cones
  { const x = cx - 6, z = -14; const node = prismFold(rectFoot(5.4, 3), { h: 3, roof: 'flat', paper: H.paper, seed: 711, print: H.cardOpts(x, z, 1, null, RES), paints: { wall: wallPaint('#e9e2cc', { cols: 2, door: c.blue, band: c.yellow, trim: '#4a4e52' }), roof: lidPaint('#9aa0a6') } });
    const hh = putNode(node, { height: 3, x, z, yaw: 0.1, solid: 2.4 }); H.glowing(hh.group); mark(x, z, 3.6); }
  const mixer = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3e42'); D.ell(g, -0.9, 0.3, 0.3, 0.3); D.ell(g, 0.9, 0.3, 0.3, 0.3); g.fillStyle = ink(c.red); D.rect(g, -1.4, 0.45, 2.8, 0.35, 0.08); g.fillStyle = ink(c.yellow); D.poly(g, [[-1.1, 0.9], [0.6, 0.8], [1.3, 1.6], [0.5, 2.5], [-1.0, 2.2]]); g.fillStyle = ink('#b8862a', 'print'); for (const t of [0.2, 0.5, 0.8]) D.poly(g, [[-1.05 + t * 1.6, 0.9], [-0.9 + t * 1.6, 0.9], [-0.5 + t * 1.6, 2.3], [-0.65 + t * 1.6, 2.3]]); }, { w: 3, h: 2.6, name: 'mixer' });
  const digger = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3e42'); D.rect(g, -1.6, 0, 2.8, 0.6, 0.3); g.fillStyle = ink(c.yellow); D.rect(g, -1.4, 0.6, 2.2, 0.9, 0.1); D.rect(g, -1.3, 1.5, 1.2, 1.0, 0.1); D.poly(g, [[0.6, 1.2], [1.0, 1.4], [2.4, 2.6], [2.2, 2.9]]); D.poly(g, [[2.2, 2.6], [2.5, 2.8], [2.9, 1.0], [2.6, 0.9]]); g.fillStyle = ink('#4a4e52'); D.poly(g, [[2.5, 1.2], [3.3, 0.8], [3.2, 0.2], [2.6, 0.6]]); g.fillStyle = ink('#9fc0d0', 'print'); D.rect(g, -1.15, 1.65, 0.9, 0.7); g.fillStyle = ink('#6a6e72', 'print'); for (let i = 0; i < 5; i++) D.ell(g, -1.3 + i * 0.6, 0.3, 0.15, 0.15); }, { w: 6.8, h: 3.1, name: 'excavator' });
  const barrier = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -1.5, 0, 0.15, 1.1); D.rect(g, 1.35, 0, 0.15, 1.1); g.fillStyle = ink('#f2efe6'); D.rect(g, -1.6, 0.6, 3.2, 0.45, 0.06); g.fillStyle = ink(c.red, 'print'); for (let i = 0; i < 4; i++) D.poly(g, [[-1.5 + i * 0.8, 0.6], [-1.1 + i * 0.8, 0.6], [-0.8 + i * 0.8, 1.05], [-1.2 + i * 0.8, 1.05]]); }, { w: 3.3, h: 1.2, name: 'barrier' });
  const beams = P2.drawnPiece((g, ink) => { for (let i = 0; i < 3; i++) { g.fillStyle = ink(i % 2 ? c.steel : sh(c.steel, -0.1)); D.rect(g, -2 + i * 0.1, i * 0.36, 4, 0.4, 0.04); g.fillStyle = ink(sh(c.steel, -0.35), 'print'); D.rect(g, -2 + i * 0.1, i * 0.38 + 0.14, 4, 0.06); } }, { w: 4.4, h: 1.3, name: 'beams' });
  const cone = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -0.5, 0, 1.0, 0.12); g.fillStyle = ink('#e8743a'); D.poly(g, [[-0.38, 0.1], [0.38, 0.1], [0.08, 1.2], [-0.08, 1.2]]); g.fillStyle = ink('#f2efe6', 'print'); D.poly(g, [[-0.26, 0.5], [0.26, 0.5], [0.2, 0.7], [-0.2, 0.7]]); }, { w: 1.1, h: 1.3, name: 'cone' });
  const sand = () => [peak(between(3.5, 4.5), between(1.6, 2.2), 0), (P) => { base('#d9b77a', 0.12)(P); P.marks('dot', { color: '#b8945a', alpha: 0.5, size: 0.04 }); shadeIn(P, '#d9b77a'); }];
  put(...digger, { x: cx + 2, z: -21, yaw: 0.25, scale: 1.25, landmark: true }); mark(cx + 2, -21, 3.4);
  put(...mixer, { x: cx + 2, z: -9, yaw: -0.2, scale: 1.2 }); mark(cx + 2, -9, 2.2);
  put(...beams, { x: cx + 24, z: -6, yaw: -0.3 }); mark(cx + 24, -6, 2.6);
  for (const [dx, dz, yaw] of [[6, -5, 0.1], [19, -3.5, -0.15], [27, -14, 0.5]]) { put(...barrier, { x: cx + dx, z: dz, yaw }); mark(cx + dx, dz, 1.8); }
  const dress = [
    (x, z) => put(...cone, { x, z }), (x, z) => put(...sand(), { x, z, cross: 'quarter', angle: 125 }), (x, z) => put(...rock(c.concrete, between(2, 3)), { x, z }),
    (x, z) => put(...tuft('#9a9a6a', 2.6, 1.6), { x, z, sway: 0.5 }),
    (x, z) => put(...beams, { x, z }),
  ];
  fill(3, dress, { trees: null, density: 0.45 });
  putStack(sails(cx - 8, -40, { w: 30, h: 7, col: '#9a9488', crest: '#d9d2c2' }));   // a far skyline of spoil heaps
  foreground(3, (x, z) => put(...(rnd() < 0.5 ? sand() : rock('#a9a296', 6)), { x, z, scale: 1.7, ...(rnd() < 0.5 ? { cross: 'quarter', angle: 125 } : {}) }));
}

// ===== W4: DOCKCLOCK, a freight yard where trucks wait at the docks =====
function world4() {
  const c = W[4], cx = CX(4);
  const T = (x, z, s = 1) => put(...tree({ crown: pick([c.leaf, '#6a7f4e']), accents: ['#a9b85a', '#e3a53a'], trunk: '#6e4426', fruit: pick(['#e3a53a', null]) }), { x, z, cross: true, sway: 0.6, scale: s });
  // the warehouse: a long flat-roofed prism with a row of roll-up dock doors and a sign band
  { const x = cx + 12, z = -19, w = 20;
    const doors = (P) => { const { box, g } = P; base(c.wall, 0.08)(P); P.marks('panel', { color: sh(c.wall, -0.2), alpha: 0.35, size: 0.22 });
      P.layer((gg) => gg.fillRect(box.x0 - 1, box.y0 + box.h * 0.86, box.w + 2, box.h * 0.14), c.blue, { depth: 0.6 });
      const n = Math.max(1, Math.round(box.w / 3.6)), dw = box.w / n;
      P.layer((gg) => { for (let i = 0; i < n; i++) gg.fillRect(box.x0 + dw * (i + 0.18), box.y0, dw * 0.64, box.h * 0.58); }, '#4a4e52', { lip: 0.7 });
      P.layer((gg) => { for (let i = 0; i < n; i++) gg.fillRect(box.x0 + dw * (i + 0.22), box.y0 + box.h * 0.2, dw * 0.56, box.h * 0.36); }, '#c9c2b2', { depth: 0.6 });
      P.draw(() => { g.fillStyle = rgba('#8a857a', 0.7); for (let i = 0; i < n; i++) for (let k = 0; k < 5; k++) g.fillRect(box.x0 + dw * (i + 0.22), box.y0 + box.h * (0.24 + k * 0.065), dw * 0.56, box.h * 0.012); g.fillStyle = c.amber; for (let i = 0; i < n; i++) g.fillRect(box.x0 + dw * (i + 0.44), box.y0 + box.h * 0.66, dw * 0.12, box.h * 0.06); });
      P.glow((gg) => { for (let i = 0; i < n; i++) gg.fillRect(box.x0 + dw * (i + 0.44), box.y0 + box.h * 0.66, dw * 0.12, box.h * 0.06); });
      shadeIn(P, c.wall); };
    const node = prismFold(rectFoot(w, 7), { h: 6.4, roof: 'flat', paper: H.paper, seed: 801, print: H.cardOpts(x, z, 1, null, RES), paints: { wall: doors, roof: lidPaint('#9a978e') } });
    const hh = putNode(node, { height: 6.4, x, z, yaw: -0.06, solid: 4, landmark: true }); H.glowing(hh.group); for (let k = -1; k <= 1; k++) mark(x + k * 7, z, 5.5); }
  // semi trucks backed onto the docks: a cab and a trailer seen from the side
  const truck = (cab, trailer) => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3e42'); for (const x of [-3.4, -2.5, 1.6, 2.6, 3.4]) D.ell(g, x, 0.42, 0.42, 0.42);
    g.fillStyle = ink(trailer); D.rect(g, -4.2, 0.7, 6.0, 2.9, 0.08); g.fillStyle = ink(sh(trailer, -0.18), 'print'); for (let i = 1; i < 8; i++) D.rect(g, -4.2 + i * 0.75, 0.8, 0.06, 2.7);
    g.fillStyle = ink('#4a4e52'); D.rect(g, 1.6, 0.55, 2.6, 0.3, 0.05); g.fillStyle = ink(cab); D.poly(g, [[2.0, 0.7], [4.3, 0.7], [4.3, 2.1], [3.8, 3.0], [2.0, 3.0]]); g.fillStyle = ink('#9fc0d0', 'print'); D.poly(g, [[3.1, 2.1], [4.1, 2.1], [3.7, 2.8], [3.1, 2.8]]);
    g.fillStyle = ink('#f2efe6', 'print'); D.rect(g, 2.2, 1.0, 1.6, 0.12); g.fillStyle = ink('#6a6e72', 'print'); for (const x of [-3.4, -2.5, 1.6, 2.6, 3.4]) D.ell(g, x, 0.42, 0.16, 0.16); }, { w: 8.9, h: 3.7, name: 'truck' });
  FX.trucks = [];
  [[cx + 4, -12.5, c.cabs[0], '#e9e2cc', 0.0, true, 0], [cx + 15, -12.2, c.cabs[1], c.blue, 0.05, false, 0.9], [cx - 8, -6, c.cabs[2], '#d9a441', -0.35, false, 1.8]].forEach(([x, z, cab, tr, yaw, lm, lag]) => {
    const h = put(...truck(cab, tr), { x, z, yaw, landmark: lm, solid: 2.5 }); mark(x, z, 4.6); FX.trucks.push({ h, x, z, yaw, lag }); });
  // SIGNATURE: the dock clock, a face on a post with two hands that really turn (the wait being measured)
  { const clock = new H.THREE.Group();
    const face = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -0.14, 0, 0.28, 3.6); g.fillStyle = ink(c.blue); D.ell(g, 0, 4.6, 1.45, 1.45); g.fillStyle = ink('#f4ecd8'); D.ell(g, 0, 4.6, 1.18, 1.18);
      g.fillStyle = ink('#3b2618', 'print'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; D.ell(g, Math.sin(a) * 0.98, 4.6 + Math.cos(a) * 0.98, i % 3 ? 0.05 : 0.09, i % 3 ? 0.05 : 0.09); }
      g.fillStyle = ink(c.red, 'print'); D.ell(g, 0, 4.6, 0.08, 0.08); }, { w: 3.1, h: 6.2, name: 'dock clock' });
    const handPiece = (L, w, col, name) => P2.drawnPiece((g, ink) => { g.fillStyle = ink(col); D.rect(g, -w / 2, 0, w, L + 0.15, w / 2); }, { w: w + 0.1, h: L + 0.3, name });
    clock.add(part(face, 1301));
    const mk = (L, w, col, z, seed) => { const pv = new H.THREE.Group(); pv.position.set(0, 4.6, z); clock.add(pv); const m = part(handPiece(L, w, col, 'hand'), seed, { folds: [] }); m.position.y = -0.15; pv.add(m); return pv; };
    const hourH = mk(0.62, 0.16, '#3b2618', 0.08, 1302), minH = mk(0.92, 0.1, c.red, 0.15, 1303);
    clock.scale.setScalar(1.2);
    const x = cx - 2, z = -15; FX.clock = { h: putNode(clock, { height: 7.4, x, z, yaw: 0.05, landmark: true, solid: 0.6 }), hourH, minH }; mark(x, z, 2.2); }
  // the wait, as the yard sees it: a board with the detention clock, and the driver waiting by his cab
  const board = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -1.8, 0, 0.16, 2.0); D.rect(g, 1.64, 0, 0.16, 2.0); g.fillStyle = ink('#2e3236'); D.rect(g, -2.1, 1.8, 4.2, 2.3, 0.1);
    label(g, ink, 'DOCK 2 · WAITING', 0, 3.7, 0.26, '#e3a53a'); label(g, ink, '2h 14m', 0, 2.95, 0.62, '#f4ecd8'); label(g, ink, 'hold placed ✓', 0, 2.2, 0.24, '#5fb07a', 600); }, { w: 4.4, h: 4.2, name: 'wait board' });
  { const x = cx + 19, z = -6; put(...board, { x, z, yaw: -0.25, scale: 1.15, landmark: true }); mark(x, z, 2.6); }
  const driver = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3d4a5a'); D.rect(g, -0.32, 0, 0.26, 1.3, 0.1); D.rect(g, 0.06, 0, 0.26, 1.3, 0.1); g.fillStyle = ink('#5f7f46'); D.rect(g, -0.45, 1.2, 0.9, 1.3, 0.25); g.fillStyle = ink('#5f7f46'); D.rect(g, 0.3, 1.9, 0.5, 0.22, 0.1);
    g.fillStyle = ink('#2e3236'); D.rect(g, 0.62, 1.9, 0.22, 0.36, 0.05); g.fillStyle = ink('#c99a6a'); D.ell(g, 0, 2.72, 0.32, 0.34); g.fillStyle = ink('#e3a53a'); D.poly(g, [[-0.4, 2.9], [0.4, 2.9], [0.5, 2.8], [0.3, 3.2], [-0.3, 3.2]]); }, { w: 2.0, h: 3.4, name: 'driver' });
  { const x = cx + 9.5, z = -10; put(...driver, { x, z, yaw: 0.1, scale: 1.1 }); mark(x, z, 1.2); }
  // shipping containers: folded boxes in three paints, ribbed
  const ribbed = (col) => (P) => { base(col, 0.08)(P); P.marks('stripe', { color: sh(col, -0.22), alpha: 0.5, size: 0.06 }); P.layer((g) => { const { box } = P; g.fillRect(box.x0 - 1, box.y1 - box.h * 0.1, box.w + 2, box.h * 0.1); g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.08); }, sh(col, -0.25), { depth: 0.5 }); shadeIn(P, col); };
  [[cx + 26, -6, 0.5, c.boxes[0]], [cx + 28, -1, 0.4, c.boxes[1]], [cx - 16, -15, -0.2, c.boxes[2]], [cx - 20, -10, -0.1, c.boxes[0]]].forEach(([x, z, yaw, col], k) => {
    const node = prismFold(rectFoot(6, 2.5), { h: 2.6, roof: 'flat', paper: H.paper, seed: 820 + k, print: H.cardOpts(x, z, 1, null, RES), paints: { wall: ribbed(col), roof: ribbed(sh(col, 0.05)) } });
    putNode(node, { height: 2.6, x, z, yaw, solid: 2.4 }); mark(x, z, 3.8); });
  // the gate booth and its barrier, a forklift, pallets, a yard lamp
  { const x = cx - 22, z = trailZ(cx - 22) - 3.4; const node = prismFold(rectFoot(2.6, 2.2), { h: 2.8, roof: 'flat', paper: H.paper, seed: 840, print: H.cardOpts(x, z, 1, null, RES), paints: { wall: wallPaint('#e9e2cc', { cols: 1, trim: '#4a4e52', band: c.blue }), roof: lidPaint('#9a978e') } });
    const hh = putNode(node, { height: 2.8, x, z, yaw: 0.2, solid: 1.4 }); H.glowing(hh.group); mark(x, z, 2.6); }
  const barrier = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -2.6, 0, 0.4, 1.3, 0.06); g.fillStyle = ink('#f2efe6'); D.rect(g, -2.4, 1.0, 5, 0.22, 0.1); g.fillStyle = ink(c.red, 'print'); for (let i = 0; i < 5; i++) D.rect(g, -2.0 + i * 0.9, 1.0, 0.45, 0.22); }, { w: 5.4, h: 1.4, name: 'gate arm' });
  put(...barrier, { x: cx - 19.5, z: trailZ(cx - 19.5) - 1.6, yaw: 0.1 }); mark(cx - 19.5, trailZ(cx - 19.5) - 1.6, 2);
  const forklift = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3e42'); D.ell(g, -0.6, 0.35, 0.35, 0.35); D.ell(g, 0.7, 0.3, 0.3, 0.3); g.fillStyle = ink(c.amber); D.rect(g, -1.0, 0.45, 1.9, 0.9, 0.1); D.poly(g, [[-0.9, 1.35], [0.4, 1.35], [0.3, 2.4], [-0.8, 2.4]]); g.fillStyle = ink('#4a4e52'); D.rect(g, 0.95, 0.1, 0.12, 2.6); D.rect(g, 1.05, 0.1, 0.8, 0.1); g.fillStyle = ink('#9fc0d0', 'print'); D.rect(g, -0.7, 1.5, 0.8, 0.7); }, { w: 2.2, h: 2.8, name: 'forklift' });
  const pallet = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#b8863a'); D.rect(g, -0.9, 0, 1.8, 0.25, 0.03); g.fillStyle = ink('#c9a96a'); D.rect(g, -0.85, 0.25, 1.7, 0.9, 0.06); g.fillStyle = ink('#8a6a3a', 'print'); D.rect(g, -0.85, 0.65, 1.7, 0.08); g.fillStyle = ink(c.red, 'print'); D.rect(g, -0.3, 0.8, 0.6, 0.18); }, { w: 1.9, h: 1.2, name: 'pallet' });
  const yardLamp = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -0.1, 0, 0.2, 5.2); D.rect(g, -0.1, 5.0, 1.3, 0.16); g.fillStyle = ink('#ffd27a'); D.rect(g, 0.7, 4.75, 0.6, 0.28, 0.05); }, { w: 2.8, h: 5.3, name: 'yard lamp' });
  put(...forklift, { x: cx + 9, z: -8, yaw: -0.2, scale: 1.2 }); mark(cx + 9, -8, 1.8);
  for (const [dx, dz] of [[20, -8], [-4, -9]]) { put(...pallet, { x: cx + dx, z: dz, yaw: (rnd() - 0.5) * 0.4 }); mark(cx + dx, dz, 1.4); }
  for (const dx of [-12, 24]) { const x = cx + dx, z = -14; const h = put(...yardLamp, { x, z }); H.glowing(h.group); H.lamp(x + 1, 5, z, 0.8, 10); mark(x, z, 1); }
  const cone = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#4a4e52'); D.rect(g, -0.5, 0, 1.0, 0.12); g.fillStyle = ink('#e8743a'); D.poly(g, [[-0.38, 0.1], [0.38, 0.1], [0.08, 1.2], [-0.08, 1.2]]); g.fillStyle = ink('#f2efe6', 'print'); D.poly(g, [[-0.26, 0.5], [0.26, 0.5], [0.2, 0.7], [-0.2, 0.7]]); }, { w: 1.1, h: 1.3, name: 'cone' });
  const dress = [
    (x, z) => putNode(bush(x, z, { col: c.leaf, flower: '#e3a53a', flowerB: '#f2efe6' }).node, { height: 2.5, x, z, sway: 0.5 }),
    (x, z) => put(...tuft('#8f9a5a'), { x, z, sway: 0.6 }), (x, z) => put(...rock('#a09a8c'), { x, z }),
    (x, z) => put(...pallet, { x, z }), (x, z) => put(...cone, { x, z }),
    (x, z) => put(...flowers('#6f8a4a', '#e3a53a', '#f2efe6'), { x, z, sway: 0.5 }),
  ];
  fill(4, dress, { trees: (x, z) => T(x, z), density: 0.5 });
  putStack(sails(cx + 6, -42, { w: 34, h: 8, col: '#7f8a6a', crest: '#c9c0a0' }));
  foreground(4, (x, z) => (rnd() < 0.5 ? T(x, z, 1.9) : putNode(bush(x, z, { col: c.leaf, flower: '#e3a53a', scale: 2 }).node, { height: 5, x, z, scale: 2 })));
}

// ===== W5: CONTACT, the post office at dusk =====
function world5() {
  const c = W[5], cx = CX(5);
  const T = (x, z, s = 1) => put(...tree({ crown: pick([c.leaf, '#6a7f4e']), accents: ['#a9b85a', '#e3a53a'], trunk: '#6e4426', fruit: pick(['#ffc45a', null]) }), { x, z, cross: true, sway: 0.6, scale: s });
  // the post office: a gabled box, a sign band, lit windows
  { const x = cx + 12, z = -11; const node = boxFold({ w: 7.5, d: 5, wallH: 4.4, roofH: 2.8, paper: H.paper, seed: 901, print: H.cardOpts(x, z, 1, null, RES),
    paints: { front: wallPaint(c.wall, { rows: 1, cols: 3, door: c.post, band: sh(c.wall, -0.2), trim: '#5a3a2a', sign: c.post }), gable: wallPaint(c.wall, { cols: 1, trim: '#5a3a2a' }), roof: roofPaint(c.roof, 'scale') } });
    const hh = putNode(node, { height: 7.2, x, z, yaw: -0.2, solid: 3.6, landmark: true }); H.glowing(hh.group); mark(x, z, 5.6); H.lamp(x, 2.5, z + 3.4, 1.2, 12); }
  // the red post box (a round prism with a dome cap) by the trail
  { const x = cx + 4, z = trailZ(cx + 4) - 2.6;
    const node = prismFold(P2.shape.ngon(10, 0.75), { h: 2.6, roof: 'pyramid', roofH: 0.6, center: true, paper: H.paper, seed: 911, print: H.cardOpts(x, z, 1, null, RES),
      paints: { wall: (P) => { const { box } = P; base(c.post, 0.1)(P); P.layer((g) => g.fillRect(box.x0 - 1, box.y0 + box.h * 0.62, box.w + 2, box.h * 0.08), '#2e1608'); P.layer((g) => g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.1), sh(c.post, -0.3)); P.marks('rivet', { color: sh(c.post, -0.3), alpha: 0.5, size: 0.2, region: { ...box, y0: box.y0 + box.h * 0.8 } }); shadeIn(P, c.post); }, roof: roofPaint(sh(c.post, -0.1), 'scallop') } });
    putNode(node, { height: 3.2, x, z, solid: 1, landmark: true }); mark(x, z, 2); }
  // street lamps (lit at dusk), a bench, a notice board, letters in a crate
  const lamp = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3b2a22'); D.rect(g, -0.08, 0, 0.16, 3.4); D.rect(g, -0.3, 0, 0.6, 0.18); D.poly(g, [[-0.35, 3.9], [0, 4.25], [0.35, 3.9]]); g.fillStyle = ink(c.lamp); D.rect(g, -0.25, 3.3, 0.5, 0.6, 0.05); }, { w: 0.8, h: 4.3, name: 'lamp' });
  for (const [dx, dz] of [[-6, 0], [8, -3], [22, -5], [-18, -8]]) { const x = cx + dx, z = trailZ(x) + (dz ? -2 : 2); const h = put(...lamp, { x, z, scale: 1.25 }); H.glowing(h.group); H.lamp(x, 4.4, z + 0.2, 0.8, 9); mark(x, z, 1); }
  const bench = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3b2a22'); D.rect(g, -1.2, 0, 0.12, 1.45); D.rect(g, 1.08, 0, 0.12, 1.45); g.fillStyle = ink('#a8683a'); D.rect(g, -1.3, 0.55, 2.6, 0.18, 0.04); D.rect(g, -1.3, 0.95, 2.6, 0.16, 0.04); D.rect(g, -1.3, 1.25, 2.6, 0.16, 0.04); }, { w: 2.8, h: 1.5, name: 'bench' });
  const board = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#6e4426'); D.rect(g, -1.3, 0, 0.14, 2.6); D.rect(g, 1.16, 0, 0.14, 2.6); D.rect(g, -1.5, 1.1, 3.0, 1.9, 0.08); g.fillStyle = ink('#efe3c6'); D.rect(g, -1.3, 1.3, 1.2, 0.8, 0.03); D.rect(g, 0.0, 1.6, 1.2, 1.1, 0.03); g.fillStyle = ink('#e3a53a'); D.rect(g, -1.1, 2.2, 0.9, 0.6, 0.03); g.fillStyle = ink('#3b2618', 'print'); for (let i = 0; i < 3; i++) D.rect(g, -1.2, 1.45 + i * 0.2, 1.0, 0.06); for (let i = 0; i < 4; i++) D.rect(g, 0.1, 1.75 + i * 0.22, 1.0, 0.06); }, { w: 3.2, h: 3.1, name: 'notice board' });
  const sacks = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c9b28a'); D.ell(g, -0.5, 0.55, 0.6, 0.55); D.ell(g, 0.5, 0.5, 0.55, 0.5); D.ell(g, 0, 0.95, 0.55, 0.5); g.fillStyle = ink('#b9563a', 'print'); D.rect(g, -0.2, 0.85, 0.4, 0.14); g.fillStyle = ink('#efe3c6'); D.rect(g, 0.4, 0.4, 0.5, 0.35, 0.03); }, { w: 2.3, h: 1.6, name: 'mail sacks' });
  put(...bench, { x: cx - 2, z: trailZ(cx - 2) - 2.4, yaw: 0.2, scale: 1.2 }); mark(cx - 2, trailZ(cx - 2) - 2.4, 2);
  put(...board, { x: cx + 4, z: -11, yaw: 0.15, scale: 1.2 }); mark(cx + 4, -11, 2);
  put(...sacks, { x: cx + 8, z: -10, yaw: -0.1, scale: 1.1 }); mark(cx + 8, -10, 1.6);
  // houses round the plaza (flat-roofed, lit)
  [[cx - 6, -18, 5, 4, 5.6, '#e6c8a0'], [cx + 24, -16, 5, 4, 6.4, '#d9b8b0'], [cx - 16, -14, 4.6, 4, 4.8, '#c9c0a0']].forEach(([x, z, w, d, h, wall], k) => {
    const node = prismFold(rectFoot(w, d), { h, roof: 'flat', paper: H.paper, seed: 920 + k, print: H.cardOpts(x, z, 1, null, RES), paints: { wall: wallPaint(wall, { rows: h > 5.5 ? 2 : 1, cols: 2, trim: '#5a3a2a', band: sh(wall, -0.2) }), roof: lidPaint(sh(wall, -0.15)) } });
    const hh = putNode(node, { height: h, x, z, yaw: 0.1, solid: 2.4 }); H.glowing(hh.group); mark(x, z, 3.6); });
  const dress = [
    (x, z) => putNode(bush(x, z, { col: c.leaf, flower: '#e3a53a', flowerB: '#c8452d' }).node, { height: 2.5, x, z, sway: 0.5 }),
    (x, z) => put(...flowers('#6a7f52', '#ffc45a', '#c9a3c4'), { x, z, sway: 0.5 }), (x, z) => put(...rock('#a89a80'), { x, z }),
    (x, z) => put(...tuft('#7d8a5a'), { x, z, sway: 0.6 }),
  ];
  fill(5, dress, { trees: (x, z) => T(x, z), density: 0.5 });
  putStack(sails(cx + 4, -40, { w: 36, h: 8, col: '#6f6a7a', crest: '#b9a8b0' }));
  foreground(5, (x, z) => (rnd() < 0.5 ? T(x, z, 1.9) : putNode(bush(x, z, { col: c.leaf, flower: '#ffc45a', scale: 2 }).node, { height: 5, x, z, scale: 2 })));
}

const builders = [world0, world1, world2, world3, world4, world5];
const QS = new URLSearchParams(location.search), ONLY = QS.get('only');   // ?only=2 builds one world (fast iteration)
const buildOne = (i) => { if (ZONES[i].built || (ONLY !== null && Number(ONLY) !== i)) return; ZI = i; rnd = P2.rng(1000 + i * 77); const t0 = performance.now(); builders[i](); ZONES[i].built = true; if (QS.has('debug')) console.log('built world', i, Math.round(performance.now() - t0), 'ms', ZONES[i].hinges.length, 'pieces'); };
// first paint fast: the first two worlds before the page shows, the rest one per idle slice afterwards (a capture,
// ?p=, builds everything first so every frame is deterministic)
const SYNC = ONLY !== null || QS.has('p');
for (let i = 0; i < N; i++) if (SYNC) buildOne(i);
export { buildOne };
// the preloader builds every world before the page opens, one per task so the loader can paint between them
export function buildRest(done, progress) {
  const next = ZONES.findIndex((z) => !z.built && (ONLY === null || Number(ONLY) === ZONES.indexOf(z)));
  if (next < 0) return done?.();
  progress?.(next, 'start');
  setTimeout(() => { buildOne(next); progress?.(next, 'done'); setTimeout(() => buildRest(done, progress), 16); }, 16);
}
// upload every printed sheet to the GPU now, so the first look at a far world never stalls on texture uploads
export function prewarm() {
  const seen = new Set();
  H.scene.traverse((o) => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of ms) for (const k of ['map', 'emissiveMap', 'normalMap', 'alphaMap']) { const t = m && m[k]; if (t && !seen.has(t)) { seen.add(t); try { H.renderer.initTexture(t); } catch (e) { /* uploads on first view instead */ } } } });
  try { H.renderer.compile(H.scene, H.camera); } catch (e) { /* compiles on first view instead */ }
  return seen.size;
}

// ---- 4. life: birds and cloud shadows everywhere; each world's own on top, shown only near it -----------------
export const lives = [];
{
  const all = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 41, wind: [0.94, 0.34] });
  all.flock({ size: 5, height: 3.6, colors: ['#f6f1e6', '#e9e2d4'], every: 14 });
  all.cloudShadows({ count: 4 });
  lives.push({ life: all, zone: -1 });
  const snow = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 43, wind: [0.6, 0.2] });
  snow.fallers({ count: 90, cut: 'flake', colors: ['#f6f6f2', '#e8eef2'], size: [0.12, 0.2], land: 6 });
  lives.push({ life: snow, zone: 1 });
  const fly0 = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 47 });
  fly0.flyers({ count: 8, colors: ['#fff6e0', '#e3a53a', '#c9a3c4'], anchors: LIFE.flowers.filter(([x]) => Math.abs(x - CX(0)) < 40), roam: 1.4 });
  fly0.puffs({ at: LIFE.chimneys.filter(([x]) => Math.abs(x - CX(0)) < 40), perEmitter: 3, life: 4, rise: 0.4, size: [0.15, 0.3], colors: ['#f3e8d2', '#ece0c8'] });
  lives.push({ life: fly0, zone: 0 });
  const smoke1 = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 49 });
  smoke1.puffs({ at: LIFE.chimneys.filter(([x]) => Math.abs(x - CX(1)) < 40), perEmitter: 3, life: 4.5, rise: 0.45, size: [0.2, 0.4], colors: ['#eef0ec', '#e0e4e2'] });
  lives.push({ life: smoke1, zone: 1 });
  const dust = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 53 });
  dust.motes({ count: 40, colors: ['#e9dcc0', '#d9c8a0'] });
  lives.push({ life: dust, zone: 3 });
  const fly4 = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 59 });
  fly4.motes({ count: 30, colors: ['#e2ddd0', '#c9c2b2'] });
  fly4.flock({ size: 4, height: 3.2, colors: ['#e9e2d4', '#d8d2c4'], every: 9 });
  lives.push({ life: fly4, zone: 4 });
  const fire = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 61 });
  fire.flyers({ count: 14, glow: 1, colors: ['#ffd27a'], size: 0.12, roam: 3, anchors: [[CX(5) - 4, 2], [CX(5) + 8, -6], [CX(5) - 12, -4], [CX(5) + 20, 0]], day: 1, night: 1 });
  fire.flock({ size: 3, height: 4.2, colors: ['#f4ead6', '#efe0c2'], cut: [[0, 0.16], [1, 0.02], [0.9, -0.02], [0, -0.06]], flap: 0.6, wing: 0.55, every: 5, cross: 11, gap: 1.8, night: 1 });
  lives.push({ life: fire, zone: 5 });
}
// drones hover over their pads once the field has risen (the shadow on the pad gives the height away)
{ let lift = 0; H.onStep((t, dt) => { lift += ((ZONES[2].open ? 1 : 0) - lift) * Math.min(1, dt * 1.2);
  for (const d of LIFE.drones) d.h.group.position.y = (d.y0 ??= d.h.group.position.y) + lift * (d.base + Math.sin(t * 1.4 + d.k * 2.1) * 0.25 * (d.base ? 1 : 0)); });
  H.onRestart(() => { lift = 0; }); }
// the signature pieces move on the harness clock (so every capture repeats): each runs while its world stands
{ let rideT = 0, drive = 0; const LETTERS = [[0, 1, 1, 1, 1], [1, 0, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 0, 0, 0], [1, 0, 1, 1, 1], [0, 0, 0, 1, 1], [1, 1, 1, 1, 1]];
  const up = (i, f) => ZONES[i].open && f && f.h ? f.h.p > 0.85 : false;
  H.onStep((t, dt) => {
    const R = FX.rider; if (R && up(0, R)) { rideT += dt; const x = R.x0 + ((rideT * 3.1) % R.span), z = trailZ(x) + 0.7, s = trailZ(x + 0.5) - trailZ(x - 0.5);
      R.y0 ??= R.h.group.position.y; R.h.group.position.set(x, R.y0 + Math.abs(Math.sin(rideT * 9)) * 0.035, z); R.h.group.rotation.y = -Math.atan(s); }
    if (FX.sat && ZONES[1].open) FX.sat.group.rotation.y = Math.sin(t * 0.22) * 0.7;
    const Hd = FX.hand; if (Hd && up(2, Hd)) { Hd.t += dt; const L = LETTERS[Math.floor(Hd.t / 1.4) % LETTERS.length];
      Hd.fingers.forEach((pv, k) => { Hd.bend[k] += (L[k] - Hd.bend[k]) * Math.min(1, dt * 7); pv.rotation.x = Hd.bend[k] * (k ? 1.45 : 1.0); }); }
    if (FX.crane && ZONES[3].open) FX.crane.group.rotation.y = FX.crane.yaw0 + 0.6 * Math.sin(t * 0.13);
    if (FX.siren && ZONES[1].open) { const m = FX.siren.pivot.children[0]; m.userData.setGlow?.(0.2 + 2.2 * (Math.sin(t * 5) > 0.2 ? 1 : 0)); }
    const Tw = FX.tower; if (Tw && up(3, Tw)) { Tw.t += dt; const cyc = Tw.t % 9; Tw.floors.forEach((f, k) => { const t0 = 0.4 + k * 1.3, u = Math.min(1, Math.max(0, (cyc - t0) / 0.7)), e = 1 - Math.pow(1 - u, 3);
        f.visible = cyc > t0; f.position.y = k * 1.9 + (1 - e) * 3.2 + Math.sin(Math.min(1, u * 1.4) * Math.PI) * 0.04; }); }
    if (FX.clock) { FX.clock.minH.rotation.z = -t * 0.52; FX.clock.hourH.rotation.z = -t * 0.52 / 12 - 1.1; }
    if (FX.trucks) { drive = ZONES[4].open ? drive + dt : 0;
      for (const T of FX.trucks) { const k = Math.min(1, Math.max(0, (drive - 0.6 - T.lag) / 2.8)), off = -18 * Math.pow(1 - k, 3);
        T.h.group.position.x = T.x + Math.cos(T.yaw) * off; T.h.group.position.z = T.z - Math.sin(T.yaw) * off; } }
  });
  H.onRestart(() => { rideT = 0; drive = 0; if (FX.tower) { FX.tower.t = 0; FX.tower.floors.forEach((f, k) => { f.visible = true; f.position.y = k * 1.9; }); } if (FX.hand) { FX.hand.t = 0; FX.hand.bend.fill(0); FX.hand.fingers.forEach((pv) => { pv.rotation.x = 0; }); } });
}
export { LIFE };
