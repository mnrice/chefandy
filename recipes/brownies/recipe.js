/* Brownies: eggs, sugar, butter, cocoa, flour, stir, chocolate chips, pour into the pan,
   bake, decorate with sprinkles, eat. */

addMarkup(`
<div id="panWrap" class="thing" data-tap="pan" data-glow aria-label="Brownie pan">
  <svg id="pan" viewBox="0 0 300 200">
    <rect x="8" y="16" width="284" height="168" rx="16" fill="#b9c2cb" stroke="#3b2a22" stroke-width="4"/>
    <rect x="24" y="32" width="252" height="136" rx="8" fill="#98a2ad"/>
    <g id="raw" opacity="0">
      <rect x="24" y="32" width="252" height="136" rx="8" fill="#6a3519"/>
      <path d="M44,54 Q130,40 220,56" stroke="#8a4d2a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
      <g id="rawChips"></g>
    </g>
    <g id="pieces"></g>
  </svg>
</div>
`);
const pan = $('#pan'), raw = $('#raw'), rawChips = $('#rawChips'), pieces = $('#pieces');
const panWrap = $('#panWrap');

Object.assign(ITEMS, {
  cocoa: `<svg viewBox="0 0 100 100"><rect x="24" y="24" width="52" height="68" rx="8" fill="#7b4a2b" stroke="#3b2a22" stroke-width="3"/><rect x="20" y="14" width="60" height="16" rx="6" fill="#a8693f" stroke="#3b2a22" stroke-width="3"/><rect x="28" y="46" width="44" height="26" rx="4" fill="#f6e6cf"/><text x="50" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="12" fill="#7b4a2b">COCOA</text></svg>`,
  chips: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="38" ry="9" fill="#d9a520" stroke="#3b2a22" stroke-width="3"/><path d="M15,57 Q50,28 85,57 Z" fill="#5a2d12"/>${
    [[34,50],[46,44],[58,46],[68,52],[40,55],[52,53],[62,56],[50,38],[28,56],[74,56]].map(([x,y]) => `<path d="${drop(x,y,1.5)}" fill="#3a1d0c" stroke="#1f0f06" stroke-width="1.5"/>`).join('')
  }<path d="M12,56 Q16,92 50,92 Q84,92 88,56 Q50,74 12,56 Z" fill="#ffd23f" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/></svg>`
});
BOWL_ADD.cocoa = (x, y) => {
  el('ellipse', { cx: 100, cy: 47, rx: 36, ry: 10, fill: '#6b3a1f' }, blobs);
  el('ellipse', { cx: R(60, 80), cy: R(40, 50), rx: 10, ry: 4, fill: '#6b3a1f' }, blobs);
};
BOWL_ADD.chips = (x, y) => {
  for (let i = 0; i < 7; i++) el('path', { d: drop(R(36, 164), R(36, 58), .9), fill: '#2e170b' }, bowlChips);
};

function pour() {
  busy = true; setTargets();
  sfx.pour();
  const b = bowlWrap.getBoundingClientRect(), p = panWrap.getBoundingClientRect();
  const dx = (p.left + p.width * .3) - (b.left + b.width / 2), dy = (p.top - b.top) - b.height * .35;
  bowlWrap.animate([
    { transform: 'none' },
    { transform: `translate(${dx}px,${dy}px) rotate(70deg)`, offset: .45 },
    { transform: `translate(${dx}px,${dy}px) rotate(80deg)`, offset: .8 },
    { transform: `translate(${dx}px,${dy - 30}px) rotate(80deg)`, opacity: 0 }
  ], { duration: reduce ? 300 : 1800, easing: 'ease-in-out', fill: 'forwards' });
  later(() => {
    sfx.pour();
    raw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: 'forwards' });
    raw.setAttribute('opacity', '1');
    for (let i = 0; i < 12; i++) el('path', { d: drop(R(40, 260), R(50, 155), 1.1), fill: '#2e170b' }, rawChips);
  }, reduce ? 150 : 800);
  later(finishStep, reduce ? 500 : 1900);
}
function buildPieces() {
  raw.getAnimations().forEach(a => a.cancel());
  raw.setAttribute('opacity', '0');
  pieces.innerHTML = '';
  const defs = el('defs', {}, pieces);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const x = 24 + c * 84, y = 32 + r * 68, i = r * 3 + c;
    const clip = el('clipPath', { id: 'pieceClip' + i }, defs);
    el('rect', { x: x + 2, y: y + 2, width: 80, height: 64, rx: 6 }, clip);
    const g = el('g', { class: 'piece' }, pieces);
    g.dataset.i = i;
    g.dataset.x = x; g.dataset.y = y; g.dataset.bites = 0;
    el('rect', { x: x + 2, y: y + 2, width: 80, height: 64, rx: 6, fill: '#4e2714', stroke: '#2a1408', 'stroke-width': 2.5 }, g);
    el('path', { d: `M${x + 12},${y + 18} l10,-4 M${x + 50},${y + 44} l12,4 M${x + 22},${y + 48} l8,-6 M${x + 58},${y + 16} l8,5`, stroke: '#7a4426', 'stroke-width': 2.5, 'stroke-linecap': 'round', fill: 'none' }, g);
    for (let i = 0; i < 3; i++) el('path', { d: drop(x + R(14, 70), y + R(14, 56), .9), fill: '#26110a' }, g);
    el('g', { class: 'tops' }, g);
  }
}
const TOP_KINDS = ['sprinkles', 'heart', 'sprinkles', 'star', 'dot'];
function addTopping(e) {
  const pt = svgPoint(pan, e);
  if (pt.x < 24 || pt.x > 276 || pt.y < 32 || pt.y > 168) return;
  const c = Math.min(2, Math.floor((pt.x - 24) / 84)), r = Math.min(1, Math.floor((pt.y - 32) / 68));
  const g = pieces.querySelectorAll('.piece')[r * 3 + c].querySelector('.tops');
  const kind = TOP_KINDS[toppings % TOP_KINDS.length];
  const holder = el('g', { transform: `translate(${pt.x},${pt.y})` }, g);
  if (kind === 'sprinkles') {
    for (let i = 0; i < 7; i++) el('rect', { x: R(-14, 10), y: R(-12, 10), width: 9, height: 3.4, rx: 1.7, fill: pick(COLORS), transform: `rotate(${R(0, 180)})` }, holder);
  } else if (kind === 'heart') {
    el('path', { d: 'M0,10 C-6,5 -11,1 -11,-4 C-11,-9 -4,-11 0,-5 C4,-11 11,-9 11,-4 C11,1 6,5 0,10 Z', fill: '#ff4f79', stroke: '#ffffff', 'stroke-width': 2 }, holder);
  } else if (kind === 'star') {
    const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 5 : 12; pts.push((Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1)); }
    el('polygon', { points: pts.join(' '), fill: '#ffd23f', stroke: '#ffffff', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, holder);
  } else {
    el('circle', { r: 8, fill: '#ffffff' }, holder);
    el('circle', { cx: -2.5, cy: -2.5, r: 2.5, fill: '#ffe0e6' }, holder);
  }
  holder.animate([{ transform: `translate(${pt.x}px,${pt.y}px) scale(0)` }, { transform: `translate(${pt.x}px,${pt.y}px) scale(1.3)` }, { transform: `translate(${pt.x}px,${pt.y}px) scale(1)` }], { duration: 300 });
  sfx.pop();
  toppings++;
  if (toppings === 6) { doneBtn.hidden = false; say("So pretty! Tap the green check when you're all done."); }
  if (toppings >= 30) { doneBtn.hidden = true; finishStep(); }
}
function eatPiece(e) {
  const piece = e.target.closest && e.target.closest('.piece');
  if (!piece || piece.dataset.gone) return;
  const x = +piece.dataset.x, y = +piece.dataset.y, bites = +piece.dataset.bites + 1;
  piece.dataset.bites = bites;
  sfx.nom();
  crumbs(e.clientX, e.clientY, '#4e2714');
  if (bites === 1) {
    const g = el('g', { 'clip-path': `url(#pieceClip${piece.dataset.i})` }, piece);
    [[x + 80, y + 12, 15], [x + 64, y + 4, 11], [x + 84, y + 30, 11]].forEach(([cx, cy, rr]) => el('circle', { cx, cy, r: rr, fill: '#98a2ad' }, g));
    if (Math.random() < .6) say(pick(recipe.bites));
  } else {
    piece.dataset.gone = '1';
    piece.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).onfinish = () => piece.remove();
    eaten++;
    if (eaten >= 6) { busy = true; later(finale, 500); }
  }
}

