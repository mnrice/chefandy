/* Cookies: butter, sugar, egg, flour, stir, roll out, cut six cookies (circle, heart, star),
   bake on a tray, frost (pick a color, then tap a cookie), sprinkles, eat one. */

addMarkup(`
<div id="cookieWrap" class="thing" data-tap="board" data-glow aria-label="Cookie dough board">
  <svg id="cboard" viewBox="0 0 320 230">
    <rect x="10" y="26" width="300" height="190" rx="16" fill="#a8703f"/>
    <rect x="10" y="18" width="300" height="190" rx="16" fill="#dba36a" stroke="#3b2a22" stroke-width="3.5"/>
    <g fill="#fffaf0" opacity=".7"><circle cx="40" cy="50" r="3"/><circle cx="280" cy="180" r="4"/><circle cx="60" cy="190" r="2.5"/><circle cx="270" cy="45" r="3"/></g>
    <g id="cBall">
      <ellipse cx="160" cy="113" rx="58" ry="42" fill="#f3d9a4" stroke="#3b2a22" stroke-width="3"/>
      <ellipse cx="142" cy="98" rx="20" ry="10" fill="#fff6e0" opacity=".85"/>
    </g>
    <g id="cSheetScale">
      <rect x="28" y="36" width="264" height="154" rx="34" fill="#f3d9a4" stroke="#3b2a22" stroke-width="3"/>
      <g id="cCuts"></g>
    </g>
    <g id="cPin"><g id="cPinInner">
      <rect x="22" y="104" width="44" height="14" rx="7" fill="#c98b55" stroke="#3b2a22" stroke-width="3"/>
      <rect x="254" y="104" width="44" height="14" rx="7" fill="#c98b55" stroke="#3b2a22" stroke-width="3"/>
      <rect x="60" y="96" width="200" height="30" rx="15" fill="#e8bd86" stroke="#3b2a22" stroke-width="3"/>
      <path d="M80,104 L240,104" stroke="#f6dcb4" stroke-width="4" stroke-linecap="round"/>
    </g></g>
  </svg>
</div>
<div id="trayWrap" class="thing" data-tap="tray" data-glow aria-label="Cookie tray">
  <svg id="tray" viewBox="0 0 320 230">
    <rect x="10" y="22" width="300" height="194" rx="14" fill="#b9c2cb" stroke="#3b2a22" stroke-width="4"/>
    <rect x="24" y="36" width="272" height="166" rx="8" fill="#a3adb8"/>
    <g id="trayCookies"></g>
  </svg>
</div>
`);
const cookieWrap = $('#cookieWrap'), cBall = $('#cBall'), cSheetScale = $('#cSheetScale'), cCuts = $('#cCuts'), cPinInner = $('#cPinInner');
const trayWrap = $('#trayWrap'), traySvg = $('#tray'), trayCookies = $('#trayCookies');

let cookieKinds = [], tool = null, nextCookie = 0;

