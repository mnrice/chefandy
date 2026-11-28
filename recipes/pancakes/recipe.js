/* Pancakes: flour, sugar, egg, milk, butter, whisk, pick a shape (circle, O, Mickey Mouse),
   pour and flip three pancakes onto a plate, butter, syrup, eat. */

addMarkup(`
<div id="plateWrap" class="thing" data-tap="plate" aria-label="Plate">
  <svg id="plate" viewBox="0 0 240 210">
    <ellipse cx="120" cy="180" rx="112" ry="28" fill="#ffffff" stroke="#3b2a22" stroke-width="4"/>
    <ellipse cx="120" cy="178" rx="80" ry="18" fill="#e6eef4"/>
    <g id="stack"></g>
    <g id="plateTop"><g id="syrupG"></g><g id="butterG"></g></g>
  </svg>
</div>
`);
const plateWrap = $('#plateWrap');
const stack = $('#stack'), plateTop = $('#plateTop'), syrupG = $('#syrupG'), butterG = $('#butterG');

let shape = 'circle', phase = '', cakesMade = 0, cakeG = null, syrupLevel = 0;

Object.assign(ITEMS, {
  milk: `<svg viewBox="0 0 100 100"><path d="M28,34 L50,16 L72,34 L72,94 L28,94 Z" fill="#ffffff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M28,34 L72,34" stroke="#3b2a22" stroke-width="3"/><rect x="29.5" y="50" width="41" height="26" fill="#5aa9e6"/><text x="50" y="68" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#ffffff">MILK</text><rect x="44" y="8" width="12" height="10" rx="2" fill="#5aa9e6" stroke="#3b2a22" stroke-width="2.5"/></svg>`,
  syrup: `<svg viewBox="0 0 100 100"><path d="M40,12 L60,12 L60,24 Q78,32 76,52 L76,88 Q76,95 68,95 L32,95 Q24,95 24,88 L24,52 Q22,32 40,24 Z" fill="#b5651d" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><rect x="37" y="3" width="26" height="12" rx="3" fill="#e2463f" stroke="#3b2a22" stroke-width="2.5"/><rect x="30" y="54" width="40" height="24" rx="5" fill="#f6e6cf"/><text x="50" y="70" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="11" fill="#8a4513">SYRUP</text><path d="M32,40 Q35,32 42,28" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/></svg>`
});
BOWL_ADD.milk = (x, y) => {
  el('ellipse', { cx: R(84, 116), cy: R(42, 50), rx: 34, ry: 10, fill: '#ffffff', opacity: .9 }, blobs);
};

