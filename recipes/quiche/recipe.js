/* Quiche: chop onion and broccoli, dice ham, fry, crack three eggs, a cup of cream, whisk,
   pour the pan into the pie crust, pour in the eggs and cream, cheese, bake, slice, eat a slice.
   Uses the shared frying pan, cutting board and pie dish (shared/equipment.js). */

Object.assign(ITEMS, {
  cream: `<svg viewBox="0 0 100 100"><path d="M70,40 Q90,42 88,60 Q86,74 68,74" fill="none" stroke="#3b2a22" stroke-width="7" stroke-linecap="round"/><path d="M70,40 Q90,42 88,60 Q86,74 68,74" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><path d="M22,28 L72,28 L67,90 Q67,95 62,95 L32,95 Q27,95 27,90 Z" fill="#eaf4fb" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M25,50 L69,50 L66,89 Q66,92 62,92 L32,92 Q29,92 29,89 Z" fill="#fffdf6"/><path d="M25,50 L69,50" stroke="#e9dcc0" stroke-width="2"/><g stroke="#5aa9e6" stroke-width="2.5" stroke-linecap="round"><path d="M30,40 L38,40"/><path d="M30,60 L38,60"/><path d="M30,74 L38,74"/></g><text x="52" y="44" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="10" fill="#2f74ad">1 CUP</text></svg>`
});
BOWL_ADD.cream = (x, y) => {
  el('ellipse', { cx: R(86, 114), cy: R(42, 50), rx: 36, ry: 11, fill: '#fffdf6' }, blobs);
};
Object.assign(VEG, {
  broccoli: `<rect x="110" y="120" width="20" height="52" rx="7" fill="#9cc95a" stroke="#3b2a22" stroke-width="3"/>
    <g fill="#3f9a3a" stroke="#3b2a22" stroke-width="2.5"><circle cx="96" cy="110" r="22"/><circle cx="144" cy="110" r="22"/><circle cx="120" cy="96" r="25"/><circle cx="106" cy="126" r="16"/><circle cx="134" cy="126" r="16"/></g>
    <g fill="#5cb855"><circle cx="112" cy="88" r="6"/><circle cx="90" cy="104" r="5"/><circle cx="140" cy="102" r="5"/></g>`,
  ham: `<rect x="66" y="96" width="108" height="64" rx="14" fill="#f4a3a8" stroke="#3b2a22" stroke-width="3"/>
    <path d="M66,112 Q66,96 80,96 L160,96 Q174,96 174,112 Z" fill="#e07f8a"/>
    <path d="M86,128 Q110,120 130,132 M100,146 Q124,138 150,148" stroke="#f9c7ca" stroke-width="4" fill="none" stroke-linecap="round"/>`
});
BITS.broccoli = (g, cooked) => { el('rect', { x: -1.4, y: 2, width: 2.8, height: 5, fill: '#9cc95a' }, g); el('circle', { r: 4.6, fill: cooked ? '#3a8a35' : '#3f9a3a', stroke: '#2a6a26', 'stroke-width': 1 }, g); };
BITS.ham = (g, cooked) => el('rect', { x: -4, y: -4, width: 8, height: 8, rx: 1.5, fill: cooked ? '#ee959c' : '#f4a3a8', stroke: '#c9606c', 'stroke-width': 1 }, g);