const SLOTS = [[85, 0], [160, 0], [235, 0], [85, 1], [160, 1], [235, 1]];
const HEART = 'M0,24 C-16,12 -31,2 -31,-11 C-31,-25 -13,-29 0,-14 C13,-29 31,-25 31,-11 C31,2 16,12 0,24 Z';
const STAR = (() => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 15 : 33; p.push((Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1)); } return p.join(' '); })();
function cshape(parent, kind, k, attrs) {
  const a = { 'stroke-linejoin': 'round', ...attrs };
  if (kind === 'round') return el('circle', { r: 30 * k, ...a }, parent);
  if (a['stroke-width']) a['stroke-width'] = a['stroke-width'] / k;
  if (kind === 'heart') return el('path', { d: HEART, transform: `scale(${k})`, ...a }, parent);
  return el('polygon', { points: STAR, transform: `scale(${k})`, ...a }, parent);
}
const CUTTERS = [
  { id: 'round', label: 'Circle cutter', color: '#e2463f' },
  { id: 'heart', label: 'Heart cutter', color: '#ff5d8f' },
  { id: 'star', label: 'Star cutter', color: '#3ec1d3' }
];
const FROSTINGS = [
  { id: 'pink', color: '#ff9fc4', reply: 'Pink!' },
  { id: 'blue', color: '#8fd3f4', reply: 'Blue!' },
  { id: 'yellow', color: '#ffe27a', reply: 'Yellow!' },
  { id: 'purple', color: '#c9a3f2', reply: 'Purple!' },
  { id: 'white', color: '#fffaf3', reply: 'White!' }
];
const SPRINKLES = [
  { id: 'rainbow', lid: '#ff5d8f', reply: 'Rainbow sprinkles!' },
  { id: 'chocolate', lid: '#6b3a1f', reply: 'Chocolate sprinkles!' },
  { id: 'sugar', lid: '#9b5de5', reply: 'Sparkly sugar!' },
  { id: 'flowers', lid: '#43b77a', reply: 'Flower sprinkles!' }
];
function cutterArt(c) {
  const s = svgBox('0 0 100 100'), g = el('g', { transform: 'translate(50 54) scale(1.3)' }, s);
  cshape(g, c.id, 1, { fill: 'none', stroke: '#3b2a22', 'stroke-width': 10 });
  cshape(g, c.id, 1, { fill: 'none', stroke: c.color, 'stroke-width': 5 });
  return s;
}
function frostArt(f) {
  return svgBox('0 0 100 100', `<ellipse cx="50" cy="58" rx="36" ry="9" fill="#e9eef2" stroke="#3b2a22" stroke-width="3"/>
    <path d="M22,58 Q20,40 36,40 Q36,22 52,26 Q66,18 70,34 Q84,36 78,58 Z" fill="${f.color}" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/>
    <path d="M36,40 Q48,44 56,36" stroke="#ffffff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
    <path d="M14,58 Q18,90 50,90 Q82,90 86,58 Q50,72 14,58 Z" fill="#ffffff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/>`);
}
function sprinkleArt(t) {
  const s = svgBox('0 0 100 100', `<rect x="26" y="32" width="48" height="58" rx="10" fill="#ffffff" stroke="#3b2a22" stroke-width="3"/>`);
  const g = el('g', { transform: 'translate(50 62) scale(1.15)' }, s);
  addSprinkles(g, t.id, 'round'); addSprinkles(g, t.id, 'round');
  s.insertAdjacentHTML('beforeend', `<rect x="22" y="18" width="56" height="18" rx="5" fill="${t.lid}" stroke="#3b2a22" stroke-width="3"/><g fill="#3b2a22"><circle cx="40" cy="27" r="2"/><circle cx="50" cy="27" r="2"/><circle cx="60" cy="27" r="2"/></g>`);
  return s;
}
function addSprinkles(g, id, kind) {
  const r0 = kind === 'star' ? 11 : 17, cy0 = kind === 'heart' ? -4 : 0;
  const pt = () => { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * r0; return [Math.cos(a) * r, cy0 + Math.sin(a) * r]; };
  if (id === 'rainbow' || id === 'chocolate') {
    for (let i = 0; i < 8; i++) {
      const [x, y] = pt();
      el('rect', { x: x - 3, y: y - 1.1, width: 6, height: 2.2, rx: 1.1, fill: id === 'rainbow' ? pick(COLORS) : pick(['#4a2512', '#6b3a1f', '#3a1c0e']), transform: `rotate(${R(0, 180)} ${x} ${y})` }, g);
    }
  } else if (id === 'sugar') {
    const c = pick(['#ff7eb6', '#7ec8ff', '#b88cff', '#7bd389', '#ffd23f']);
    for (let i = 0; i < 26; i++) { const [x, y] = pt(); el('rect', { x: x - .9, y: y - .9, width: 1.8, height: 1.8, fill: Math.random() < .2 ? '#ffffff' : c }, g); }
  } else {
    for (let i = 0; i < 3; i++) {
      const [x, y] = pt(), col = pick(['#ffffff', '#ffb3d1', '#d6b8ff', '#9ee0ff']);
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; el('circle', { cx: x + Math.cos(a) * 2.6, cy: y + Math.sin(a) * 2.6, r: 2.2, fill: col }, g); }
      el('circle', { cx: x, cy: y, r: 1.5, fill: '#ffd23f' }, g);
    }
  }
}
function rollTap() {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'roll') return;
  count++; lastAct = Date.now(); sfx.swish();
  cBall.style.display = 'none'; cSheetScale.style.display = '';
  cSheetScale.setAttribute('transform', `translate(160 113) scale(${.35 + .65 * count / s.times}) translate(-160 -113)`);
  cPinInner.animate([{ transform: 'translateY(-50px)' }, { transform: 'translateY(50px)' }, { transform: 'translateY(0px)' }], { duration: reduce ? 150 : 600, easing: 'ease-in-out' });
  if (count >= s.times) { busy = true; later(finishStep, 650); }
}
function cutCookie(c) {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'cut' || cookieKinds.length >= 6) return;
  busy = true; lastAct = Date.now();
  const i = cookieKinds.length;
  cookieKinds.push(c.id);
  const [x, row] = SLOTS[i], g = el('g', { transform: `translate(${x} ${row ? 148 : 78})` }, cCuts);
  cshape(g, c.id, 1, { fill: '#eccb8f', stroke: '#b98a4e', 'stroke-width': 2.5 });
  const cut = el('g', {}, g);
  cshape(cut, c.id, 1, { fill: 'none', stroke: c.color, 'stroke-width': 6 });
  cut.style.transformBox = 'fill-box'; cut.style.transformOrigin = 'center';
  cut.animate([{ transform: 'translateY(-40px) scale(1.2)', opacity: 0 }, { transform: 'translateY(0px) scale(1)', opacity: 1, offset: .5 }, { transform: 'scale(1)', opacity: 0 }], { duration: reduce ? 200 : 700, fill: 'forwards' });
  sfx.plop();
  later(() => {
    count++;
    if (count >= 6) finishStep();
    else { busy = false; lastAct = Date.now(); say(s.again[count - 1]); }
  }, reduce ? 200 : 650);
}
function buildTray() {
  trayCookies.innerHTML = '';
  cookieKinds.forEach((kind, i) => {
    const [x, row] = SLOTS[i];
    const g = el('g', { class: 'cookie', transform: `translate(${x} ${row ? 156 : 82})` }, trayCookies);
    g.dataset.i = i; g.dataset.kind = kind;
    const body = el('g', { class: 'cbody' }, g);
    cshape(body, kind, 1, { class: 'cbase', fill: '#f6dca6', stroke: '#3b2a22', 'stroke-width': 3 });
    el('g', { class: 'frost' }, body);
    el('g', { class: 'spr' }, body);
  });
}
function bakeCookies() {
  trayCookies.querySelectorAll('.cbase').forEach(b => b.setAttribute('fill', '#e8b066'));
}
const cookieEls = () => [...trayCookies.querySelectorAll('.cookie')];
function decorPalette(s) {
  const list = s.kind === 'frost' ? FROSTINGS : SPRINKLES;
  toolSeenReset();
  const btns = list.map(t => {
    const b = document.createElement('button');
    b.className = 'item'; b.setAttribute('aria-label', t.reply);
    b.appendChild(s.kind === 'frost' ? frostArt(t) : sprinkleArt(t));
    b.addEventListener('pointerdown', e => { e.preventDefault(); pickTool(b, t, s); });
    items.appendChild(b);
    return b;
  });
  tool = null; nextCookie = 0;
  return btns;
}
function toolSeenReset() { toppingsSeen.clear(); }
function pickTool(b, t, s) {
  if (STEPS[stepIdx] !== s || busy) return;
  lastAct = Date.now();
  const first = !tool;
  tool = t;
  sfx.pop();
  items.querySelectorAll('.item').forEach(x => x.classList.remove('picked', 'target'));
  b.classList.add('picked');
  b.querySelector('svg').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 220 });
  setTargets(trayWrap);
  if (first) say([t.reply, s.pickSay]);
  else if (!toppingsSeen.has(t.id)) say(t.reply);
  toppingsSeen.add(t.id);
}
function applyTool(cookie, s) {
  if (STEPS[stepIdx] !== s || busy) return;
  if (!tool) { say(s.hint); nudge(); return; }
  const kind = cookie.dataset.kind, body = cookie.querySelector('.cbody');
  if (s.kind === 'frost') {
    const f = cookie.querySelector('.frost');
    f.innerHTML = '';
    cshape(f, kind, .8, { fill: tool.color, stroke: '#3b2a22', 'stroke-width': 1.5 });
    el('ellipse', { cx: -6, cy: -8, rx: 5, ry: 2.5, fill: '#ffffff', opacity: .55 }, f);
    sfx.plop();
  } else {
    addSprinkles(cookie.querySelector('.spr'), tool.id, kind);
    sfx.pop();
  }
  body.style.transformBox = 'fill-box'; body.style.transformOrigin = 'center';
  body.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 260 });
  toppings++;
  if (toppings === (s.doneAt || 4)) { doneBtn.hidden = false; say(s.doneSay); }
  if (toppings >= 40) { doneBtn.hidden = true; finishStep(); }
}
function eatCookie(e) {
  const c = e.target.closest && e.target.closest('.cookie');
  if (!c || c.dataset.gone) return;
  const b = +(c.dataset.bites || 0) + 1;
  c.dataset.bites = b;
  sfx.nom(); crumbs(e.clientX, e.clientY, '#e8b066');
  const body = c.querySelector('.cbody');
  body.style.transformBox = 'fill-box'; body.style.transformOrigin = 'center';
  if (b === 1) {
    body.animate([{ transform: 'scale(1)' }, { transform: 'scale(.65)' }], { duration: 250, fill: 'forwards' });
    say(pick(recipe.bites));
  } else {
    c.dataset.gone = '1'; busy = true;
    body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
    later(finale, 600);
  }
}

