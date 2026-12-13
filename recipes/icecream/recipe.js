/* Ice cream: pick a cone, cup or bowl; tap flavors to add scoops (strawberry, vanilla, chocolate,
   one to four scoops, any mix); toppings (colored sprinkles, crushed Oreos, chocolate sprinkles,
   gummy bears); then hot fudge, caramel or whipped cream; cherry on top or not; eat. */

addMarkup(`
<div id="sundaeWrap" class="thing" data-tap="sundae" data-glow aria-label="Ice cream">
  <svg id="sundae" viewBox="0 20 240 380">
    <defs>
      <mask id="biteMask" maskUnits="userSpaceOnUse" x="0" y="-40" width="240" height="460">
        <rect x="0" y="-40" width="240" height="460" fill="#ffffff"/><g id="biteHoles" fill="#000000"></g>
      </mask>
    </defs>
    <g id="sundaeBody">
      <g id="sundaeCont"></g>
      <g id="sundaeEat">
        <g id="scoopsG"></g>
        <g id="sundaeTops"></g>
        <g id="sundaeSauce"></g>
        <g id="sundaeCherry"></g>
      </g>
    </g>
  </svg>
</div>
`);
const sundaeWrap = $('#sundaeWrap'), sundaeBody = $('#sundaeBody'), sundaeCont = $('#sundaeCont'), scoopsG = $('#scoopsG');
const sundaeTops = $('#sundaeTops'), sundaeSauce = $('#sundaeSauce'), sundaeCherry = $('#sundaeCherry'), biteHoles = $('#biteHoles'), sundaeEat = $('#sundaeEat');

let sundaeKind = 'cone', sundaeFlavors = [], scoopCount = 0, sundaeBites = 0, sundaeWhip = false, icClipN = 0;

/* ---------- drawing (in the 240 x 400 sundae picture) ---------- */
const FLAVORS = [
  { id: 'strawberry', color: '#ffb3c7', reply: 'Strawberry!' },
  { id: 'vanilla', color: '#fff3d6', reply: 'Vanilla!' },
  { id: 'chocolate', color: '#8a4b2a', reply: 'Chocolate!' }
];
const SCOOP_MAX = 4;
// every scoop sits centered on the cone / cup / bowl (its middle is x = 120)
const scoopPos = i => [120, 262 - i * 58];