function renderFry(cooked) {
  skPan.innerHTML = '';
  const g = el('g', {}, skPan);
  bits.forEach(k => { for (let i = 0; i < 9; i++) { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()); drawBit(g, k, 130 + Math.cos(a) * 86 * r, 106 + Math.sin(a) * 46 * r, cooked); } });
  return g;
}
function fryTap() {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'fry') return;
  count++; lastAct = Date.now();
  sizzle(); sfx.swish();
  const g = renderFry(count / s.times > .5);
  g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
  g.animate([{ transform: 'translateY(0px) scale(1)' }, { transform: 'translateY(-10px) scale(1.04)' }, { transform: 'translateY(0px) scale(1)' }], { duration: 260 });
  if (count >= s.times) { busy = true; later(finishStep, 450); }
  else if (count === 3 && s.keep) say(s.keep);
}
function pourFill() {
  if (busy) return;
  busy = true; setTargets(); sfx.pour();
  tiltInto(skilletWrap, pizzaWrap, 50);
  later(() => {
    skPan.innerHTML = ''; fillBits.innerHTML = '';
    bits.forEach(k => { for (let i = 0; i < 9; i++) { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * .9; drawBit(fillBits, k, PCX + Math.cos(a) * 100 * r, PCY + Math.sin(a) * 66 * r, true); } });
    squish(pizzaBody, 300); sfx.plop();
  }, reduce ? 150 : 700);
  later(finishStep, reduce ? 400 : 1500);
}
function pourCustard() {
  if (busy) return;
  busy = true; setTargets(); sfx.pour();
  tiltInto(bowlWrap, pizzaWrap, 60);
  later(() => {
    custardG.style.display = '';
    custardG.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    batter.setAttribute('opacity', '0'); blobs.innerHTML = '';
    sfx.plop();
  }, reduce ? 150 : 700);
  later(finishStep, reduce ? 400 : 1500);
}
function setDish(quiche) {
  if (quiche) {
    pizzaWrap.dataset.dish = 'quiche';
    ball.style.display = 'none'; discScale.style.display = ''; discScale.setAttribute('transform', scaleAbout(1));
    crust.setAttribute('fill', '#efc77f'); crust.setAttribute('stroke', '#c98b45'); crust.setAttribute('stroke-width', '9');
    crust.setAttribute('stroke-dasharray', '2 9'); crust.setAttribute('stroke-linecap', 'round');
    doughTopEl.setAttribute('fill', '#f5dfb0');
  } else {
    delete pizzaWrap.dataset.dish;
    crust.setAttribute('fill', '#f0d29a'); crust.setAttribute('stroke', '#3b2a22'); crust.setAttribute('stroke-width', '3');
    crust.removeAttribute('stroke-dasharray'); crust.removeAttribute('stroke-linecap');
    doughTopEl.setAttribute('fill', '#f6e2b6');
  }
  custardG.style.display = 'none'; custardG.querySelector('ellipse').setAttribute('fill', '#ffe38a');
  custardSpots.innerHTML = ''; fillBits.innerHTML = '';
}
function bakeQuiche() {
  crust.setAttribute('fill', '#dca75a'); crust.setAttribute('stroke', '#b47a35');
  custardG.querySelector('ellipse').setAttribute('fill', '#f6c95e');
  for (let i = 0; i < 7; i++) { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * .8; el('circle', { cx: PCX + Math.cos(a) * 100 * r, cy: PCY + Math.sin(a) * 66 * r, r: R(5, 10), fill: '#e0a443', opacity: .7 }, custardSpots); }
  cheeseG.querySelectorAll('rect').forEach(r => { r.setAttribute('fill', '#f7d36a'); r.setAttribute('stroke', '#e0ad3e'); });
}

RESETS.push(() => setDish(false));