const COOKIE_DECOR = {
  decorating: true,
  enter(s) { stage.dataset.scene = 'decor'; toppings = 0; setTargets(...decorPalette(s)); },
  tap: { tray(e, s) { const c = e.target.closest && e.target.closest('.cookie'); if (c && !busy) applyTool(c, s); } }
};
BEFORE_STEP.push(() => cookieWrap.classList.remove('rolling'));
RESETS.push(() => {
  cBall.style.display = ''; cSheetScale.style.display = 'none'; cCuts.innerHTML = ''; trayCookies.innerHTML = '';
  cookieKinds = []; tool = null; nextCookie = 0;
  cookieWrap.classList.remove('rolling'); trayWrap.style.visibility = ''; trayWrap.getAnimations().forEach(a => a.cancel());
});

addRecipe({
  id: 'cookies', from: '#fbeed2', to: '#efcf95', ding: 'Ding! The cookies are ready!',
  wait: "Now we wait while they bake. Let's count together!",
  bites: ['Mmm!', 'Yummy!', 'Nom nom nom!', 'So sweet!'],
  finale: 'You did it! You are the best little chef. I love baking with you!',
  steps: [
    { kind: 'add', item: 'butter', times: 1, rot: 30, say: 'First, the butter. Tap the butter!', hint: 'Tap the butter!' },
    { kind: 'add', item: 'sugar', times: 1, rot: -70, say: 'Now the sugar. Tap the pink sugar bag!', hint: 'Tap the sugar!', sound: 'pour' },
    { kind: 'add', item: 'egg', times: 1, rot: 220, say: 'Crack an egg! Tap the egg!', hint: 'Tap the egg!', sound: 'crack' },
    { kind: 'add', item: 'flour', times: 1, rot: -70, say: 'And a big scoop of flour. Tap the flour bag!', hint: 'Tap the flour!', sound: 'pour' },
    { kind: 'stir', tool: 'spoon', times: 8, say: 'Time to mix the dough! Tap the bowl lots and lots!', hint: 'Stir, stir, stir! Tap the bowl!', keep: 'Keep stirring! Round and round!' },
    { kind: 'roll', times: 4, say: "Let's roll out the dough with the rolling pin. Tap the dough!", hint: 'Tap the dough to roll it!' },
    { kind: 'cut', say: "Let's cut out six cookies! Tap a circle, a heart, or a star!", hint: 'Tap a cookie cutter!', again: ['One!', 'Two!', 'Three!', 'Four!', 'Five!'], finishSay: 'Six!' },
    { kind: 'bake', say: 'Into the oven they go! Tap the oven!', hint: 'Tap the red oven!' },
    { kind: 'frost', doneAt: 4, pickSay: 'Now tap a cookie!', say: "Let's frost the cookies! Pick a color, then tap a cookie!", hint: 'Tap a frosting color!', doneSay: "So pretty! Tap the green check when you're all done." },
    { kind: 'sprinkle', doneAt: 4, pickSay: 'Now tap a cookie!', say: 'Now add sprinkles! Rainbow, chocolate, sparkly sugar, or flowers. Pick one, then tap a cookie!', hint: 'Tap the sprinkles!', doneSay: "Looks delicious! Tap the green check when you're all done." },
    { kind: 'eat', say: 'Time to eat! Tap a cookie to take a big bite!', hint: 'Tap a cookie! Yum!' }
  ],
  label: 'Cookies', reply: 'Cookies! Yum!',
  art: () => {
      const s = svgBox('0 0 120 100', `<rect x="6" y="20" width="108" height="66" rx="8" fill="#b9c2cb" stroke="#3b2a22" stroke-width="3"/>`);
      [[30, 'round', '#ff9fc4'], [60, 'heart', '#8fd3f4'], [90, 'star', '#ffe27a']].forEach(([x, k, c]) => {
        const g = el('g', { transform: `translate(${x} 53) scale(.5)` }, s);
        cshape(g, k, 1, { fill: '#e8b066', stroke: '#3b2a22', 'stroke-width': 6 });
        cshape(g, k, .8, { fill: c });
        addSprinkles(g, 'rainbow', k);
      });
      return s;
    },
  bake: { scene: 'cookiebake', wrap: trayWrap, art: traySvg, color: '#f6dca6', enter: buildTray, done: bakeCookies },
  kinds: {
    roll: {
      enter() { stage.dataset.scene = 'cookieboard'; cookieWrap.classList.add('rolling'); setTargets(cookieWrap); },
      tap: { board: rollTap }
    },
    cut: {
      enter() {
        stage.dataset.scene = 'cutting';
        const btns = CUTTERS.map(c => {
          const b = document.createElement('button');
          b.className = 'item'; b.setAttribute('aria-label', c.label);
          b.appendChild(cutterArt(c));
          b.addEventListener('pointerdown', e => { e.preventDefault(); cutCookie(c); });
          items.appendChild(b);
          return b;
        });
        setTargets(...btns);
      }
    },
    frost: COOKIE_DECOR,
    sprinkle: COOKIE_DECOR,
    eat: {
      enter() { eaten = 0; stage.dataset.scene = 'trayonly'; setTargets(trayWrap); },
      tap: { tray(e) { if (!busy && e.target.closest && e.target.closest('.cookie')) eatCookie(e); } }
    }
  }
});