function drawContainer(g, kind) {
  g.innerHTML = '';
  if (kind === 'cone') {
    const id = 'icConeClip' + (icClipN++);
    const cp = el('clipPath', { id }, el('defs', {}, g));
    el('path', { d: 'M72,286 L168,286 L120,392 Z' }, cp);
    el('path', { d: 'M72,286 L168,286 L120,392 Z', fill: '#e3a857', stroke: '#3b2a22', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
    const lines = el('g', { 'clip-path': `url(#${id})`, stroke: '#c4863c', 'stroke-width': 3 }, g);
    for (let x = 30; x < 220; x += 16) {
      el('line', { x1: x, y1: 280, x2: x + 110, y2: 400 }, lines);
      el('line', { x1: x + 110, y1: 280, x2: x, y2: 400 }, lines);
    }
    el('rect', { x: 66, y: 276, width: 108, height: 18, rx: 8, fill: '#f0bd6e', stroke: '#3b2a22', 'stroke-width': 3 }, g);
  } else if (kind === 'cup') {
    el('path', { d: 'M62,284 L178,284 L164,388 Q164,394 158,394 L82,394 Q76,394 76,388 Z', fill: '#ff9fc4', stroke: '#3b2a22', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
    el('path', { d: 'M92,288 L98,390 M120,288 L120,392 M148,288 L142,390', stroke: '#ffffff', 'stroke-width': 7, opacity: .7 }, g);
    el('rect', { x: 56, y: 274, width: 128, height: 16, rx: 7, fill: '#ffd1e1', stroke: '#3b2a22', 'stroke-width': 3 }, g);
  } else {
    el('ellipse', { cx: 120, cy: 378, rx: 46, ry: 11, fill: '#dff1fb', stroke: '#3b2a22', 'stroke-width': 3 }, g);
    el('rect', { x: 111, y: 336, width: 18, height: 40, fill: '#dff1fb', stroke: '#3b2a22', 'stroke-width': 3 }, g);
    el('path', { d: 'M46,282 Q50,344 120,348 Q190,344 194,282 Z', fill: '#dff1fb', stroke: '#3b2a22', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
    el('path', { d: 'M64,294 Q70,330 104,338', stroke: '#ffffff', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: .8 }, g);
  }
}
function drawScoop(g, i, flavor) {
  const [cx, cy] = scoopPos(i), s = el('g', {}, g);
  el('path', {
    d: `M${cx - 46},${cy + 8} A46,46 0 1,1 ${cx + 46},${cy + 8} Q${cx + 38},${cy + 24} ${cx + 26},${cy + 18} Q${cx + 14},${cy + 30} ${cx},${cy + 20} Q${cx - 14},${cy + 30} ${cx - 26},${cy + 18} Q${cx - 38},${cy + 24} ${cx - 46},${cy + 8} Z`,
    fill: flavor.color, stroke: '#3b2a22', 'stroke-width': 3, 'stroke-linejoin': 'round'
  }, s);
  if (flavor.id === 'strawberry') [[-18, -14], [10, -24], [22, 0], [-4, 6], [-26, 4]].forEach(([x, y]) => el('ellipse', { cx: cx + x, cy: cy + y, rx: 4, ry: 2.6, fill: '#e05a7a' }, s));
  else if (flavor.id === 'vanilla') [[-16, -16], [8, -22], [20, -4], [-4, 4], [-24, 2], [12, 10]].forEach(([x, y]) => el('circle', { cx: cx + x, cy: cy + y, r: 1.6, fill: '#7a5a3a' }, s));
  else el('path', { d: `M${cx - 24},${cy - 12} Q${cx - 10},${cy - 30} ${cx + 12},${cy - 26}`, stroke: '#a8643c', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, s);
  el('ellipse', { cx: cx - 18, cy: cy - 22, rx: 11, ry: 6, fill: '#ffffff', opacity: .35, transform: `rotate(-30 ${cx - 18} ${cy - 22})` }, s);
  return s;
}
function topScoop() { return scoopPos(Math.max(0, scoopCount - 1)); }
// A spot for one topping piece. Pieces take turns between the scoops so every scoop gets an even
// share, and each lands on a part of its scoop you can see: not under the scoop above it, and above
// the drippy bottom edge.
let spotTurn = 0;
function scoopSpot() {
  const n = Math.max(1, scoopCount), i = spotTurn++ % n;
  const [cx, cy] = scoopPos(i);
  for (let tries = 0; tries < 40; tries++) {
    const a = R(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 38;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (y > cy + 12) continue;                                   // above the drips
    if (i < n - 1 && Math.hypot(x - cx, y - (cy - 58)) < 52) continue;  // not hidden by the scoop above
    return [x, y];
  }
  return [cx + (spotTurn % 2 ? -32 : 32), cy];                   // fallback: a shoulder of the scoop
}
const GUMMY = ['#ff4f5e', '#43b77a', '#ffd23f', '#ff8a3c', '#9b5de5'];
function addSundaeTopping(id) {
  const g = el('g', {}, sundaeTops);
  if (id === 'sprinkles' || id === 'chocsprinkles') {
    for (let i = 0; i < 10; i++) {
      const [x, y] = scoopSpot();
      el('rect', { x: x - 4, y: y - 1.5, width: 8, height: 3, rx: 1.5, fill: id === 'sprinkles' ? pick(COLORS) : pick(['#4a2512', '#6b3a1f', '#3a1c0e']), transform: `rotate(${R(0, 180)} ${x} ${y})` }, g);
    }
  } else if (id === 'oreos') {
    for (let i = 0; i < 9; i++) {
      const [x, y] = scoopSpot(), s = R(2.5, 5);
      el('polygon', { points: `${x - s},${y} ${x},${y - s} ${x + s * 1.2},${y - s * .3} ${x + s * .4},${y + s}`, fill: Math.random() < .25 ? '#f4efe6' : '#2a2321' }, g);
    }
  } else {
    for (let i = 0; i < 3; i++) {
      const [x, y] = scoopSpot(), c = pick(GUMMY);
      const b = el('g', { transform: `translate(${x} ${y}) rotate(${R(-30, 30)})`, opacity: .92 }, g);
      el('ellipse', { cx: 0, cy: 4, rx: 5.5, ry: 6.5, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
      el('circle', { cx: 0, cy: -5, r: 4.5, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
      el('circle', { cx: -3.4, cy: -8.6, r: 2, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
      el('circle', { cx: 3.4, cy: -8.6, r: 2, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
    }
  }
  g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
  g.animate([{ transform: 'translateY(-30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300 });
}
// Sauces can be stacked: each has its own layer, always in this order (hot fudge, then caramel,
// then whipped cream on top), so adding them in any order still looks right.
const SAUCE_LAYERS = ['fudge', 'caramel', 'whip'];
function sauceLayer(id) {
  let g = sundaeSauce.querySelector('.sauce-' + id);
  if (!g || !g.parentNode) {
    sundaeSauce.innerHTML = '';
    SAUCE_LAYERS.forEach(k => el('g', { class: 'sauce-' + k }, sundaeSauce));
    g = sundaeSauce.querySelector('.sauce-' + id);
  }
  return g;
}
function addSauce(id) {
  const [cx, cy] = topScoop(), layer = sauceLayer(id), g = el('g', {}, layer);
  if (id === 'whip') {
    sundaeWhip = true;
    const w = { fill: '#ffffff', stroke: '#d9d4cc', 'stroke-width': 2 };
    el('ellipse', { cx, cy: cy - 44, rx: 34, ry: 12, ...w }, g);
    el('ellipse', { cx, cy: cy - 55, rx: 26, ry: 11, ...w }, g);
    el('ellipse', { cx, cy: cy - 65, rx: 17, ry: 9, ...w }, g);
    el('path', { d: `M${cx - 8},${cy - 70} Q${cx},${cy - 88} ${cx + 6},${cy - 72} Z`, ...w }, g);
  } else {
    // caramel sits a little smaller and drips in different places, so with fudge both show
    const fudge = id === 'fudge', c = fudge ? '#4a2412' : '#d68a2c', rx = fudge ? 42 : 36;
    el('path', { d: `M${cx - rx},${cy - 8} A${rx + 2},${rx + 2} 0 0,1 ${cx + rx},${cy - 8} Q${cx},${cy + 2} ${cx - rx},${cy - 8} Z`, fill: c }, g);
    (fudge ? [[-32, 14], [-12, 26], [10, 18], [28, 30]] : [[-24, 22], [-2, 32], [20, 16], [34, 24]])
      .forEach(([x, h]) => el('rect', { x: cx + x - 4, y: cy - 12, width: 8, height: h, rx: 4, fill: c }, g));
    el('path', { d: `M${cx - 24},${cy - 30} Q${cx - 8},${cy - 40} ${cx + 10},${cy - 36}`, stroke: '#ffffff', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: .35 }, g);
  }
  g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center top';
  g.animate([{ transform: 'scaleY(0)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 450, easing: 'ease-out' });
}
function addCherry() {
  const [cx, cy] = topScoop(), y = cy - (sundaeWhip ? 84 : 52);
  const g = el('g', {}, sundaeCherry);
  el('path', { d: `M${cx + 2},${y - 9} Q${cx + 6},${y - 26} ${cx + 16},${y - 30}`, stroke: '#5a8a2a', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('circle', { cx, cy: y, r: 11, fill: '#d81e3a', stroke: '#3b2a22', 'stroke-width': 2.5 }, g);
  el('circle', { cx: cx - 4, cy: y - 4, r: 3, fill: '#ffffff', opacity: .6 }, g);
  g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
  g.animate([{ transform: 'translateY(-60px)', opacity: 0 }, { transform: 'translateY(4px)', opacity: 1, offset: .8 }, { transform: 'none' }], { duration: 450, easing: 'ease-in' });
}

/* ---------- button pictures (100 x 100) ---------- */
// Zoomed in so the container and its scoop fill the picture box like the other foods.
function containerArt(kind) {
  const s = svgBox('0 0 120 100'), g = el('g', { transform: 'translate(60 3) scale(.52) translate(-120 -214)' }, s);
  drawContainer(g, kind);
  drawScoop(g, 0, kind === 'cone' ? FLAVORS[0] : kind === 'cup' ? FLAVORS[1] : FLAVORS[2]);
  return s;
}
// Start-screen picture: a cone with two scoops, sprinkles and a cherry, filling the box top to bottom.
function menuArt() {
  const s = svgBox('0 0 120 100'), g = el('g', { transform: 'translate(60 1) scale(.36) translate(-120 -118)' }, s);
  drawContainer(g, 'cone');
  drawScoop(g, 0, FLAVORS[0]);
  drawScoop(g, 1, FLAVORS[2]);
  [[100, 176, 20], [116, 166, 70], [136, 172, 130], [148, 190, 40], [108, 196, 150], [126, 186, 100], [96, 230, 60], [142, 236, 10]]
    .forEach(([x, y, r], i) => el('rect', { x: x - 5, y: y - 2, width: 10, height: 4, rx: 2, fill: COLORS[i % COLORS.length], transform: `rotate(${r} ${x} ${y})` }, g));
  el('path', { d: 'M129,138 Q133,121 143,117', stroke: '#5a8a2a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('circle', { cx: 127, cy: 148, r: 13, fill: '#d81e3a', stroke: '#3b2a22', 'stroke-width': 3 }, g);
  el('circle', { cx: 122, cy: 143, r: 3.5, fill: '#ffffff', opacity: .6 }, g);
  return s;
}
function flavorArt(f) {
  return svgBox('0 0 100 100', `<path d="M22,54 L78,54 L72,94 L28,94 Z" fill="#ffffff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/>
    <rect x="25" y="70" width="50" height="10" fill="${f.color}" opacity=".8"/>
    <path d="M20,56 Q20,16 50,16 Q80,16 80,56 Z" fill="${f.color}" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="38" cy="30" rx="8" ry="4.5" fill="#ffffff" opacity=".4" transform="rotate(-30 38 30)"/>`);
}
let icArtN = 0;
function toppingArt(t) {
  if (t.id === 'gummies') {
    const s = svgBox('0 0 100 100');
    [[34, 62, '#ff4f5e'], [62, 66, '#43b77a'], [48, 38, '#ffd23f']].forEach(([x, y, c]) => {
      const b = el('g', { transform: `translate(${x} ${y}) scale(2.4)` }, s);
      el('ellipse', { cx: 0, cy: 4, rx: 5.5, ry: 6.5, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
      el('circle', { cx: 0, cy: -5, r: 4.5, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
      el('circle', { cx: -3.4, cy: -8.6, r: 2, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
      el('circle', { cx: 3.4, cy: -8.6, r: 2, fill: c, stroke: '#3b2a22', 'stroke-width': 1 }, b);
    });
    return s;
  }
  if (t.id === 'oreos') {
    // a white bowl heaped with crushed chocolate cookies: dark crumbs in a few shades,
    // two broken cookie pieces showing the white cream layer, and specks of cream
    const s = svgBox('0 0 100 100', `<ellipse cx="50" cy="58" rx="38" ry="9" fill="#e9eef2" stroke="#3b2a22" stroke-width="3"/>
      <path d="M14,58 Q16,40 32,38 Q40,26 54,30 Q70,26 76,40 Q88,44 86,58 Z" fill="#2a2321"/>`);
    for (let i = 0; i < 46; i++) {
      const x = R(18, 82), y = R(34, 58) + Math.abs(x - 50) * .25, r = R(1.8, 4.2), k = R(.7, 1.3);
      el('polygon', { points: `${x - r},${y} ${x - r * .3},${y - r * k} ${x + r},${y - r * .4} ${x + r * .6},${y + r * .8} ${x - r * .5},${y + r * .7}`, fill: pick(['#231c1a', '#2f2724', '#3a302c', '#1b1513']) }, s);
    }
    for (let i = 0; i < 12; i++) el('rect', { x: R(20, 78), y: R(38, 56), width: R(2, 3.5), height: R(1.5, 2.5), fill: '#f4efe6', transform: `rotate(${R(0, 90)} 50 50)` }, s);
    // broken cookie piece, seen from the top: jagged half circle with the stamped ring
    s.insertAdjacentHTML('beforeend', `<path d="M28,40 A13,13 0 0,1 50,32 L46,37 L48,41 L43,43 L45,47 L39,47 Z" fill="#2a2321" stroke="#3b2a22" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M32,40 A9,9 0 0,1 46,35" stroke="#4a403c" stroke-width="2" fill="none"/>
      <g transform="rotate(-14 66 40)"><rect x="56" y="34" width="20" height="4" rx="1.5" fill="#2a2321"/><rect x="56" y="38" width="20" height="3" fill="#f4efe6"/><rect x="56" y="41" width="20" height="4" rx="1.5" fill="#2a2321"/></g>
      <path d="M12,58 Q16,92 50,92 Q84,92 88,58 Q50,72 12,58 Z" fill="#ffffff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/>
      <path d="M22,68 Q30,82 46,85" stroke="#e9eef2" stroke-width="4" fill="none" stroke-linecap="round"/>`);
    return s;
  }
  // a shaker jar filled almost to the top with sprinkles
  const id = 'icJar' + (icArtN++);
  const s = svgBox('0 0 100 100', `<defs><clipPath id="${id}"><rect x="28" y="34" width="44" height="54" rx="8"/></clipPath></defs>
    <rect x="26" y="32" width="48" height="58" rx="10" fill="#ffffff" stroke="#3b2a22" stroke-width="3"/>`);
  const fill = el('g', { 'clip-path': `url(#${id})` }, s);
  el('rect', { x: 28, y: 40, width: 44, height: 50, fill: t.id === 'sprinkles' ? '#fff3f7' : '#e9d9cc' }, fill);
  for (let i = 0; i < 90; i++) {
    const x = R(28, 72), y = R(40, 90);
    el('rect', { x: x - 4, y: y - 1.5, width: 8, height: 3, rx: 1.5, fill: t.id === 'sprinkles' ? pick(COLORS) : pick(['#4a2512', '#6b3a1f', '#3a1c0e', '#5a2e17']), transform: `rotate(${R(0, 180)} ${x} ${y})` }, fill);
  }
  s.insertAdjacentHTML('beforeend', `<rect x="26" y="32" width="48" height="58" rx="10" fill="none" stroke="#3b2a22" stroke-width="3"/>
    <path d="M32,44 L32,82" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <rect x="22" y="18" width="56" height="18" rx="5" fill="${t.id === 'sprinkles' ? '#ff5d8f' : '#6b3a1f'}" stroke="#3b2a22" stroke-width="3"/><g fill="#3b2a22"><circle cx="40" cy="27" r="2"/><circle cx="50" cy="27" r="2"/><circle cx="60" cy="27" r="2"/></g>`);
  return s;
}
function sauceArt(t) {
  // an aerosol spray can of whipped cream: straight red can, flat silver rims, "WHIP" label,
  // and a tall white nozzle tipped to the side with cream puffing out
  if (t.id === 'whip') return svgBox('0 0 100 100', `<rect x="29" y="34" width="42" height="60" rx="3" fill="#e2463f" stroke="#3b2a22" stroke-width="3"/>
    <rect x="29" y="50" width="42" height="24" fill="#ffffff" stroke="#3b2a22" stroke-width="2"/>
    <text x="50" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="11" fill="#e2463f">WHIP</text>
    <path d="M34,40 L34,88" stroke="#ff8f8a" stroke-width="4" stroke-linecap="round"/>
    <rect x="29" y="88" width="42" height="6" rx="2" fill="#cfd6dc" stroke="#3b2a22" stroke-width="2.5"/>
    <ellipse cx="50" cy="34" rx="21" ry="5" fill="#cfd6dc" stroke="#3b2a22" stroke-width="2.5"/>
    <rect x="43" y="22" width="14" height="10" rx="2" fill="#cfd6dc" stroke="#3b2a22" stroke-width="2.5"/>
    <path d="M45,23 L60,5 L66,10 L55,24 Z" fill="#ffffff" stroke="#3b2a22" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M59,8 L64,12" stroke="#3b2a22" stroke-width="1.5"/>
    <path d="M62,4 Q66,-3 71,1 Q78,0 76,7 Q75,12 68,11 Q63,11 62,4 Z" fill="#ffffff" stroke="#d9d4cc" stroke-width="1.5"/>`);
  const c = t.id === 'fudge' ? '#4a2412' : '#d68a2c';
  return svgBox('0 0 100 100', `<rect x="26" y="34" width="48" height="58" rx="10" fill="${c}" stroke="#3b2a22" stroke-width="3"/>
    <rect x="22" y="22" width="56" height="16" rx="5" fill="#f2f2f2" stroke="#3b2a22" stroke-width="3"/>
    <path d="M30,38 L30,50 Q33,56 36,50 L36,38 M58,38 L58,58 Q62,64 66,58 L66,38" fill="${c}" stroke="none"/>
    <rect x="31" y="58" width="38" height="20" rx="4" fill="#fff6e0"/>
    <path d="M38,64 Q50,58 62,64 M42,72 L58,72" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
}
function cherryArt(yes) {
  const s = svgBox('0 0 100 100', `<path d="M52,44 Q56,22 70,16" stroke="#5a8a2a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="60" r="22" fill="#d81e3a" stroke="#3b2a22" stroke-width="3"/><circle cx="40" cy="52" r="6" fill="#ffffff" opacity=".6"/>`);
  if (!yes) s.insertAdjacentHTML('beforeend', `<circle cx="50" cy="52" r="40" fill="none" stroke="#e2463f" stroke-width="8"/><path d="M22,24 L78,80" stroke="#e2463f" stroke-width="8" stroke-linecap="round"/>`);
  return s;
}

/* ---------- step helpers ---------- */
const SUNDAE_TOPS = [
  { id: 'sprinkles', reply: 'Colored sprinkles!' },
  { id: 'oreos', reply: 'Crushed Oreos!' },
  { id: 'chocsprinkles', reply: 'Chocolate sprinkles!' },
  { id: 'gummies', reply: 'Gummy bears!' }
];
const SAUCES = [
  { id: 'fudge', reply: 'Hot fudge!' },
  { id: 'caramel', reply: 'Caramel sauce!' },
  { id: 'whip', reply: 'Whipped cream!' }
];
const CHERRY_CHOICES = [
  { id: 'yes', reply: 'A cherry on top!' },
  { id: 'no', reply: 'No cherry. Okay!' }
];
const CONTAINERS = [
  { id: 'cone', label: 'Cone', reply: 'A cone!', art: () => containerArt('cone') },
  { id: 'cup', label: 'Cup', reply: 'A cup!', art: () => containerArt('cup') },
  { id: 'bowl', label: 'Bowl', reply: 'A bowl!', art: () => containerArt('bowl') }
];
// Buttons in #items beside the ice cream; onTap(button, choice).
function sundaeButtons(list, art, onTap) {
  stage.dataset.scene = 'sundae';
  const btns = list.map(t => {
    const b = document.createElement('button');
    b.className = 'item'; b.setAttribute('aria-label', t.reply);
    b.appendChild(art(t));
    b.addEventListener('pointerdown', e => { e.preventDefault(); onTap(b, t); });
    items.appendChild(b);
    return b;
  });
  setTargets(...btns);
}
function tapFlavor(b, f) {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'scoops' || scoopCount >= SCOOP_MAX) return;
  lastAct = Date.now(); busy = true; sfx.pop();
  fly(b.querySelector('svg'), sundaeWrap, () => {
    const g = drawScoop(scoopsG, scoopCount, f);
    sundaeFlavors.push(f);
    scoopCount++;
    g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center bottom';
    g.animate([{ transform: 'translateY(-50px) scale(.8)', opacity: 0 }, { transform: 'translateY(4px) scale(1.04)', opacity: 1, offset: .75 }, { transform: 'none' }], { duration: 380, easing: 'ease-in' });
    sfx.plop(); busy = false; toppings = scoopCount;
    if (scoopCount >= SCOOP_MAX) { doneBtn.hidden = true; finishStep(s.maxSay); }
    else if (scoopCount === 1) { doneBtn.hidden = false; say([f.reply, s.doneSay]); }
    else say(f.reply);
  }, { scale: .5, yFrac: .2 });
}
function tapSundaeTopping(b, t) {
  const s = STEPS[stepIdx];
  if (!s || s.kind !== 'sundaetops' || toppings >= 24) return;
  lastAct = Date.now(); sfx.pop();
  fly(b.querySelector('svg'), sundaeWrap, () => {
    if (STEPS[stepIdx] !== s || busy) return;
    sfx.plop(); addSundaeTopping(t.id);
    toppings++;
    if (toppings === (s.doneAt || 1)) { doneBtn.hidden = false; say([t.reply, s.doneSay]); }
    else if (!toppingsSeen.has(t.id)) say(t.reply);
    toppingsSeen.add(t.id);
  }, { scale: .4, yFrac: .25 });
}
// Tap one, two or all three. Each can go on once; its button dims after. After the first,
// the green check appears; with all three on, it moves on by itself.
function tapSauce(b, t) {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'sauce' || b.dataset.used) return;
  busy = true; lastAct = Date.now(); sfx.pour();
  b.dataset.used = '1'; b.classList.remove('target'); b.style.opacity = '.35';
  // the can or jar flies over the ice cream and tips (nozzle / spout down) before the topping appears
  fly(b.querySelector('svg'), sundaeWrap, () => {
    addSauce(t.id);
    busy = false; toppings++;
    if (toppings >= SAUCES.length) { doneBtn.hidden = true; later(finishStep, 500); busy = true; }
    else if (toppings === 1) { doneBtn.hidden = false; say([t.reply, s.doneSay]); }
    else say(t.reply);
  }, { rot: t.id === 'whip' ? 150 : -130, scale: .75, yFrac: .05 });
}
function tapCherry(b, t) {
  if (busy) return;
  busy = true; lastAct = Date.now(); setTargets();
  if (t.id === 'yes') { addCherry(); sfx.plop(); }
  later(() => finishStep([t.reply, catchphrase()]), 450);
}
// Each bite cuts straight across at an even height, with a scalloped edge: everything above the
// line goes, so no topping or scoop is left floating. Three bites work down from the top; the fourth
// finishes it. A cone gets eaten too; a cup or bowl is not, so there the bites stop at its rim and
// only the ice cream (sundaeEat) is bitten, leaving the empty cup or bowl.
function lickSundae(e) {
  sundaeBites++;
  const cone = sundaeKind === 'cone', eaten = cone ? sundaeBody : sundaeEat;
  const [, cy] = topScoop();
  const top = cy - (sundaeWhip ? 92 : 50) - (sundaeCherry.children.length ? 22 : 0);
  const bottom = cone ? 394 : 300;
  const f = sundaeFlavors[sundaeFlavors.length - 1] || FLAVORS[1];
  sfx.nom(); crumbs(e.clientX, e.clientY, f.color);
  if (sundaeBites <= 3) {
    const y = top + (bottom - top) * sundaeBites / 4;
    eaten.setAttribute('mask', 'url(#biteMask)');
    biteHoles.innerHTML = '';
    el('rect', { x: 0, y: -40, width: 240, height: y + 40 }, biteHoles);
    for (let x = 6; x <= 240; x += 22) el('circle', { cx: x, cy: y, r: 13 }, biteHoles);
    say(pick(recipe.bites));
  } else {
    busy = true;
    eaten.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
    later(finale, 600);
  }
}

RESETS.push(() => {
  sundaeKind = 'cone'; sundaeFlavors = []; spotTurn = 0; scoopCount = 0; sundaeBites = 0; sundaeWhip = false;
  biteHoles.innerHTML = ''; sundaeBody.removeAttribute('mask'); sundaeEat.removeAttribute('mask');
  sundaeEat.getAnimations().forEach(a => a.cancel());
  [sundaeCont, scoopsG, sundaeTops, sundaeSauce, sundaeCherry].forEach(g => { g.innerHTML = ''; });
  sundaeBody.getAnimations().forEach(a => a.cancel());
});

addRecipe({
  id: 'icecream',
  bites: ['Mmm!', 'Yummy!', 'So cold!'],
  finale: 'You did it! You are the best little chef. I love cooking with you!',
  steps: [
    { kind: 'container', say: "Let's make ice cream! What should we put it in? A cone, a cup, or a bowl?", hint: 'Tap the cone, the cup, or the bowl!' },
    { kind: 'scoops', doneAt: 1, say: 'Now pick your ice cream! Strawberry, vanilla, or chocolate. Tap a flavor to add a scoop!', hint: 'Tap a flavor to add a scoop!', doneSay: 'Tap another flavor for more scoops, or tap the green check when you have enough.', maxSay: 'Wow, four scoops! That is a tall one!' },
    { kind: 'sundaetops', doneAt: 1, say: 'Now the toppings! Colored sprinkles, crushed Oreos, chocolate sprinkles, or gummy bears. Tap the ones you like!', hint: 'Tap a topping!', doneSay: "Tap more toppings, or tap the green check when you're all done." },
    { kind: 'sauce', doneAt: 1, finishSay: 'Looks yummy!', say: 'Hot fudge, caramel sauce, or whipped cream? Tap as many as you like!', hint: 'Tap the hot fudge, the caramel, or the whipped cream!', doneSay: "Tap more toppings, or tap the green check when you're all done." },
    { kind: 'cherry', say: 'Do you want a cherry on top? Tap the cherry for yes, or the red circle for no thanks.', hint: 'Tap the cherry, or the red circle for no thanks!' },
    { kind: 'eat', say: 'Time to eat! Tap the ice cream to take a big bite!', hint: 'Tap the ice cream! Yum!' }
  ],
  label: 'Ice cream', reply: 'Ice cream! Yum!',
  art: menuArt,
  kinds: {
    container: {
      enter() { stage.dataset.scene = 'choose'; renderChoices(CONTAINERS, c => { sundaeKind = c.id; drawContainer(sundaeCont, c.id); finishStep(c.reply); }); }
    },
    scoops: {
      decorating: true,
      enter() { toppings = 0; sundaeButtons(FLAVORS, flavorArt, tapFlavor); }
    },
    sundaetops: {
      decorating: true,
      enter() { toppings = 0; toppingsSeen.clear(); sundaeButtons(SUNDAE_TOPS, toppingArt, tapSundaeTopping); }
    },
    sauce: { decorating: true, enter() { toppings = 0; sundaeButtons(SAUCES, sauceArt, tapSauce); } },
    cherry: { enter() { sundaeButtons(CHERRY_CHOICES, t => cherryArt(t.id === 'yes'), tapCherry); } },
    eat: {
      enter() { stage.dataset.scene = 'sundaeonly'; sundaeBites = 0; setTargets(sundaeWrap); },
      tap: { sundae(e) { if (!busy) lickSundae(e); } }
    }
  }
});