addRecipe({
  id: 'quiche', from: '#fff3cf', to: '#ffe08a', ding: 'Ding! The quiche is ready!',
  wait: "Now we wait while it bakes. Let's count together!",
  bites: ['Mmm!', 'Yummy!', 'Nom nom nom!', 'So cheesy!'],
  finale: 'You did it! You are the best little chef. I love cooking with you!',
  steps: [
    { kind: 'chop', veg: 'onion', times: 3, say: "First, let's chop the onion! Tap the onion!", hint: 'Tap the onion to chop it!', again: ['Chop!'] },
    { kind: 'chop', veg: 'broccoli', times: 3, say: 'Now chop the broccoli! Tap the broccoli!', hint: 'Tap the broccoli to chop it!', again: ['Chop!'] },
    { kind: 'chop', veg: 'ham', times: 4, say: 'Now dice the ham into little cubes! Tap the ham!', hint: 'Tap the ham to dice it!', again: ['Chop!'] },
    { kind: 'fry', times: 6, say: "Let's cook it in the frying pan! Tap the pan to stir it!", hint: 'Tap the pan to stir!', keep: 'Sizzle sizzle! Keep stirring!' },
    { kind: 'add', item: 'egg', times: 3, rot: 220, say: 'Now crack three eggs! Tap the egg!', hint: 'Tap the egg!', again: ['Crack! One more egg!', 'Crack! Last one!'], sound: 'crack' },
    { kind: 'add', item: 'cream', times: 1, rot: -80, say: 'Pour in one cup of cream. Tap the cream!', hint: 'Tap the cream!', sound: 'pour' },
    { kind: 'stir', tool: 'whisk', times: 8, say: 'Whisk the eggs and cream together! Tap the bowl lots and lots!', hint: 'Whisk, whisk, whisk! Tap the bowl!', keep: 'Keep whisking! Round and round!' },
    { kind: 'pourfill', say: 'Now pour the veggies and ham into the pie crust. Tap the frying pan!', hint: 'Tap the frying pan!' },
    { kind: 'pourcustard', say: 'Now pour in the eggs and cream. Tap the bowl!', hint: 'Tap the bowl!' },
    { kind: 'add', item: 'cheese', to: 'pizza', times: 3, rot: -110, say: 'Sprinkle on the cheese! Tap the cheese three times!', hint: 'Tap the cheese!', again: ['One!', 'Two!'], finishSay: 'Three!' },
    { kind: 'bake', say: 'Into the oven it goes! Tap the oven!', hint: 'Tap the red oven!' },
    { kind: 'slice', times: 3, say: "Let's cut it into slices! Tap the quiche to slice it!", hint: 'Tap the quiche to cut a slice!', again: ['Slice!'], finishSay: 'Slice!' },
    { kind: 'eat', say: 'Time to eat! Tap a slice to take a big bite!', hint: 'Tap a slice! Yum!' }
  ],
  label: 'Quiche', reply: 'Quiche! Yum!',
  art: () => svgBox('0 0 120 100', `
      <ellipse cx="60" cy="60" rx="56" ry="36" fill="#3d8fd1"/>
      <ellipse cx="60" cy="56" rx="56" ry="36" fill="#ffffff" stroke="#3b2a22" stroke-width="3"/>
      <ellipse cx="60" cy="55" rx="46" ry="29" fill="#e9b864" stroke="#c98b45" stroke-width="6" stroke-dasharray="1.5 5" stroke-linecap="round"/>
      <ellipse cx="60" cy="55" rx="40" ry="24" fill="#f6c95e"/>
      <g fill="#3a8a35" stroke="#2a6a26" stroke-width="1"><circle cx="44" cy="50" r="3.6"/><circle cx="70" cy="45" r="3.6"/><circle cx="58" cy="64" r="3.6"/><circle cx="82" cy="58" r="3.2"/></g>
      <g fill="#f19aa0" stroke="#c9606c" stroke-width="1"><rect x="48" y="55" width="6" height="6" rx="1"/><rect x="64" y="51" width="6" height="6" rx="1"/><rect x="36" y="58" width="6" height="6" rx="1"/><rect x="74" y="64" width="6" height="6" rx="1"/></g>
      <g fill="none" stroke="#e8c48a" stroke-width="2.4" stroke-linecap="round"><path d="M52,44 Q56,40 60,44"/><path d="M68,60 Q72,56 76,60"/><path d="M40,46 Q44,42 48,46"/></g>`),
  onPick() { setDish(true); },
  bake: { scene: 'pizzabake', wrap: pizzaWrap, art: pizzaSvg, color: '#e9b56a', done: bakeQuiche },
  kinds: {
    fry: {
      enter() { stage.dataset.scene = 'fry'; renderFry(false); setTargets(skilletWrap); },
      tap: { skillet: fryTap }
    },
    pourfill: {
      enter() { stage.dataset.scene = 'quichepour'; setTargets(skilletWrap); },
      tap: { skillet: pourFill }
    },
    pourcustard: {
      enter() { stage.dataset.scene = 'custardpour'; setTargets(bowlWrap); },
      tap: { bowl: pourCustard }
    },
    eat: PIE_EAT
  }
});