RESETS.push(() => {
  raw.getAnimations().forEach(a => a.cancel());
  raw.setAttribute('opacity', '0'); rawChips.innerHTML = ''; pieces.innerHTML = '';
  panWrap.style.visibility = '';
});

addRecipe({
  id: 'brownies', from: '#f5cf63', to: '#6a3519', ding: 'Ding! The brownies are ready!',
  wait: "Now we wait while they bake. Let's count together!",
  bites: ['Mmm!', 'Yummy!', 'Nom nom nom!', 'So chocolatey!'],
  finale: 'You did it! You are the best little chef. I love baking with you!',
  steps: [
    { kind: 'add', item: 'egg', times: 2, rot: 220, say: "First, let's crack two eggs. Tap the egg!", hint: 'Tap the egg!', again: ['Crack! One more egg!'], sound: 'crack' },
    { kind: 'add', item: 'sugar', times: 1, rot: -70, say: 'Now pour in the sugar. Tap the pink sugar bag!', hint: 'Tap the sugar!', sound: 'pour' },
    { kind: 'add', item: 'butter', times: 1, rot: 30, say: 'Next comes the melty butter. Tap the butter!', hint: 'Tap the butter!' },
    { kind: 'add', item: 'cocoa', times: 1, rot: -80, say: 'Here comes the chocolate! Tap the cocoa!', hint: 'Tap the cocoa!', sound: 'pour' },
    { kind: 'add', item: 'flour', times: 1, rot: -70, say: 'Now a scoop of flour. Tap the flour bag!', hint: 'Tap the flour!', sound: 'pour' },
    { kind: 'stir', tool: 'spoon', times: 10, say: 'Time to stir! Tap the bowl lots and lots!', hint: 'Stir, stir, stir! Tap the bowl!', keep: 'Keep stirring! Round and round!' },
    { kind: 'add', item: 'chips', times: 3, rot: -60, say: 'Chocolate chips! Tap the chips three times!', hint: 'Tap the chocolate chips!', again: ['One!', 'Two!'], finishSay: 'Three!' },
    { kind: 'pour', say: "Let's pour it into the pan. Tap the bowl!", hint: 'Tap the bowl!' },
    { kind: 'bake', say: 'Into the oven it goes! Tap the oven!', hint: 'Tap the red oven!' },
    { kind: 'decorate', say: "Let's decorate! Tap the brownies to add sprinkles!", hint: 'Tap the brownies for sprinkles!' },
    { kind: 'eat', say: 'Time to eat! Tap a brownie to take a big bite!', hint: 'Tap a brownie! Yum!' }
  ],
  label: 'Brownies', reply: 'Brownies! Yum!',
  art: () => svgBox('0 0 120 100', `
      <ellipse cx="60" cy="82" rx="54" ry="13" fill="#ffffff" stroke="#3b2a22" stroke-width="3"/>
      <g stroke="#2a1408" stroke-width="2.5" stroke-linejoin="round">
        <polygon points="14,58 52,58 52,80 14,80" fill="#4e2714"/><polygon points="14,58 26,48 64,48 52,58" fill="#6b3a1f"/><polygon points="52,58 64,48 64,70 52,80" fill="#3a1c0e"/>
        <polygon points="56,52 94,52 94,74 56,74" fill="#4e2714"/><polygon points="56,52 68,42 106,42 94,52" fill="#6b3a1f"/><polygon points="94,52 106,42 106,64 94,74" fill="#3a1c0e"/>
      </g>
      <g><rect x="28" y="50" width="7" height="2.6" rx="1.3" fill="#ff5d8f" transform="rotate(20 31 51)"/><rect x="40" y="52" width="7" height="2.6" rx="1.3" fill="#ffd23f"/><rect x="72" y="45" width="7" height="2.6" rx="1.3" fill="#3ec1d3" transform="rotate(-25 75 46)"/><rect x="84" y="46" width="7" height="2.6" rx="1.3" fill="#9b5de5" transform="rotate(35 87 47)"/><path d="M78,49 C75,46 73,44 74,42 C75,40 77,41 78,42.5 C79,41 81,40 82,42 C83,44 81,46 78,49 Z" fill="#ff4f79"/></g>`),
  bake: { scene: 'bake', wrap: panWrap, art: pan, color: '#6a3519', done: buildPieces },
  kinds: {
    pour: {
      enter() { stage.dataset.scene = 'pour'; setTargets(bowlWrap); },
      tap: { bowl() { if (!busy) pour(); } }
    },
    decorate: {
      decorating: true,
      enter() { stage.dataset.scene = 'pan'; toppings = 0; setTargets(panWrap); },
      tap: { pan(e) { if (!busy) addTopping(e); } }
    },
    eat: {
      enter() { eaten = 0; stage.dataset.scene = 'pan'; setTargets(panWrap); },
      tap: { pan(e) { if (!busy) eatPiece(e); } }
    }
  }
});