/* pancake shapes (top view) */
const ellD = (cx, cy, rx, ry) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0 Z`;
function shapeGeo(shape, cx, cy, rx, ry) {
  if (shape === 'o') return [['path', { d: ellD(cx, cy, rx, ry) + ' ' + ellD(cx, cy, rx * .4, ry * .4) }]];
  if (shape === 'mickey') return [
    ['ellipse', { cx, cy: cy + ry * .18, rx: rx * .78, ry: ry * .78 }],
    ['ellipse', { cx: cx - rx * .7, cy: cy - ry * .6, rx: rx * .42, ry: ry * .42 }],
    ['ellipse', { cx: cx + rx * .7, cy: cy - ry * .6, rx: rx * .42, ry: ry * .42 }]
  ];
  return [['ellipse', { cx, cy, rx, ry }]];
}
// Outline first (ink, fattened by the stroke), then the fill on top, so overlapping parts read as one shape.
function drawShape(parent, shape, cx, cy, rx, ry, fill, sw = 3) {
  const g = el('g', {}, parent), geo = shapeGeo(shape, cx, cy, rx, ry);
  geo.forEach(([t, a]) => el(t, { ...a, fill: '#3b2a22', stroke: '#3b2a22', 'stroke-width': sw * 2, 'fill-rule': 'evenodd' }, g));
  geo.forEach(([t, a]) => el(t, { ...a, fill, 'fill-rule': 'evenodd', class: 'f' }, g));
  return g;
}
function shapeArt(id) { const s = svgBox('0 0 120 100'); drawShape(s, id, 60, 54, 46, 36, '#e8ad62', 3); return s; }
const SHAPES = [
  { id: 'circle', label: 'Circle pancake', reply: 'A circle! Great choice!', art: () => shapeArt('circle') },
  { id: 'o', label: 'O pancake', reply: 'An O! Great choice!', art: () => shapeArt('o') },
  { id: 'mickey', label: 'Mickey Mouse pancake', reply: 'Mickey Mouse! Great choice!', art: () => shapeArt('mickey') }
];
function pickShape(c) {
  shape = c.id;
  finishStep(c.reply);
}

/* plate (pancake stack) */
const LAYER_Y = i => 166 - i * 16;
function topY() { return LAYER_Y(Math.max(0, stack.children.length - 1)); }
const toppingX = () => shape === 'o' ? 76 : 120;
function addLayer() {
  const i = stack.children.length, y = LAYER_Y(i);
  const g = el('g', { class: 'layer' }, stack);
  g.dataset.y = y; g.dataset.bites = 0;
  drawShape(g, shape, 120, y + 9, 76, 22, '#c27b3a');
  drawShape(g, shape, 120, y, 76, 22, '#e8ad62');
  g.animate([{ transform: 'translateY(-70px)', opacity: 0 }, { transform: 'translateY(4px)', opacity: 1, offset: .8 }, { transform: 'none' }], { duration: 450, easing: 'ease-in' });
}
function plateAdd(item) {
  const y = topY(), x = toppingX();
  if (item === 'butter') {
    const g = el('g', {}, butterG);
    el('rect', { x: x - 15, y: y - 13, width: 30, height: 15, rx: 4, fill: '#ffe680', stroke: '#3b2a22', 'stroke-width': 2.5 }, g);
    el('rect', { x: x - 10, y: y - 10, width: 12, height: 3, rx: 1.5, fill: '#ffffff', opacity: .7 }, g);
  } else if (item === 'syrup') {
    syrupLevel++;
    const k = syrupLevel, g = el('g', {}, syrupG);
    el('ellipse', { cx: x, cy: y, rx: 14 + k * 11, ry: 5 + k * 3, fill: '#9c4a12', opacity: .85 }, g);
    [-1, 1].forEach(side => {
      const dx = side * (14 + k * 11) * .8, front = y + (5 + k * 3) * .6;
      el('path', { d: `M${x + dx},${front} L${x + dx},${front + 16 + k * 8}`, stroke: '#9c4a12', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .9 }, g);
    });
  }
}
function eatLayer(e) {
  const layers = [...stack.querySelectorAll('.layer:not([data-gone])')];
  const top = layers[layers.length - 1];
  if (!top) return;
  const bites = +top.dataset.bites + 1, y = +top.dataset.y;
  top.dataset.bites = bites;
  sfx.nom(); crumbs(e.clientX, e.clientY, '#c27b3a');
  if (bites === 1) {
    top.setAttribute('transform', `translate(120 ${y}) scale(.78) translate(-120 ${-y})`);
    if (Math.random() < .6) say(pick(recipe.bites));
  } else {
    top.dataset.gone = '1';
    top.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).onfinish = () => top.remove();
    const left = layers.length - 1;
    plateTop.setAttribute('transform', `translate(0 ${(3 - left) * 16})`);
    if (left <= 0) {
      plateTop.style.opacity = '0';
      busy = true; later(finale, 500);
    }
  }
}
DESTS.plate = { wrap: plateWrap, scene: 'plate', add: plateAdd, yFrac: .45 };

/* pour on the griddle, bubbles, flip, onto the plate (three times) */
function griddlePour() {
  const s = STEPS[stepIdx];
  if (busy || phase !== 'pour') return;
  busy = true; setTargets(); sfx.pour();
  const b = bowlWrap.getBoundingClientRect(), k = skilletWrap.getBoundingClientRect();
  const dx = (k.left + k.width * .3) - (b.left + b.width / 2), dy = (k.top - b.top) - b.height * .25;
  bowlWrap.animate([
    { transform: 'none' },
    { transform: `translate(${dx * .55}px,${dy}px) rotate(60deg)`, offset: .4 },
    { transform: `translate(${dx * .55}px,${dy}px) rotate(65deg)`, offset: .7 },
    { transform: 'none' }
  ], { duration: reduce ? 300 : 1400, easing: 'ease-in-out' });
  later(() => {
    skPan.innerHTML = '';
    cakeG = drawShape(skPan, shape, 130, 106, 62, 36, '#f7e7b4');
    cakeG.style.transformBox = 'fill-box'; cakeG.style.transformOrigin = 'center';
    cakeG.animate([{ transform: 'scale(.2)', opacity: .5 }, { transform: 'scale(1)', opacity: 1 }], { duration: 600, easing: 'ease-out' });
    sizzle();
    if (cakesMade === 2) batter.setAttribute('opacity', '0');
  }, reduce ? 100 : 600);
  later(() => addBubbles(0, s), reduce ? 400 : 1500);
}
function addBubbles(i, s) {
  if (i < 7) {
    const a = Math.random() * Math.PI * 2;
    let r = R(.15, .6), cy = 106;
    if (shape === 'o') r = R(.55, .8);
    if (shape === 'mickey') { r = R(.1, .5); cy = 112; }
    el('circle', { cx: 130 + Math.cos(a) * 62 * r, cy: cy + Math.sin(a) * 36 * r, r: R(2.5, 4.5), fill: '#fffaf0', stroke: '#d9b86a', 'stroke-width': 1.8, class: 'bub' }, cakeG);
    tone(900 + Math.random() * 600, .05, 'sine', .04);
    later(() => addBubbles(i + 1, s), 220);
  } else {
    phase = 'flip'; busy = false; hintsGiven = 0; lastAct = Date.now();
    setTargets(skilletWrap);
    say(s.flipSay);
  }
}
function flipCake() {
  const s = STEPS[stepIdx];
  if (busy || phase !== 'flip' || !cakeG) return;
  busy = true; setTargets(); sfx.swish();
  const g = cakeG;
  g.animate([
    { transform: 'translateY(0px) scaleY(1)' },
    { transform: 'translateY(-70px) scaleY(0)', offset: .5 },
    { transform: 'translateY(0px) scaleY(1)' }
  ], { duration: reduce ? 200 : 700, easing: 'ease-in-out' });
  later(() => {
    g.querySelectorAll('.bub').forEach(b => b.remove());
    g.querySelectorAll('.f').forEach(f => f.setAttribute('fill', '#dc9a4c'));
  }, reduce ? 100 : 350);
  later(() => { sfx.plop(); say(pick(['Flip!', 'Nice flip!', 'Wow, what a flip!'])); }, reduce ? 200 : 700);
  later(() => {
    g.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(90px) scale(.5)' }], { duration: 400, fill: 'forwards' });
    addLayer(); cakesMade++;
  }, reduce ? 500 : 1700);
  later(() => {
    if (cakesMade < 3) {
      phase = 'pour'; busy = false; hintsGiven = 0; lastAct = Date.now();
      setTargets(bowlWrap);
      say(s.againSay);
    } else { phase = ''; finishStep(); }
  }, reduce ? 800 : 2300);
}

RESETS.push(() => {
  shape = 'circle'; phase = ''; cakesMade = 0; cakeG = null; syrupLevel = 0;
  stack.innerHTML = ''; syrupG.innerHTML = ''; butterG.innerHTML = '';
  plateTop.removeAttribute('transform'); plateTop.style.opacity = '';
});

addRecipe({
  id: 'pancakes', from: '#fbf3df', to: '#f0cf86',
  bites: ['Mmm!', 'Yummy!', 'Nom nom nom!', 'So fluffy!'],
  finale: 'You did it! You are the best little chef. I love cooking with you!',
  steps: [
    { kind: 'add', item: 'flour', times: 1, rot: -70, say: 'First, a big scoop of flour. Tap the flour bag!', hint: 'Tap the flour!', sound: 'pour' },
    { kind: 'add', item: 'sugar', times: 1, rot: -70, say: 'Now a little bit of sugar. Tap the pink sugar bag!', hint: 'Tap the sugar!', sound: 'pour' },
    { kind: 'add', item: 'egg', times: 1, rot: 220, say: 'Crack an egg! Tap the egg!', hint: 'Tap the egg!', sound: 'crack' },
    { kind: 'add', item: 'milk', times: 1, rot: -80, say: 'Pour in the milk. Tap the milk!', hint: 'Tap the milk!', sound: 'pour' },
    { kind: 'add', item: 'butter', times: 1, rot: 30, say: 'And some melty butter. Tap the butter!', hint: 'Tap the butter!' },
    { kind: 'stir', tool: 'whisk', times: 10, say: 'Time to whisk! Tap the bowl lots and lots!', hint: 'Whisk, whisk, whisk! Tap the bowl!', keep: 'Keep whisking! Round and round!' },
    { kind: 'shape', say: 'What shape pancakes should we make? A circle, an O, or Mickey Mouse?', hint: 'Tap a pancake shape!' },
    { kind: 'griddle', say: "Let's pour the batter in the hot pan. Tap the bowl!", hint: 'Tap the bowl!', againSay: "Let's make another one! Tap the bowl!", flipSay: 'Look at the bubbles! Time to flip! Tap the pancake!', flipHint: 'Tap the pancake to flip it!' },
    { kind: 'add', item: 'butter', to: 'plate', times: 1, rot: 30, say: 'Now a pat of butter on top. Tap the butter!', hint: 'Tap the butter!' },
    { kind: 'add', item: 'syrup', to: 'plate', times: 3, rot: -120, say: 'Yummy syrup! Tap the syrup three times!', hint: 'Tap the syrup!', again: ['One!', 'Two!'], finishSay: 'Three!', sound: 'pour' },
    { kind: 'eat', say: 'Time to eat! Tap the pancakes to take a big bite!', hint: 'Tap the pancakes! Yum!' }
  ],
  label: 'Pancakes', reply: 'Pancakes! Yum!',
  art: () => {
      const s = svgBox('0 0 120 100', `<ellipse cx="60" cy="84" rx="54" ry="13" fill="#ffffff" stroke="#3b2a22" stroke-width="3"/>`);
      for (let i = 0; i < 3; i++) { drawShape(s, 'circle', 60, 76 - i * 12 + 6, 42, 12, '#c27b3a', 2); drawShape(s, 'circle', 60, 76 - i * 12, 42, 12, '#e8ad62', 2); }
      s.insertAdjacentHTML('beforeend', `<path d="M36,52 Q60,44 84,52 Q86,58 80,57 L80,66 Q78,70 76,66 L76,57 Q60,60 46,57 L46,70 Q44,74 42,70 L42,57 Q34,57 36,52 Z" fill="#9c4a12" opacity=".9"/><rect x="50" y="40" width="20" height="10" rx="3" fill="#ffe680" stroke="#3b2a22" stroke-width="2"/>`);
      return s;
    },
  kinds: {
    shape: {
      enter() { stage.dataset.scene = 'choose'; renderChoices(SHAPES, pickShape); }
    },
    griddle: {
      enter() { stage.dataset.scene = 'griddle'; phase = 'pour'; cakesMade = 0; setTargets(bowlWrap); },
      tap: { bowl: griddlePour, skillet: flipCake },
      prompt(which, s) {
        if (phase === 'flip') return which === 'hint' ? s.flipHint : s.flipSay;
        if (phase === 'pour' && cakesMade > 0 && which === 'say') return s.againSay;
      }
    },
    eat: {
      enter() { eaten = 0; stage.dataset.scene = 'plate'; setTargets(plateWrap); },
      tap: { plate(e) { if (!busy) eatLayer(e); } }
    }
  }
});
